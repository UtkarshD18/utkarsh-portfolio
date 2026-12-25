import { Component, ElementRef, OnDestroy, afterNextRender, inject, viewChild } from '@angular/core';
import type { InstancedMesh, WebGLRenderer } from 'three';
import { BLOCK_COUNT, Block, SCENES, Scene, SceneName, ease, rand } from './formations';

interface Stop { el: HTMLElement; scene: Scene; }

/**
 * Fixed 3D stage behind a page. Any sibling section with `data-scene="name"`
 * becomes a stop: the blocks hold that shape while the section is on screen and
 * rebuild themselves as the next one scrolls in.
 */
@Component({
  selector: 'app-block-stage',
  standalone: true,
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: [`
    :host { position: fixed; inset: 0; z-index: 0; pointer-events: none; background: var(--ground); }
    canvas { display: block; width: 100%; height: 100%; }
  `],
  host: { '[class.block-stage]': 'true' }
})
export class BlockStageComponent implements OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private frame = 0;
  private destroyed = false;
  private renderer?: WebGLRenderer;
  private mesh?: InstancedMesh;
  private disposeScene?: () => void;
  private readonly pointer = { x: 0, y: 0 };
  private readonly onPointer = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  constructor() {
    afterNextRender(() => void this.start());
  }

  private async start(): Promise<void> {
    const page = this.host.nativeElement.parentElement!;
    const stops: Stop[] = Array.from(page.querySelectorAll<HTMLElement>('[data-scene]'))
      .map((el) => ({ el, scene: SCENES[el.dataset['scene'] as SceneName] }))
      .filter((s) => s.scene);
    if (!stops.length) return;
    page.style.setProperty('--ground', stops[0].scene.ground);

    const THREE = await import('three');
    const { RoundedBoxGeometry } = await import('three/examples/jsm/geometries/RoundedBoxGeometry.js');
    if (this.destroyed) return;

    const grounds = stops.map((s) => new THREE.Color(s.scene.ground));
    const mixed = new THREE.Color();
    let lastGround = '';
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');

    try {
      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas().nativeElement, antialias: true });
    } catch {
      // Without WebGL the page still works: plain colour grounds and all the text.
    }
    const renderer = this.renderer;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 1, 60);
    camera.position.z = 22;
    const model = new THREE.Group();
    scene.add(model);

    const geometry = new RoundedBoxGeometry(1, 1, 1, 2, 0.045);
    const material = new THREE.MeshLambertMaterial();
    const mesh = (this.mesh = new THREE.InstancedMesh(geometry, material, BLOCK_COUNT));
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    model.add(mesh);

    const wallGeometry = new THREE.PlaneGeometry(80, 50);
    const wallMaterial = new THREE.ShadowMaterial({ color: '#17224f', opacity: 0.16 });
    const wall = new THREE.Mesh(wallGeometry, wallMaterial);
    wall.position.z = -3.4;
    wall.receiveShadow = true;
    scene.add(wall);

    scene.add(new THREE.HemisphereLight('#ffffff', '#e9dfe6', 2.1));
    const sun = new THREE.DirectionalLight('#ffffff', 1.9);
    const lightOffset = new THREE.Vector3(-5, 8, 15);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 45 });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.03;
    sun.shadow.radius = 5;
    scene.add(sun, sun.target);
    this.disposeScene = () => { geometry.dispose(); material.dispose(); wallGeometry.dispose(); wallMaterial.dispose(); sun.dispose(); };
    if (renderer) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
    }

    let width = 0, height = 0;
    const resize = () => {
      const w = this.host.nativeElement.clientWidth, h = this.host.nativeElement.clientHeight;
      if (w === width && h === height) return;
      width = w; height = h;
      renderer?.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer?.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const viewH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const viewW = viewH * camera.aspect;
      // Wide screens: right half, beside the text. Narrow screens: top half, above it.
      if (w >= 900) { model.position.set(viewW * 0.235, -0.3, 0); model.scale.setScalar(Math.min(1, (viewW * 0.48) / 9.6)); }
      else { model.position.set(0, viewH * (h < 720 ? 0.235 : 0.205), 0); model.scale.setScalar(Math.min(h < 720 ? 0.4 : 0.6, (viewW * 0.9) / 9.6)); }
      // Keep the shadow wall close behind the model, and the light centred on it.
      wall.position.z = -3.4 * model.scale.x;
      sun.target.position.copy(model.position);
      sun.position.copy(model.position).add(lightOffset);
    };

    const a = new Block(), b = new Block();
    const colorA = new THREE.Color(), colorB = new THREE.Color();
    const dummy = new THREE.Object3D();
    const colors = new Map<string, InstanceType<typeof THREE.Color>>();
    const color = (hex: string) => {
      let c = colors.get(hex);
      if (!c) colors.set(hex, (c = new THREE.Color(hex)));
      return c;
    };

    /** Whole part: current stop. Fraction: how much of the next stop has scrolled in. */
    const read = () => {
      const vh = window.innerHeight;
      let index = 0, blend = 0;
      const progress = stops.map(({ el }, i) => {
        const rect = el.getBoundingClientRect();
        if (i > 0) {
          const entered = 1 - rect.top / vh;
          if (entered >= 1) { index = i; blend = 0; }
          else if (entered > 0 && index === i - 1) blend = entered;
        }
        return Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - vh)));
      });
      const covered = !stops.some(({ el }) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < vh; });
      return { position: index + blend, progress, covered };
    };

    let position = read().position, yaw = 0, pitch = 0, previous = performance.now(), arrived = 0;

    const draw = (now: number) => {
      this.frame = requestAnimationFrame(draw);
      const dt = Math.min(0.1, (now - previous) / 1000);
      previous = now;
      const view = read();
      if (view.covered) { position = view.position; return; }
      resize();

      const quiet = still.matches;
      const follow = quiet ? 1 : 1 - Math.exp(-dt * 9);
      position += (view.position - position) * follow;
      const index = Math.min(stops.length - 1, Math.floor(position + 1e-4));
      const next = Math.min(stops.length - 1, index + 1);
      let blend = Math.max(0, position - index);
      if (quiet) blend = blend < 0.5 ? 0 : 1;
      const tA = view.progress[index], tB = view.progress[next];

      const ground = '#' + mixed.copy(grounds[index]).lerp(grounds[next], ease(blend)).getHexString();
      if (ground !== lastGround) page.style.setProperty('--ground', (lastGround = ground));
      if (!renderer) return;
      renderer.setClearColor(mixed);

      const time = quiet ? 0 : now / 1000;
      arrived = quiet ? 1 : Math.min(1, arrived + dt / 1.6);
      const from = stops[index].scene, to = stops[next].scene;

      for (let i = 0; i < BLOCK_COUNT; i++) {
        from.place(a, i, tA, time);
        colorA.copy(color(a.color));
        if (blend > 0) {
          const k = ease(blend * 1.7 - rand(i, 5) * 0.7);
          to.place(b, i, tB, time);
          const flight = Math.sin(k * Math.PI);
          a.x += (b.x - a.x) * k + flight * (rand(i, 6) - 0.5) * 3;
          a.y += (b.y - a.y) * k + flight * (rand(i, 7) - 0.5) * 3;
          a.z += (b.z - a.z) * k + flight * rand(i, 8) * 4;
          a.rx += (b.rx - a.rx) * k + flight * (rand(i, 9) - 0.5) * 4;
          a.ry += (b.ry - a.ry) * k + flight * (rand(i, 10) - 0.5) * 4;
          a.rz += (b.rz - a.rz) * k;
          a.sx += (b.sx - a.sx) * k; a.sy += (b.sy - a.sy) * k; a.sz += (b.sz - a.sz) * k;
          colorA.lerp(colorB.copy(color(b.color)), ease((k - 0.35) / 0.3));
        }
        // First view: blocks drop into place from above, lowest first.
        const land = ease(arrived * 1.8 - ((a.y + 4) / 9) * 0.8);
        dummy.position.set(a.x, a.y + (1 - land) * 9, a.z);
        dummy.rotation.set(a.rx, a.ry, a.rz);
        dummy.scale.set(Math.max(a.sx, 1e-4), Math.max(a.sy, 1e-4), Math.max(a.sz, 1e-4));
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        mesh.setColorAt(i, colorA);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

      const k = ease(blend);
      yaw += (this.pointer.x * 0.16 - yaw) * follow * 0.5;
      pitch += (this.pointer.y * 0.09 - pitch) * follow * 0.5;
      const swing = quiet ? 0 : ((tA - 0.5) * (1 - k) + (tB - 0.5) * k) * 0.4;
      model.rotation.x = from.tilt[0] + (to.tilt[0] - from.tilt[0]) * k + (quiet ? 0 : pitch);
      model.rotation.y = from.tilt[1] + (to.tilt[1] - from.tilt[1]) * k + swing + (quiet ? 0 : yaw);
      renderer.render(scene, camera);
    };

    window.addEventListener('pointermove', this.onPointer, { passive: true });
    this.frame = requestAnimationFrame(draw);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    cancelAnimationFrame(this.frame);
    window.removeEventListener('pointermove', this.onPointer);
    this.mesh?.dispose();
    this.disposeScene?.();
    this.renderer?.dispose();
  }
}
