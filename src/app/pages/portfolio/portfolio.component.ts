import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavigationComponent } from '../../components/navigation/navigation.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { ActivityStatsComponent } from '../../components/activity-stats/activity-stats.component';
import { BlockStageComponent } from '../../components/block-stage/block-stage.component';
import { SceneName } from '../../components/block-stage/formations';

interface Chapter {
  id: string;
  scene: SceneName;
  title: string;
  text: string;
  stack: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [RouterModule, NavigationComponent, FooterComponent, ActivityStatsComponent, BlockStageComponent],
  template: `
    <div class="page-viewport">
      <app-block-stage></app-block-stage>
      <app-navigation></app-navigation>

      <main>
        <section class="chapter hero" data-scene="lakePalace">
          <div class="pin">
            <div class="copy">
              <h1>Utkarsh Dwivedi</h1>
              <p class="lead">I’m a Zoho developer at Dotsquares in Jaipur. I also build AI agent systems, backend services and web apps.</p>
              <div class="link-row">
                <a routerLink="/work" class="button">See my work</a>
                <a href="/assets/Utkarsh_Dwivedi_Resume.pdf" target="_blank">Resume (PDF)</a>
                <a href="https://github.com/UtkarshD18" target="_blank" rel="noopener">GitHub</a>
              </div>
              <p class="aside">This is the Lake Palace in Udaipur, where I went to school. As captain, I led the city’s table tennis team to the state title by beating Jaipur. Then I moved to Jaipur for college. Scroll to turn the palace into my projects.</p>
            </div>
          </div>
        </section>

        @for (chapter of chapters; track chapter.id) {
          <section class="chapter" [attr.data-scene]="chapter.scene">
            <div class="pin">
              <div class="copy">
                <h2>{{ chapter.title }}</h2>
                <p>{{ chapter.text }}</p>
                <p class="stack">{{ chapter.stack }}</p>
                <div class="link-row"><a routerLink="/work" [fragment]="chapter.id">More about {{ chapter.title }}</a></div>
              </div>
            </div>
          </section>
        }

        <div class="sheet over-canvas">
          <section class="background" aria-labelledby="background-title">
            <h2 id="background-title">Where I’ve worked, and what I work with</h2>
            <dl>
              <div>
                <dt>Now</dt>
                <dd>Zoho developer at Dotsquares, Jaipur, since September 2026. I automate business processes for any industry that Zoho can serve. My projects so far include tax, e‑commerce, real estate, etc.</dd>
              </div>
              <div>
                <dt>Zoho</dt>
                <dd>Zoho One, CRM, Creator, Desk, Bookings, Analytics and Flow.</dd>
              </div>
              <div>
                <dt>Internship</dt>
                <dd>IT intern at Healthyonegram, January to June 2026. I worked on B1GCRM and BogEcom there.</dd>
              </div>
              <div>
                <dt>AI systems</dt>
                <dd>LangGraph and LangChain for routing between agents, and PostgreSQL with pgvector for document search.</dd>
              </div>
              <div>
                <dt>Backend</dt>
                <dd>Python and Node.js, REST APIs, SQLite job queues, Unix sockets, JWT login and role-based access.</dd>
              </div>
              <div>
                <dt>Fundamentals</dt>
                <dd>C++ and Java, with 100+ data structures and algorithms problems solved on LeetCode and Code360.</dd>
              </div>
            </dl>
          </section>
          <app-activity-stats></app-activity-stats>
        </div>

        <section class="chapter last" data-scene="envelope">
          <div class="pin">
            <div class="copy">
              <h2>Write to me</h2>
              <p>Tell me about your project, whether it needs Zoho, a web app or an AI system. You can write about a role too.</p>
              <div class="link-row">
                <a routerLink="/contact" class="button">Send a message</a>
                <a href="https://www.linkedin.com/in/utkarsh-dwivedi-01489524b/" target="_blank" rel="noopener">LinkedIn</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    main { position: relative; z-index: 1; margin-top: -3.9rem; }
    .chapter { height: 185vh; }
    .chapter.hero { height: 135vh; }
    .chapter.last { height: 130vh; }
    .pin {
      position: sticky;
      top: 0;
      height: 100vh;
      height: 100svh;
      display: flex;
      align-items: center;
      padding: 5rem var(--gutter) 2rem;
    }
    .copy { width: min(44%, 36rem); display: flex; flex-direction: column; gap: 1.4rem; }
    h1 { font-size: clamp(4rem, 12.4vw, 13.5rem); line-height: .8; letter-spacing: -.025em; margin-bottom: .1em; }
    h2 { font-size: clamp(2.6rem, 6.2vw, 6.5rem); }
    p { font-size: clamp(1.1rem, 1.55vw, 1.5rem); line-height: 1.4; }
    .lead { font-weight: 550; }
    .stack { font-weight: 650; }
    .aside { font-size: 1.0625rem; max-width: 31rem; }

    .sheet { position: relative; background: var(--white); }
    .background { padding: clamp(4rem, 9vw, 9rem) var(--gutter) clamp(2rem, 5vw, 5rem); }
    .background h2 { max-width: 13ch; margin-bottom: clamp(2rem, 5vw, 4.5rem); }
    dl { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem clamp(2rem, 6vw, 7rem); max-width: 78rem; }
    dt { font-size: 1.6rem; font-weight: 750; line-height: 1.2; margin-bottom: .3rem; }
    dd { max-width: 34rem; }

    @media (max-width: 599px), (max-width: 899px) and (orientation: portrait) {
      .pin { align-items: flex-end; padding-top: 4rem; padding-bottom: 1.8rem; }
      /* The text leaves upwards through the model here, so it fades before they meet. */
      .copy { width: 100%; max-width: 34rem; gap: .85rem; opacity: calc(1 - var(--leaving, 0) * 7); }
      h1 { font-size: clamp(3.6rem, 20vw, 8rem); }
      dl { grid-template-columns: 1fr; gap: 1.8rem; }
      .aside { font-size: 1rem; line-height: 1.32; }
      .hero .link-row { gap: .8rem 1.1rem; font-size: 1.0625rem; }
    }
    /* Shorter phones: the name fits on one line, which leaves room for the text below. */
    @media (max-width: 599px) and (max-height: 820px) { h1 { font-size: clamp(3.1rem, 16.5vw, 3.6rem); } }
    @media (max-width: 374px) { .hero .pin { padding-bottom: 1.1rem; } .hero .aside { font-size: .9375rem; line-height: 1.28; } }
    @media (max-width: 599px) and (max-height: 620px) { .hero .aside { display: none; } }
    @media (max-width: 899px) and (max-height: 720px) and (orientation: portrait) {
      h1 { font-size: clamp(3.1rem, 16.5vw, 3.6rem); }
      .copy { gap: .65rem; }
      p { font-size: 1.0625rem; line-height: 1.32; }
    }
    /* Phones held sideways: text and model side by side, everything a little tighter. */
    @media (max-height: 480px) and (orientation: landscape) {
      .pin { padding-top: 3.6rem; padding-bottom: .8rem; }
      .copy { gap: .6rem; }
      h1 { font-size: clamp(3.4rem, 10vw, 5rem); }
      h2 { font-size: 2.2rem; }
      .chapter p { font-size: 1rem; line-height: 1.3; }
      .hero .aside { display: none; }
    }
  `]
})
export class PortfolioComponent {
  readonly chapters: Chapter[] = [
    {
      id: 'b1gcrm',
      scene: 'router',
      title: 'B1GCRM',
      text: 'Every customer message meets one router, which hands it to the right agent: support, sales or order tracking. It picks correctly 98% of the time, and the synthesis prompt is 45% shorter than before.',
      stack: 'LangGraph, PostgreSQL, pgvector, React, Node.js'
    },
    {
      id: 'bogecom',
      scene: 'shop',
      title: 'BogEcom',
      text: 'An online shop I built and deployed during my internship. It has two payment gateways, role-based access, automated deploys and more than 5,000 monthly active users.',
      stack: 'Next.js, Node.js, MongoDB, Firebase, GCP'
    },
    {
      id: 'mediaforge',
      scene: 'film',
      title: 'MediaForge',
      text: 'A background program that watches a folder and transcodes whatever lands in it, one queued job after another. In a stress test with 100 files it stayed under 73 MB of memory.',
      stack: 'Python, FFmpeg, SQLite, PySide6'
    },
    {
      id: 'dsvisualizer',
      scene: 'structures',
      title: 'Data Structure Visualizer',
      text: 'A VS Code extension that draws your arrays, trees and linked lists, and animates the algorithm one step at a time. It parses the code to follow each variable.',
      stack: 'TypeScript, Tree-sitter, Babel, D3.js'
    },
    {
      id: 'airtable-trello',
      scene: 'sync',
      title: 'Airtable–Trello sync',
      text: 'Leads in Airtable turn into Trello tasks and stay up to date. It removed 80–90% of the manual updates, never makes a duplicate card, and restores cards that get deleted.',
      stack: 'Python, REST APIs'
    }
  ];
}
