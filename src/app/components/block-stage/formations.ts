/**
 * Every scene on the site is built from the same set of blocks.
 * A formation says where block `i` sits at scroll progress `t` (0..1, how far
 * through its section the reader is) and at clock time `time` (seconds).
 */
export const BLOCK_COUNT = 166;

const INK = '#17224f';
const RED = '#d8343b';
const WHITE = '#ffffff';
const YELLOW = '#f7c12c';
const BLUE = '#2f6fc4';
const GREEN = '#1f8a5b';
const PINK = '#f7a9ba';
const PEANUT = '#a8622b';

export const CAMERA = { fov: 30, z: 22 };

/** Where the model stands for a given screen size, in world units. */
export function layout(w: number, h: number): { x: number; y: number; scale: number } {
  const viewH = 2 * Math.tan((CAMERA.fov * Math.PI) / 360) * CAMERA.z;
  const viewW = (viewH * w) / h;
  // Wide screens: right half, beside the text. Portrait screens: top part, above it.
  // Keep this rule in step with the media queries in the home and work pages.
  if (w >= 900 || (w >= 600 && w > h)) return { x: viewW * 0.235, y: -0.25, scale: Math.min(0.94, (viewW * 0.47) / 10.6) };
  const short = h < 720;
  return { x: 0, y: viewH * (short ? 0.235 : 0.205), scale: Math.min(short ? 0.4 : 0.6, (viewW * 0.94) / 10.6) };
}

export class Block {
  x = 0; y = 0; z = 0;
  rx = 0; ry = 0; rz = 0;
  sx = 0; sy = 0; sz = 0;
  color = WHITE;

  at(x: number, y: number, z = 0): this { this.x = x; this.y = y; this.z = z; return this; }
  size(x: number, y = x, z = x): this { this.sx = x; this.sy = y; this.sz = z; return this; }
  turn(x: number, y: number, z: number): this { this.rx = x; this.ry = y; this.rz = z; return this; }
  paint(color: string): this { this.color = color; return this; }
  scaleBy(k: number): this { this.sx *= k; this.sy *= k; this.sz *= k; return this; }
  /** Unused blocks shrink away at the centre of the scene. */
  hide(): this { return this.at(0, 0, -0.5).size(0).turn(0, 0, 0); }
}

export interface Scene {
  ground: string;
  /** Resting rotation of the whole model, in radians. */
  tilt: [number, number];
  place(b: Block, i: number, t: number, time: number): void;
}

