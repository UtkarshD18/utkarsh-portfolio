import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationComponent } from '../../components/navigation/navigation.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, NavigationComponent, FooterComponent],
  template: `
    <div class="page-viewport">
      <app-navigation></app-navigation>

      <main class="contact-stage">
        <div class="content-container">
          <div class="contact-grid">
            <div class="contact-info">
              <h1>Write to me</h1>
              <p>If you have a project, a role or a question, use the form or email me. I work with Zoho, web apps, backend services and AI systems.</p>
              <dl>
                <div><dt>Email</dt><dd><a href="mailto:utkarshdwivedi.182@gmail.com">utkarshdwivedi.182&#64;gmail.com</a></dd></div>
                <div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/utkarsh-dwivedi-01489524b/" target="_blank" rel="noopener">utkarsh-dwivedi-01489524b</a></dd></div>
                <div><dt>GitHub</dt><dd><a href="https://github.com/UtkarshD18" target="_blank" rel="noopener">UtkarshD18</a></dd></div>
                <div><dt>LeetCode</dt><dd><a href="https://leetcode.com/u/UtkarshD18/" target="_blank" rel="noopener">UtkarshD18</a></dd></div>
                <div><dt>Time zone</dt><dd>India, UTC+5:30</dd></div>
              </dl>
            </div>

            <div class="form-container">
              @if (isSubmitted()) {
                <div class="success-message">
                  <h2>Message sent</h2>
                  <p>Thanks, {{ formData.name }}. I’ll reply to {{ formData.email }}.</p>
                  <button class="button" (click)="resetForm()">Send another message</button>
                </div>
              } @else {
                <form (ngSubmit)="submitMessage()" class="contact-form">
                  <p class="delivery-note">FormSubmit delivers this form to my inbox.</p>
                  <div class="honeypot" aria-hidden="true"><label for="website">Leave this field empty</label><input id="website" name="website" [(ngModel)]="website" tabindex="-1" autocomplete="off" /></div>
                  @if (submissionError()) {
                    <div class="form-error" role="alert"><p>{{ submissionError() }}</p><a [href]="emailFallback()">Open your email app instead</a></div>
                  }

                  <div class="form-group">
                    <label for="name">Your name</label>
                    <input
                      type="text"
                      id="name"
                      [(ngModel)]="formData.name"
                      name="name"
                      maxlength="100"
                      autocomplete="name"
                      required
                    />
                  </div>

                  <div class="form-group">
                    <label for="email">Your email</label>
                    <input
                      type="email"
                      id="email"
                      [(ngModel)]="formData.email"
                      name="email"
                      maxlength="254"
                      autocomplete="email"
                      email
                      required
                    />
                  </div>

                  <div class="form-group">
                    <label for="projectType">What is it about?</label>
                    <select id="projectType" [(ngModel)]="formData.projectType" name="projectType">
                      <option value="project">A project</option>
                      <option value="zoho">Zoho work</option>
                      <option value="fulltime">A full-time role</option>
                      <option value="internship">An internship</option>
                      <option value="general">Something else</option>
                    </select>
                  </div>

                  <div class="form-group">
                    <label for="message">Message <span class="hint">(at least 10 characters)</span></label>
                    <textarea
                      id="message"
                      [(ngModel)]="formData.message"
                      name="message"
                      minlength="10"
                      maxlength="6000"
                      rows="5"
                      required
                    ></textarea>
                  </div>

                  @if (missing()) { <p class="form-error" role="alert">{{ missing() }}</p> }

                  <button
                    type="submit"
                    class="button"
                    [disabled]="isSubmitting()"
                  >
                    <span>{{ isSubmitting() ? 'Sending…' : 'Send message' }}</span>
                  </button>
                </form>
              }
            </div>
          </div>
        </div>
      </main>

      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    .page-viewport { --ground: var(--turmeric); background: var(--ground); }
    main { padding: clamp(2.5rem, 6vw, 6rem) var(--gutter) clamp(4rem, 8vw, 8rem); }
    .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem clamp(3rem, 7vw, 8rem); align-items: start; }
    .contact-info { min-width: 0; }
    h1 { font-size: clamp(3.8rem, 10vw, 11rem); line-height: .82; margin-bottom: 2rem; }
    .contact-info > p { font-size: 1.35rem; line-height: 1.42; max-width: 32rem; margin-bottom: 2.2rem; }
    dl > div { display: grid; grid-template-columns: 7.5rem minmax(0, 1fr); padding: .7rem 0 .55rem; border-top: var(--rule); }
    dt { font-weight: 700; }
    dd { overflow-wrap: anywhere; }

    .form-container { background: var(--white); border: var(--rule); padding: clamp(1.4rem, 3vw, 3rem); min-width: 0; }
    .contact-form, .success-message { display: grid; gap: 1.4rem; justify-items: start; }
    .success-message h2 { font-size: 3rem; }
    .form-group { display: grid; gap: .35rem; width: 100%; }
    label { font-weight: 700; }
    .hint { font-weight: 400; }
    .form-group input, .form-group select, .form-group textarea { width: 100%; padding: .7rem .8rem .6rem; background: var(--white); border: var(--rule); border-radius: 0; }
    .form-group textarea { resize: vertical; }
    .form-group :is(input, select, textarea):focus { outline: 3px solid var(--sky); outline-offset: 0; }
    .form-error { width: 100%; padding: 1rem; border: 2px solid var(--red); }
    .honeypot { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

    @media (max-width: 899px) { .contact-grid { grid-template-columns: minmax(0, 1fr); } }
    @media (max-width: 480px) {
      .contact-info dl > div { grid-template-columns: 1fr; }
    }
  `]
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    projectType: 'project',
    message: ''
  };

  readonly isSubmitting = signal<boolean>(false);
  readonly isSubmitted = signal<boolean>(false);

  /** What the visitor still has to fill in, shown next to the button. */
  readonly missing = signal('');
  readonly submissionError = signal('');
  website = '';

  async submitMessage(): Promise<void> {
    if (this.isSubmitting() || this.website) return;
    const name = this.formData.name.trim();
    const email = this.formData.email.trim();
    const message = this.formData.message.trim();
    const problem =
      !name || name.length > 100 ? 'Enter your name.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ? 'Enter an email address like name@example.com.'
      : message.length < 10 ? 'Write a message of at least 10 characters.'
      : message.length > 6000 ? 'Shorten your message to 6,000 characters or fewer.'
      : '';
    this.missing.set(problem);
    if (problem) return;
    this.isSubmitting.set(true);
    this.submissionError.set('');
    try {
      const response = await fetch('https://formsubmit.co/ajax/utkarshdwivedi.182@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: AbortSignal.timeout(20_000),
        body: JSON.stringify({ name, email, message, inquiryType: this.formData.projectType,
          _subject: `[Portfolio Inquiry] ${this.formData.projectType} from ${name}`,
          _template: 'table', _honey: this.website, _url: window.location.href })
      });
      const result = await response.json();
      const serviceMessage = String(result.message ?? '');
      if (/activat|confirm.*email/i.test(serviceMessage)) {
        this.submissionError.set('This form is waiting for activation, so your message was not sent. Please email me directly with the link below.');
        return;
      }
      if (!response.ok || !(result.success === true || result.success === 'true')) {
        throw new Error('The email service could not accept this message. Please try again or email me directly.');
      }
      this.isSubmitted.set(true);
    } catch (error) {
      this.submissionError.set(error instanceof Error && error.message.startsWith('The email service')
        ? error.message : 'Your message could not be confirmed. Please retry or use the direct email link.');
    } finally {
      this.isSubmitting.set(false);
    }
  }

  emailFallback(): string {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${this.formData.projectType} — ${this.formData.name}`);
    const body = encodeURIComponent(`Sender: ${this.formData.name}\nReply to: ${this.formData.email}\n\n${this.formData.message}`);
    return `mailto:utkarshdwivedi.182@gmail.com?subject=${subject}&body=${body}`;
  }

  resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      projectType: 'project',
      message: ''
    };
    this.isSubmitted.set(false);
    this.submissionError.set('');
    this.missing.set('');
    this.website = '';
  }
}
