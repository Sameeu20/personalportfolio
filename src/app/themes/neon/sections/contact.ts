import { Component, signal } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-contact',
  template: `
    <section id="contact" class="contact" aria-labelledby="contact-title">
      <div class="wrap">
        <h2 id="contact-title">Hiring a full stack developer? Email me.</h2>
        <a class="contact__email" [href]="'mailto:' + p.email">{{ p.email }}</a>
        <div class="contact__row">
          <button type="button" class="btn" (click)="copy()">
            <span aria-live="polite">{{ copied() ? 'Copied' : 'Copy email address' }}</span>
          </button>
          <a class="link" [href]="p.linkedin" target="_blank" rel="noopener">LinkedIn</a>
          <a class="link" [href]="p.github" target="_blank" rel="noopener">GitHub</a>
          <a class="link" [href]="p.resume" target="_blank" rel="noopener">Resume</a>
        </div>
        <footer>© {{ year }} {{ p.name }}, {{ p.location }}</footer>
      </div>
    </section>
  `,
})
export class Contact {
  protected readonly p = PROFILE;
  protected readonly year = new Date().getFullYear();
  protected readonly copied = signal(false);

  async copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    } catch {
      location.href = 'mailto:' + PROFILE.email;
    }
  }
}
