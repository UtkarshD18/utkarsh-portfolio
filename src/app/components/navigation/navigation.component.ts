import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [RouterModule],
  template: `
    <header class="navbar over-canvas">
      <a routerLink="/" class="brand">Utkarsh Dwivedi</a>
      <nav aria-label="Main">
        <a routerLink="/work" routerLinkActive="active" ariaCurrentWhenActive="page">Work</a>
        <a routerLink="/about" routerLinkActive="active" ariaCurrentWhenActive="page">About</a>
        <a routerLink="/duel" class="wide-only">Duel game</a>
        <a href="/assets/Utkarsh_Dwivedi_Resume.pdf" target="_blank" class="wide-only">Resume</a>
        <a routerLink="/contact" routerLinkActive="active" ariaCurrentWhenActive="page">Contact</a>
      </nav>
    </header>
  `,
  styles: [`
    :host { position: sticky; top: 0; z-index: 100; }
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 1rem;
      padding: .95rem var(--gutter) .8rem;
      background: var(--ground);
    }
    .brand { font-weight: 800; text-decoration: none; white-space: nowrap; }
    nav { display: flex; gap: clamp(.9rem, 2.4vw, 2.2rem); }
    nav a { text-decoration: none; font-weight: 550; white-space: nowrap; }
    nav a:hover, nav a.active { text-decoration: underline; text-decoration-thickness: 3px; }
    @media (max-width: 768px) {
      .navbar { font-size: 1.05rem; }
      .wide-only { display: none; }
    }
    @media (max-width: 359px) {
      .navbar { font-size: .95rem; gap: .6rem; padding-inline: 1rem; }
      nav { gap: .7rem; }
    }
  `]
})
export class NavigationComponent {}
