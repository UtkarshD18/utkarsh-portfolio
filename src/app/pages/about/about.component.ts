import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavigationComponent } from '../../components/navigation/navigation.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { ActivityStatsComponent } from '../../components/activity-stats/activity-stats.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterModule, NavigationComponent, FooterComponent, ActivityStatsComponent],
  template: `
    <div class="page-viewport">
      <app-navigation></app-navigation>

      <main>
        <header class="intro">
          <h1>I like the parts below the framework</h1>
          <div class="intro-text">
            <p>
              I’m a Zoho developer at Dotsquares in Jaipur. I automate business processes on the Zoho platform for any industry, including tax, e‑commerce, real estate, etc. Before that I studied computer science at JECRC University and interned at Healthyonegram.
            </p>
            <p>
              Most of my own projects sit behind the interface: routing between AI agents, document search in PostgreSQL, job queues, and the APIs that hold them together.
            </p>
            <div class="link-row">
              <a href="/assets/Utkarsh_Dwivedi_Resume.pdf" target="_blank" class="button">Resume (PDF)</a>
              <a href="https://github.com/UtkarshD18" target="_blank" rel="noopener">GitHub</a>
            </div>
          </div>
        </header>

        <section class="block">
          <h2>Experience</h2>
          <dl>
            <div><dt>Sep 2026–now</dt><dd><strong>Zoho developer, Dotsquares, Jaipur</strong><br>I automate business processes with Zoho One, CRM, Creator, Desk, Bookings, Analytics and Flow. My projects so far include tax, e‑commerce, real estate, etc.</dd></div>
            <div><dt>Jan–Jun 2026</dt><dd><strong>IT intern, Healthyonegram</strong><br>I worked on B1GCRM, a CRM with AI agents, and BogEcom, an online shop.</dd></div>
          </dl>
        </section>

        <section class="block">
          <div>
            <h2>What I use</h2>
            <p class="note">I don’t limit myself to one field of computer science, so this list keeps growing.</p>
          </div>
          <dl>
            <div><dt>Zoho</dt><dd>Zoho One, CRM, Creator, Desk, Bookings, Analytics, Flow</dd></div>
            <div><dt>Languages</dt><dd>Python, Java, C++, TypeScript, JavaScript, SQL</dd></div>
            <div><dt>AI</dt><dd>LangGraph, LangChain, retrieval with pgvector, agent routing and fallbacks</dd></div>
            <div><dt>Backend</dt><dd>Node.js, Express, REST APIs, Socket.io, Unix domain sockets, JWT and role-based access</dd></div>
            <div><dt>Data and delivery</dt><dd>PostgreSQL, MongoDB, SQLite, Git, GitHub Actions</dd></div>
            <div><dt>Systems</dt><dd>Linux, Fedora</dd></div>
            <div><dt>Exploring</dt><dd>Cybersecurity, blockchain, AI and machine learning, automation with Zoho</dd></div>
          </dl>
        </section>

        <section class="block">
          <h2>Education</h2>
          <dl>
            <div><dt>2022–2026</dt><dd><strong>JECRC University, Jaipur</strong><br>B.Tech in Computer Science and Engineering, CGPA 7.3</dd></div>
            <div><dt>2022</dt><dd><strong>Central Public Sr. Sec. School, Udaipur</strong><br>Class XII, Science, 82%</dd></div>
            <div><dt>2020</dt><dd><strong>Central Public Sr. Sec. School, Udaipur</strong><br>Class X, 87%</dd></div>
          </dl>
        </section>

        <section class="block">
          <h2>Certificates</h2>
          <dl>
            <div><dt>Jul 2025</dt><dd><strong>IBM Python 101 for Data Science</strong><br><span class="id">ID f789e8af3738466393e53ab329fd8373</span></dd></div>
            <div><dt>Jan–Apr 2025</dt><dd><strong>Leadership and Team Effectiveness, NPTEL</strong><br><span class="id">ID NPTEL25MG38S114740245</span></dd></div>
          </dl>
        </section>

        <section class="block">
          <h2>Table tennis</h2>
          <dl>
            <div><dt>Nationals</dt><dd><strong>Represented Rajasthan twice, in consecutive years</strong><br>National table tennis championships, in the U14 and U17 categories</dd></div>
            <div><dt>State</dt><dd><strong>Captain, Udaipur U17 team</strong><br>Led the team to the state championship title</dd></div>
          </dl>
        </section>

        <app-activity-stats></app-activity-stats>
      </main>

      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    .page-viewport { --ground: var(--sky); }
    .intro { background: var(--ground); padding: clamp(3rem, 8vw, 8rem) var(--gutter) clamp(3rem, 6vw, 6rem); }
    h1 { font-size: clamp(3.2rem, 9.6vw, 10.5rem); line-height: .84; max-width: 11ch; margin-bottom: clamp(2rem, 4vw, 4rem); }
    .intro-text { margin-left: auto; width: min(100%, 38rem); display: grid; gap: 1.2rem; font-size: 1.35rem; line-height: 1.42; }
    .block { display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem 3rem; padding: clamp(3rem, 6vw, 6rem) var(--gutter) 0; }
    h2 { font-size: clamp(2.4rem, 4.6vw, 4.6rem); }
    dl > div { display: grid; grid-template-columns: 11rem 1fr; gap: .2rem 2rem; padding: .95rem 0 .8rem; border-top: var(--rule); }
    dt { font-weight: 700; }
    .note { margin-top: 1.2rem; max-width: 24rem; }
    .id { overflow-wrap: anywhere; }
    @media (max-width: 899px) {
      .block { grid-template-columns: 1fr; }
      dl > div { grid-template-columns: 1fr; }
    }
  `]
})
export class AboutComponent {}
