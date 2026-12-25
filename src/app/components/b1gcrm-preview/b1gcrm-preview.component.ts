import { Component, computed, signal } from '@angular/core';

type AgentId = 'orders' | 'support' | 'sales';

@Component({
  selector: 'app-b1gcrm-preview',
  standalone: true,
  template: `
    <div class="demo">
      <h3>Try the routing</h3>
      <p class="note">These are sample messages. Pick one to see which agent gets it.</p>
      <div class="messages">
        @for (sample of samples; track sample.agent) {
          <button type="button" [attr.aria-pressed]="chosen() === sample.agent" (click)="chosen.set(sample.agent)">{{ sample.message }}</button>
        }
      </div>
      <ul class="agents" aria-live="polite">
        @for (sample of samples; track sample.agent) {
          <li [class.on]="chosen() === sample.agent">{{ sample.name }}</li>
        }
      </ul>
      <p>{{ current().how }}</p>
    </div>
  `,
  styles: [`
    .demo { background: var(--white); border: var(--rule); padding: clamp(1.2rem, 2.4vw, 2rem); display: grid; gap: 1rem; }
    h3 { font-size: 1.7rem; }
    .messages { display: grid; gap: .5rem; justify-items: start; }
    button { padding: .55rem .9rem .45rem; border: var(--rule); border-radius: 1.1rem 1.1rem 1.1rem 0; background: var(--white); text-align: left; cursor: pointer; }
    button:hover { background: #fdeebf; }
    button[aria-pressed='true'] { background: var(--ink); color: var(--white); }
    .agents { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); border: var(--rule); }
    .agents li { padding: .7rem .6rem .55rem; text-align: center; font-weight: 650; line-height: 1.2; transition: background-color .2s; }
    .agents li + li { border-left: var(--rule); }
    .agents li.on { background: var(--turmeric); }
  `]
})
export class B1gcrmPreviewComponent {
  readonly samples: { agent: AgentId; name: string; message: string; how: string }[] = [
    { agent: 'orders', name: 'Order tracker', message: 'Where is my order?', how: 'The order tracker reads the status straight from PostgreSQL, so the model never guesses it.' },
    { agent: 'support', name: 'Support', message: 'How do I set up a WhatsApp webhook?', how: 'The support agent searches the knowledge base with pgvector and answers from the documents it finds.' },
    { agent: 'sales', name: 'Sales', message: 'What does it cost for 50 agents?', how: 'The sales agent takes over the conversation and keeps the recent messages as context.' }
  ];
  readonly chosen = signal<AgentId>('orders');
  readonly current = computed(() => this.samples.find((s) => s.agent === this.chosen())!);
}
