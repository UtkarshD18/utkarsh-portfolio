import { Component } from '@angular/core';
import { NavigationComponent } from '../../components/navigation/navigation.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { B1gcrmPreviewComponent } from '../../components/b1gcrm-preview/b1gcrm-preview.component';
import { BlockStageComponent } from '../../components/block-stage/block-stage.component';
import { SceneName } from '../../components/block-stage/formations';

interface Project {
  id: string;
  scene: SceneName;
  title: string;
  overview: string;
  points: string[];
  results: { value: string; label: string }[];
  stack: string;
  repoUrl?: string;
  images?: { src: string; alt: string; width: number; height: number }[];
}

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [NavigationComponent, FooterComponent, B1gcrmPreviewComponent, BlockStageComponent],
  template: `
    <div class="page-viewport">
      <app-block-stage></app-block-stage>
      <app-navigation></app-navigation>

      <main>
        @for (project of projects; track project.id; let first = $first) {
          <section class="project" [id]="project.id" [attr.data-scene]="project.scene">
            <div class="copy over-canvas">
              @if (first) {
                <header class="intro">
                  <h1>Six projects</h1>
                  <p>What each one does, how I built it, and the results from my resume.</p>
                </header>
              }
              <h2>{{ project.title }}</h2>
              <p class="overview">{{ project.overview }}</p>
              <dl>
                @for (result of project.results; track result.label) {
                  <div><dt>{{ result.label }}</dt><dd>{{ result.value }}</dd></div>
                }
              </dl>
              <ul>
                @for (point of project.points; track point) { <li>{{ point }}</li> }
              </ul>
              @if (project.id === 'b1gcrm') { <app-b1gcrm-preview></app-b1gcrm-preview> }
              @if (project.images; as images) {
                <div class="shots">
                  @for (image of images; track image.src) {
                    <div class="shot"><img [src]="image.src" [alt]="image.alt" [width]="image.width" [height]="image.height" loading="lazy" /></div>
                  }
                </div>
              }
              <p class="stack">{{ project.stack }}</p>
              @if (project.repoUrl) {
                <div class="link-row"><a class="button" [href]="project.repoUrl" target="_blank" rel="noopener">Code on GitHub</a></div>
              }
            </div>
          </section>
        }
      </main>

      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    main { position: relative; z-index: 1; }
    .project { min-height: 150vh; padding: 7rem var(--gutter) 22vh; scroll-margin-top: 0; }
    .project:first-child { padding-top: clamp(2.5rem, 5vw, 5rem); }
    .copy { width: min(46%, 42rem); display: grid; gap: 1.8rem; }
    .intro { padding-bottom: clamp(3rem, 14vh, 9rem); }
    .intro p { font-size: 1.35rem; line-height: 1.4; margin-top: 2.2rem; max-width: 28rem; }
    h1 { font-size: clamp(4rem, 11vw, 12rem); line-height: .8; }
    h2 { font-size: clamp(2.8rem, 6.2vw, 6.5rem); }
    .overview { font-size: clamp(1.2rem, 1.6vw, 1.5rem); line-height: 1.4; }
    dl > div { display: flex; justify-content: space-between; align-items: baseline; gap: 1.5rem; padding: .7rem 0 .5rem; border-top: var(--rule); }
    dl > div:last-child { border-bottom: var(--rule); }
    dd { font-size: 1.7rem; font-weight: 750; line-height: 1.1; white-space: nowrap; }
    ul { padding-left: 1.1rem; display: grid; gap: .7rem; }
    li::marker { content: '■  '; font-size: .6em; }
    .stack { font-weight: 650; }

    .shots { display: grid; gap: 1.5rem; }
    .shot { aspect-ratio: 1440 / 1130; overflow: hidden; border: var(--rule); background: var(--white); view-timeline: --shot; }
    .shot img { width: 100%; height: auto; }
    /* The product page scrolls inside its frame as the reader scrolls past it. */
    @supports (animation-timeline: view()) {
      @media (prefers-reduced-motion: no-preference) {
        .shot:nth-child(2) img { animation: read-page linear both; animation-timeline: --shot; animation-range: contain 0% exit 60%; }
        @keyframes read-page { to { transform: translateY(-52%); } }
      }
    }

    @media (max-width: 599px), (max-width: 899px) and (orientation: portrait) {
      .project { min-height: 0; padding: 54vh var(--gutter) 5rem; }
      .project:first-child { padding-top: 56vh; }
      .intro { padding-bottom: 2.5rem; }
      .copy { width: auto; max-width: 42rem; margin-inline: calc(var(--gutter) * -1); padding: 1.8rem var(--gutter); background: var(--white); }
    }
  `]
})
export class WorkComponent {
  readonly projects: Project[] = [
    {
      id: 'b1gcrm',
      scene: 'router',
      title: 'B1GCRM',
      overview: 'A CRM for businesses that sell over WhatsApp and Instagram. AI agents answer the messages, and a router decides which agent should. I built it during my internship at Healthyonegram.',
      results: [
        { label: 'Messages sent to the right agent', value: '98%' },
        { label: 'Shorter synthesis prompt', value: '45%' },
        { label: 'Lower LLM API cost', value: '30%' },
        { label: 'Faster campaign runs', value: '90%' }
      ],
      points: [
        'A LangGraph state graph routes between the support, sales and order-tracking agents.',
        'Document search runs on pgvector, and limits on conversation memory keep prompts short.',
        'Each business has its own workspace, roles and a visual builder for automations.',
        'More than 30 integration tests cover it.'
      ],
      stack: 'React, Node.js, PostgreSQL, pgvector, LangGraph, LangChain, Socket.io, React Flow, Zustand',
      repoUrl: 'https://github.com/UtkarshD18/B1G-CRM'
    },
    {
      id: 'bogecom',
      scene: 'shop',
      title: 'BogEcom',
      overview: 'An online shop for peanut butter and other foods. I developed and deployed it during my internship at Healthyonegram.',
      results: [
        { label: 'Monthly active users', value: '5,000+' },
        { label: 'Faster API and database', value: '40%' },
        { label: 'Shorter deployments', value: '80%' },
        { label: 'Payment gateways', value: '2' }
      ],
      points: [
        'JWT login, with separate access for customers and admins.',
        'GitHub Actions tests and deploys every change.',
        'I resolved more than 100 production and testing issues.'
      ],
      images: [
        { src: '/assets/projects/desktop-home.png', alt: 'BogEcom home page with peanut butter jars and featured offers', width: 1440, height: 6271 },
        { src: '/assets/projects/desktop-product-details.png', alt: 'BogEcom product page for Classic Creamy Peanut Butter', width: 1440, height: 4897 }
      ],
      stack: 'Next.js, Node.js, MongoDB, Firebase, GCP, GitHub Actions',
      repoUrl: 'https://github.com/UtkarshD18/bogEcom'
    },
    {
      id: 'mediaforge',
      scene: 'film',
      title: 'MediaForge',
      overview: 'A Python program that runs in the background, watches a folder, and transcodes the media files that land in it. A small desktop app shows what it is doing.',
      results: [
        { label: 'Peak memory in the stress test', value: '< 73 MB' },
        { label: 'Files at once in the stress test', value: '100' }
      ],
      points: [
        'Jobs wait in a SQLite queue and run first in, first out, on a pool of worker threads.',
        'It uses the GPU when there is one and falls back to the CPU.',
        'SHA-256 hashes catch duplicate files before they are processed twice.',
        'The desktop app talks to the background program over a Unix domain socket.'
      ],
      stack: 'Python, FFmpeg, SQLite, PySide6',
      repoUrl: 'https://github.com/UtkarshD18/MediaForge'
    },
    {
      id: 'dsvisualizer',
      scene: 'structures',
      title: 'Data Structure Visualizer',
      overview: 'A VS Code extension that draws the arrays, trees and linked lists in your code and animates the algorithm step by step.',
      results: [
        { label: 'Automated tests', value: '69' },
        { label: 'Test success', value: '92.8%' }
      ],
      points: [
        'It parses the source into a syntax tree, so it works across several languages.',
        'You can follow a variable and set breakpoints in the animation.'
      ],
      stack: 'TypeScript, Tree-sitter, Babel, Mermaid.js, D3.js',
      repoUrl: 'https://github.com/UtkarshD18/DS-visualizer'
    },
    {
      id: 'airtable-trello',
      scene: 'sync',
      title: 'Airtable–Trello sync',
      overview: 'A script that turns Airtable leads into Trello tasks and keeps the two in step, so nobody has to copy updates by hand.',
      results: [
        { label: 'Fewer manual updates', value: '80–90%' },
        { label: 'Fewer sync errors', value: '70%+' },
        { label: 'Duplicate cards', value: '0' }
      ],
      points: [
        'Running it twice gives the same result as running it once.',
        'If someone deletes a card by mistake, the next run creates it again.'
      ],
      stack: 'Python, Airtable API, Trello API',
      repoUrl: 'https://github.com/UtkarshD18/automation-two-way-sync-Vision'
    },
    {
      id: 'summitly',
      scene: 'tickets',
      title: 'Summitly',
      overview: 'A website for running events, with a page for each event, accounts and tickets.',
      results: [
        { label: 'Events', value: '20+' },
        { label: 'Ticket records', value: '100+' },
        { label: 'Dynamic pages', value: '10+' }
      ],
      points: ['A REST API with three core data models serves the event pages, tickets and JWT login.'],
      stack: 'MongoDB, Express, React, Node.js, Vite'
    }
  ];
}
