import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterModule],
  template: `
    <footer class="footer over-canvas">
      <p class="email"><a href="mailto:utkarshdwivedi.182@gmail.com">utkarshdwivedi.182&#64;gmail.com</a></p>
      <div class="rows">
        <nav aria-label="Pages">
          <a routerLink="/">Home</a>
          <a routerLink="/work">Work</a>
          <a routerLink="/about">About</a>
          <a routerLink="/contact">Contact</a>
          <a routerLink="/duel">Duel game</a>
        </nav>
        <nav aria-label="Profiles">
          <a href="https://github.com/UtkarshD18" target="_blank" rel="noopener">GitHub</a>
          <a href="https://www.linkedin.com/in/utkarsh-dwivedi-01489524b/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://leetcode.com/u/UtkarshD18/" target="_blank" rel="noopener">LeetCode</a>
          <a href="/assets/Utkarsh_Dwivedi_Resume.pdf" target="_blank">Resume (PDF)</a>
        </nav>
      </div>
      <p class="small">© 2026 Utkarsh Dwivedi. Built with Angular and three.js.</p>
    </footer>
  `,
  styles: [`
    :host { position: relative; z-index: 1; margin-top: auto; }
    .footer { background: var(--ink); color: var(--white); padding: clamp(3rem, 7vw, 6rem) var(--gutter) 2rem; }
    .email { font-size: clamp(1.35rem, 5vw, 4.5rem); font-weight: 750; font-stretch: 78%; line-height: 1.05; margin-bottom: clamp(2rem, 5vw, 4rem); overflow-wrap: anywhere; }
    .email a { text-decoration: none; }
    .email a:hover { text-decoration: underline; }
    .rows { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1.2rem 3rem; }
    nav { display: flex; flex-wrap: wrap; gap: .5rem 1.6rem; }
    .small { margin-top: 2.5rem; font-size: 1rem; }
    :focus-visible { outline-color: var(--white); }
  `]
})
export class FooterComponent {}