const mod1 = (n: number) => ((n % 1) + 1) % 1;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
export const ease = (n: number) => { const c = clamp(n); return c * c * (3 - 2 * c); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Repeatable per-block randomness, so a scene always looks the same. */
export const rand = (i: number, salt = 0) => mod1(Math.sin(i * 127.1 + salt * 311.7) * 43758.5453);

// Lake Palace, Udaipur: white marble storeys that stand in Lake Pichola.
interface Part { at: [number, number, number]; size: [number, number, number]; color: string; }
const MARBLE = '#fbf8f4';
const SHADE = '#e6e1ea';
const LAKE = '#2f7fb8';
const RIPPLE = '#7db9dd';
const PALM = '#2f8f5b';

const PALACE: Part[] = (() => {
  const parts: Part[] = [];
  const add = (x: number, y: number, z: number, w: number, h: number, d: number, color: string) =>
    parts.push({ at: [x, y, z], size: [w, h, d], color });

  /** One storey: a row of bays, each with a pointed arch, under a cornice. */
  const storey = (bays: number, pitch: number, base: number, height: number, depth: number) => {
    for (let c = 0; c < bays; c++) {
      const x = (c - (bays - 1) / 2) * pitch;
      const front = c % 2 ? 0 : 0.14;
      add(x, base + height / 2, front, pitch * 0.97, height, depth, c % 2 ? MARBLE : SHADE);
      add(x, base + height * 0.36, front + depth / 2 + 0.02, pitch * 0.54, height * 0.56, 0.08, INK);
      add(x, base + height * 0.66, front + depth / 2 + 0.02, pitch * 0.38, height * 0.1, 0.08, INK);
    }
    add(0, base + height + 0.07, 0.06, bays * pitch + 0.3, 0.14, depth + 0.45, WHITE);
  };
  /** A chhatri: four posts, a slab, a stepped dome and a brass tip. */
  const chhatri = (x: number, y: number, z: number, k: number) => {
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(x + dx * 0.27 * k, y + 0.24 * k, z + dz * 0.27 * k, 0.1 * k, 0.48 * k, 0.1 * k, WHITE);
    add(x, y + 0.52 * k, z, 0.86 * k, 0.1 * k, 0.86 * k, WHITE);
    add(x, y + 0.67 * k, z, 0.64 * k, 0.2 * k, 0.64 * k, MARBLE);
    add(x, y + 0.85 * k, z, 0.4 * k, 0.16 * k, 0.4 * k, MARBLE);
    add(x, y + 1.02 * k, z, 0.1 * k, 0.2 * k, 0.1 * k, YELLOW);
  };
  const palm = (x: number, z: number) => {
    add(x, -1.45, z, 0.13, 1.7, 0.13, PEANUT);
    for (const [dx, dz] of [[-0.3, 0], [0.3, 0], [0, 0.3], [0, 0]]) add(x + dx, -0.6 + (dx || dz ? 0 : 0.14), z + dz, dx ? 0.5 : 0.26, 0.14, dz ? 0.5 : 0.26, PALM);
  };

  add(0, -2.95, 0.4, 9.1, 0.3, 4, LAKE);
  add(0, -2.52, 0, 8.5, 0.6, 2.3, SHADE);
  storey(11, 0.74, -2.22, 1.3, 1.7);
  storey(7, 0.72, -0.78, 1.15, 1.3);
  storey(3, 0.74, 0.51, 0.95, 1);
  for (const side of [-1, 1]) { chhatri(side * 3.45, -0.78, 0.2, 1.1); chhatri(side * 1.75, 0.51, 0.15, 1); palm(side * 4.2, 1); }
  chhatri(0, 1.6, 0.1, 1.35);
  return parts;
})();

const lakePalace: Scene = {
  ground: '#f9b9c6',
  tilt: [0.17, -0.4],
  place(b, i, t, time) {
    b.turn(0, 0, 0);
    const part = PALACE[i];
    if (part) { b.at(...part.at).size(...part.size).paint(part.color); return; }
    const n = i - PALACE.length;
    if (n < 10) {
      // Ripples drift along the water in front of the palace.
      const u = mod1(rand(n) + time * 0.02);
      b.at((u - 0.5) * 7.8, -2.79, 1.35 + (n % 5) * 0.23).size(0.75, 0.03, 0.06).paint(RIPPLE).scaleBy(ease(Math.sin(u * Math.PI) * 3));
      return;
    }
    if (n < 15) {
      // A canopied boat crosses the lake, helped along by the scroll.
      const k = n - 10;
      const x = Math.sin(time * 0.16 - 0.9 + t * 1.2) * 3.2, y = -2.62 + Math.sin(time * 1.4) * 0.03;
      if (k === 0) b.at(x, y, 2.02).size(1.3, 0.22, 0.44).paint(RED);
      else if (k < 3) b.at(x + (k === 1 ? -0.42 : 0.42), y + 0.32, 2.02).size(0.07, 0.44, 0.07).paint(WHITE);
      else if (k === 3) b.at(x, y + 0.58, 2.02).size(1.08, 0.1, 0.5).paint(YELLOW);
      else b.at(x, y + 0.24, 2.02).size(0.2, 0.28, 0.2).paint(INK);
      return;
    }
    if (n < 25) {
      // Birds circling the domes.
      const a = time * (0.25 + rand(n) * 0.12) + n * 0.85;
      const r = 3 + rand(n, 1) * 1.4;
      b.at(Math.cos(a) * r, 1.7 + rand(n, 2) * 1.5 + Math.sin(a * 2) * 0.2, Math.sin(a) * r * 0.5)
        .size(0.3, 0.07, 0.15).turn(Math.sin(time * 7 + n) * 0.5, -a, 0).paint(WHITE);
      return;
    }
    b.hide();
  }
};

// B1GCRM: messages arrive, meet one router, leave for one of three agents.
const AGENTS = [{ y: 2.7, color: RED }, { y: 0, color: GREEN }, { y: -2.7, color: BLUE }];
const router: Scene = {
  ground: '#f7c637',
  tilt: [0.16, -0.32],
  place(b, i, t, time) {
    b.turn(0, 0, 0);
    if (i < 27) {
      b.at(((i % 3) - 1) * 0.56, ((Math.floor(i / 3) % 3) - 1) * 0.56, (Math.floor(i / 9) - 1) * 0.56).size(0.52).paint(INK);
      return;
    }
    if (i < 63) {
      const n = i - 27, agent = AGENTS[Math.floor(n / 12)], k = n % 12;
      b.at(3.5 + ((k % 3) - 1) * 0.52, agent.y + ((Math.floor(k / 3) % 2) - 0.5) * 0.52, (Math.floor(k / 6) - 0.5) * 0.52)
        .size(0.48).paint(agent.color);
      return;
    }
    const n = i - 63;
    if (n >= 54) { b.hide(); return; }
    const u = mod1(n / 54 + t * 0.9 + time * 0.035);
    const agent = AGENTS[n % 3];
    if (u < 0.5) {
      const k = u * 2;
      b.at(mix(-4.6, -0.6, k), (((n * 7) % 5) - 2) * 1.25 * (1 - ease(k)), (rand(n) - 0.5) * 1.2 * (1 - k)).paint(WHITE);
    } else {
      const k = u * 2 - 1;
      b.at(mix(0.6, 3, k), agent.y * ease(k), 0).paint(agent.color);
    }
    b.size(0.62, 0.34, 0.16).scaleBy(ease(Math.abs(Math.sin(u * Math.PI * 2)) * 2.5));
  }
};

// BogEcom: a shop with an awning, selling peanut butter.
const shop: Scene = {
  ground: '#86cba1',
  tilt: [0.14, -0.45],
  place(b, i, t, time) {
    b.turn(0, 0, 0);
    if (i < 60) {
      const c = i % 12, s = Math.floor(i / 12);
      const open = mix(0.3, 1, ease(t * 1.8 + 0.25));
      const x = (c - 5.5) * 0.66;
      b.paint(c % 2 ? WHITE : RED);
      if (s < 4) b.at(x, 2.15 - s * mix(0.55, 0.36, open), 0.5 + s * 0.56 * open).size(0.64, 0.12, 0.66).turn(mix(1.25, 0.57, open), 0, 0);
      else b.at(x, 2.15 - 4 * mix(0.55, 0.36, open) + 0.02, 0.5 + 3.5 * 0.56 * open).size(0.64, 0.44, 0.1);
      return;
    }
    const n = i - 60;
    if (n === 0) { b.at(0, 2.95, 0.35).size(7.9, 1, 0.35).paint(INK); return; }
    if (n < 9) { b.at((n - 4.5) * 0.78, 2.95, 0.58).size(0.42, n % 3 ? 0.42 : 0.22, 0.12).paint(YELLOW); return; }
    if (n === 9) { b.at(0, -0.4, -0.3).size(7.6, 5.8, 0.2).paint(GREEN); return; }
    if (n < 12) { b.at(n === 10 ? -3.8 : 3.8, -0.4, 0.3).size(0.3, 5.8, 0.9).paint(WHITE); return; }
    if (n < 28) { const k = n - 12; b.at(((k % 8) - 3.5) * 0.9, -2.05 - Math.floor(k / 8) * 0.84, 1.3).size(0.86, 0.8, 0.8).paint((k + (k >> 3)) % 2 ? INK : BLUE); return; }
    if (n === 28) { b.at(0, -1.52, 1.35).size(7.6, 0.2, 1.3).paint(WHITE); return; }
    if (n < 45) {
      const k = n - 29, jar = k >> 1;
      const hop = Math.max(0, Math.sin(t * 9 + time * 0.8 - jar * 0.8)) * 0.35;
      const x = (jar - 3.5) * 0.86;
      if (k % 2) b.at(x, -0.66 + hop * 1.35, 1.4).size(0.52, 0.16, 0.52).paint(YELLOW);
      else b.at(x, -1.08 + hop, 1.4).size(0.56, 0.68, 0.56).paint(PEANUT);
      return;
    }
    if (n < 61) {
      const k = n - 45;
      b.at(((k % 8) - 3.5) * 0.86, 0.75 - Math.floor(k / 8) * 0.8, 0).size(0.5, 0.56, 0.4).paint([PEANUT, YELLOW, WHITE, RED][(k * 3) % 4]);
      return;
    }
    if (n === 61) { b.at(0, -3.5, 0.9).size(8.6, 0.24, 3).paint(WHITE); return; }
    b.hide();
  }
};

// MediaForge: two strips of film pulled through in opposite directions.
const film: Scene = {
  ground: '#8fc7ee',
  tilt: [0.1, -0.3],
  place(b, i, t, time) {
    if (i >= 160) { b.hide(); return; }
    const frame = Math.floor(i / 8), part = i % 8, strip = frame % 2, dir = strip ? -1 : 1;
    const x = (mod1((frame >> 1) / 10 + dir * (t * 0.45 + time * 0.012)) - 0.5) * 13;
    const phase = x * 0.62 + strip * 1.2;
    const cy = (strip ? -1.75 : 1.75) + Math.sin(phase) * 0.7;
    const rz = Math.atan(Math.cos(phase) * 0.62 * 0.7);
    const cz = Math.cos(phase) * 0.8;
    let ox = 0, oy = 0, oz = 0;
    if (part === 0) b.size(1.27, 2.1, 0.12).paint(INK);
    else if (part === 1) { oz = 0.08; b.size(1.02, 1.2, 0.12).paint([YELLOW, RED, WHITE, PINK, GREEN][frame % 5]); }
    else { ox = (((part - 2) % 3) - 1) * 0.42; oy = part < 5 ? 0.84 : -0.84; oz = 0.06; b.size(0.2, 0.2, 0.08).paint(WHITE); }
    b.at(x + ox * Math.cos(rz) - oy * Math.sin(rz), cy + ox * Math.sin(rz) + oy * Math.cos(rz), cz + oz).turn(0, 0, rz);
    b.scaleBy(ease((4.9 - Math.abs(x)) / 1.1));
  }
};

// Data Structure Visualizer: a tree being walked in order, an array being sorted.
const NODE = Array.from({ length: 15 }, (_, n) => {
  const level = Math.floor(Math.log2(n + 1)), slot = n + 1 - 2 ** level, step = 8 / 2 ** level;
  const x = (slot + 0.5) * step - 4;
  return { x, y: 3.7 - level * 1.15, order: Math.round((x + 4) * 2) - 1 };
});
const START = [6, 2, 9, 0, 4, 7, 1, 8, 3, 5];
const COLUMN = Array.from({ length: 10 }, (_, c) => Array.from({ length: c + 1 }, (_, r) => ({ c, r }))).flat();
const structures: Scene = {
  ground: '#f79a5e',
  tilt: [0.08, -0.36],
  place(b, i, t, time) {
    b.turn(0, 0, 0);
    if (i < 15) {
      const n = NODE[i], reached = t * 17 - 1;
      const current = Math.max(0, 1 - Math.abs(reached - n.order));
      b.at(n.x, n.y, current * 0.6).size(0.66 + current * 0.2).turn(0, Math.sin(time * 0.6 + i) * 0.12, 0).paint(n.order <= reached ? YELLOW : WHITE);
      return;
    }
    if (i < 29) {
      const child = NODE[i - 14], parent = NODE[(i - 15) >> 1];
      const dx = child.x - parent.x, dy = child.y - parent.y;
      b.at((child.x + parent.x) / 2, (child.y + parent.y) / 2, -0.1).size(Math.hypot(dx, dy), 0.1, 0.1).turn(0, 0, Math.atan2(dy, dx)).paint(INK);
      return;
    }
    const cell = COLUMN[i - 29];
    if (!cell) { b.hide(); return; }
    const from = START.indexOf(cell.c);
    const k = ease(t * 1.7 - (cell.c / 10) * 0.6);
    b.at((mix(from, cell.c, k) - 4.5) * 0.78, -3.7 + cell.r * 0.33, Math.sin(k * Math.PI) * (cell.c % 2 ? 1.4 : 0.7))
      .size(0.66, 0.3, 0.5).paint(k > 0.98 ? INK : cell.c % 2 ? RED : BLUE);
  }
};

// Airtable to Trello: rows on the left, lists on the right, records crossing over.
const sync: Scene = {
  ground: '#f9b9c6',
  tilt: [0.1, -0.3],
  place(b, i, t, time) {
    b.turn(0, 0, 0);
    if (i < 32) {
      const c = i % 4, r = Math.floor(i / 4);
      b.at(-4.1 + c * 0.76, 2.7 - r * 0.76, 0).size(0.72, 0.68, 0.22)
        .paint(r === 0 ? INK : c === 3 ? [GREEN, YELLOW, BLUE][r % 3] : WHITE);
      return;
    }
    const n = i - 32;
    if (n < 3) { b.at(0.9 + n * 1.42, 0, -0.1).size(1.3, 6.2, 0.18).paint(BLUE); return; }
    if (n < 6) { b.at(0.9 + (n - 3) * 1.42, 2.72, 0.08).size(1.06, 0.32, 0.16).paint(INK); return; }
    if (n < 18) {
      const k = n - 6, list = k % 3, r = Math.floor(k / 3);
      b.at(0.9 + list * 1.42, 1.85 - r * 1.16, 0.12).size(1.08, 0.94, 0.22).paint(WHITE);
      return;
    }
    if (n < 30) { const k = n - 18; b.at(0.64 + (k % 3) * 1.42, 2.1 - Math.floor(k / 3) * 1.16, 0.26).size(0.44, 0.14, 0.08).paint([RED, YELLOW, GREEN][(k * 2 + (k >> 2)) % 3]); return; }
    if (n < 42) {
      const k = n - 30, back = k % 3 === 2;
      const raw = mod1(k / 12 + t * 1.3 + time * 0.04), u = back ? 1 - raw : raw;
      b.at(mix(-3, 0.9 + (k % 3) * 1.42, ease(u)), mix(1.9 - (k % 7) * 0.76, 1.85 - (k % 4) * 1.16, u), 0.4 + Math.sin(u * Math.PI) * 2)
        .size(0.95, 0.55, 0.16).turn(0, Math.sin(u * Math.PI) * 0.7, 0).paint(back ? YELLOW : RED).scaleBy(ease(Math.sin(u * Math.PI) * 4));
      return;
    }
    b.hide();
  }
};

// Summitly: event tickets, fanned out like a hand of cards.
const tickets: Scene = {
  ground: '#86cba1',
  tilt: [0.08, -0.28],
  place(b, i, t, time) {
    if (i >= 96) { b.hide(); return; }
    const ticket = Math.floor(i / 16), part = i % 16;
    const a = (2.5 - ticket) * mix(0.08, 0.23, ease(t * 1.5 + 0.2)) + Math.sin(time * 0.7 + ticket) * 0.012;
    let lx = 0, ly = 0, lz = 0;
    const color = [RED, YELLOW, WHITE, BLUE, PINK, INK][ticket];
    if (part === 0) { ly = 4.2; b.size(1.9, 3, 0.1).paint(color); }
    else if (part === 1) { ly = 6.36; b.size(1.9, 1, 0.1).paint(color); }
    else if (part < 9) { lx = (part - 5) * 0.27; ly = 5.78; b.size(0.12, 0.1, 0.08).paint(color); }
    else if (part === 9) { ly = 6.36; lz = 0.08; b.size(0.5, 0.5, 0.08).turn(0, 0, 0).paint(ticket === 2 ? RED : WHITE); }
    else { ly = 3.1 + (part - 10) * 0.4; lx = part % 2 ? -0.2 : 0; lz = 0.08; b.size(part % 2 ? 0.9 : 1.3, 0.12, 0.06).paint(ticket === 5 || ticket === 3 || ticket === 0 ? WHITE : INK); }
    b.at(lx * Math.cos(a) - ly * Math.sin(a), lx * Math.sin(a) + ly * Math.cos(a) - 4.3, ticket * 0.26 + lz).turn(0, 0, a);
  }
};

// Contact: an airmail envelope.
const envelope: Scene = {
  ground: '#f7c637',
  tilt: [0.1, -0.4],
  place(b, i, t, time) {
    if (i >= 150) { b.hide(); return; }
    const c = i % 15, r = Math.floor(i / 15);
    const edge = c === 0 || c === 14 || r === 0 || r === 9;
    const flap = Math.abs(r - (7 - Math.abs(c - 7)) * 0.8) < 0.5;
    const wave = Math.sin(c * 0.5 + time * 0.9 + t * 6) * 0.16;
    b.at((c - 7) * 0.56, (4.5 - r) * 0.56, wave).size(0.54, 0.54, 0.3).turn(0, -Math.cos(c * 0.5 + time * 0.9 + t * 6) * 0.14, 0)
      .paint(edge ? [RED, WHITE, BLUE, WHITE][(c + r) % 4] : flap ? INK : WHITE);
  }
};

export const SCENES = { lakePalace, router, shop, film, structures, sync, tickets, envelope };
export type SceneName = keyof typeof SCENES;
