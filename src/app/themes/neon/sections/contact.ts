import { Component, signal } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { MagneticDirective } from '../shared/pointer.directives';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [Icon, MagneticDirective, RevealDirective],
  template: `
    <section id="contact" class="section contact">
      <div class="contact__glow" aria-hidden="true"></div>
      <div class="container contact__inner">
        <p class="eyebrow" reveal>05 — Contact</p>
        <h2 class="contact__title" reveal="80">Let's build something <span class="gradient-text">great together.</span></h2>
        <p class="contact__lead" reveal="160">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is open.
        </p>

        <div class="contact__actions" reveal="240">
          <a class="btn btn--primary btn--lg" [href]="'mailto:' + p.email" magnetic="0.35">
            <app-icon name="mail" [size]="20" /> Say hello
          </a>
          <button class="btn btn--ghost btn--lg" (click)="copy()" [attr.aria-label]="'Copy email ' + p.email">
            <app-icon [name]="copied() ? 'check' : 'copy'" [size]="18" /> {{ p.email }}
          </button>
        </div>

        <div class="contact__links" reveal="320">
          <a [href]="p.linkedin" target="_blank" rel="noopener"><app-icon name="linkedin" [size]="18" /> LinkedIn</a>
          <a [href]="p.github" target="_blank" rel="noopener"><app-icon name="github" [size]="18" /> GitHub</a>
          <a [href]="p.resume" target="_blank" rel="noopener"><app-icon name="download" [size]="18" /> Resume</a>
        </div>
      </div>

      <footer class="footer container">
        <span>© {{ year }} {{ p.name }}</span>
        <span class="muted">Built with Angular {{ '·' }} signals {{ '·' }} view transitions</span>
      </footer>

      @if (copied()) {
        <div class="toast" role="status" animate.enter="toast-in" animate.leave="toast-out">
          <app-icon name="check" [size]="16" /> Email copied
        </div>
      }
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
