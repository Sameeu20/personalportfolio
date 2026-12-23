import { Component, afterNextRender, output, signal } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';

/** Full-screen intro: counter 0 → 100, staggered name, then a curtain wipe. */
@Component({
  selector: 'app-loader',
  template: `
    <div class="loader" animate.leave="loader-leave" role="status" aria-live="polite">
      <div class="loader__name" aria-hidden="true">
        @for (ch of letters; track $index) {
          <span [style.--i]="$index">{{ ch === ' ' ? ' ' : ch }}</span>
        }
      </div>
      <div class="loader__bar"><i [style.transform]="'scaleX(' + progress() / 100 + ')'"></i></div>
      <div class="loader__meta">
        <span>Loading portfolio</span>
        <span class="mono">{{ progress().toString().padStart(3, '0') }}</span>
      </div>
      <span class="sr-only">Loading {{ progress() }} percent</span>
    </div>
  `,
})
export class Loader {
  readonly done = output<void>();
  protected readonly letters = PROFILE.name.split('');
  protected readonly progress = signal(0);

  constructor() {
    afterNextRender(() => {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const duration = reduce ? 200 : 1700;
      const start = performance.now();
      const ready = document.fonts?.ready ?? Promise.resolve();
      let fontsReady = false;
      ready.then(() => (fontsReady = true));

      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        // Hold at 90% until fonts are in, so the hero never flashes unstyled text.
        const cap = fontsReady ? 100 : 90;
        this.progress.set(Math.round(Math.min(eased * 100, cap)));
        if (this.progress() < 100) requestAnimationFrame(tick);
        else setTimeout(() => this.done.emit(), reduce ? 0 : 250);
      };
      requestAnimationFrame(tick);
    });
  }
}
