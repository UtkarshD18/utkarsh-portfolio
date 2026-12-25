import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService } from '../../core/services/github.service';

@Component({
  selector: 'app-activity-stats',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="activity" aria-labelledby="github-title">
      <div class="heading">
        <h2 id="github-title">Lately on GitHub</h2>
        <div class="status" aria-live="polite">
          @if (github.loading()) { <p>Loading from GitHub…</p> }
          @if (github.error()) { <p>{{ github.error() }} {{ github.updatedAt() ? 'This is the last data that loaded.' : '' }}</p> }
          @if (github.updatedAt(); as updatedAt) { <p>Loaded {{ updatedAt | date:'d MMM, h:mm a' }}</p> }
          <button type="button" (click)="github.refresh()" [disabled]="github.loading()" title="Works once a minute">Refresh</button>
        </div>
      </div>

      @if (github.repositories().length) {
        <ul class="repos" [attr.aria-busy]="github.loading()">
          @for (repo of github.repositories(); track repo.id) {
            <li>
              <a [href]="repo.html_url" target="_blank" rel="noopener noreferrer">{{ repo.name }}</a>
              <span>{{ repo.description || repo.language || 'No description' }}</span>
              <time [attr.datetime]="repo.pushed_at">{{ repo.pushed_at | date:'d MMM y' }}</time>
            </li>
          }
        </ul>
      }
      @if (github.events().length) {
        <h3>Recent activity</h3>
        <ul class="events">
          @for (event of github.events(); track event.id) {
            <li>
              {{ github.eventLabel(event.type) }} in
              <a [href]="'https://github.com/' + event.repo.name" target="_blank" rel="noopener noreferrer">{{ event.repo.name }}</a>,
              <time [attr.datetime]="event.created_at">{{ event.created_at | date:'d MMM' }}</time>
            </li>
          }
        </ul>
      }
      <p class="more">
        <a href="https://github.com/UtkarshD18?tab=repositories" target="_blank" rel="noopener noreferrer">
          @if (github.profile(); as profile) { All {{ profile.public_repos }} public repositories } @else { My repositories on GitHub }
        </a>
      </p>
    </section>
  `,
  styles: [`
    .activity { padding: clamp(3rem, 6vw, 6rem) var(--gutter) clamp(4rem, 9vw, 9rem); }
    .heading { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem 2rem; margin-bottom: 2rem; }
    h2 { font-size: clamp(2.4rem, 4.6vw, 4.6rem); }
    .status { display: flex; flex-wrap: wrap; gap: .4rem 1.2rem; font-size: 1.0625rem; }
    button { background: none; border: 0; padding: 0; font-weight: 650; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: .2em; cursor: pointer; }
    button:disabled { opacity: .55; cursor: wait; }
    ul { list-style: none; }
    .repos li { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 2fr) auto; gap: .2rem 2rem; align-items: baseline; padding: .85rem 0 .7rem; border-top: var(--rule); }
    .repos a { font-size: 1.5rem; font-weight: 700; line-height: 1.2; text-decoration: none; overflow-wrap: anywhere; }
    .repos a:hover { text-decoration: underline; }
    h3 { font-size: 1.6rem; margin: 2.5rem 0 .8rem; }
    .events li { padding: .2rem 0; overflow-wrap: anywhere; }
    .more { margin-top: 2rem; font-weight: 650; }
    @media (max-width: 768px) { .repos li { grid-template-columns: minmax(0, 1fr); } }
  `]
})
export class ActivityStatsComponent { readonly github = inject(GithubService); }
