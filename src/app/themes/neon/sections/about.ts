import { Component, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { ABOUT } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';
import { TiltDirective } from '../shared/pointer.directives';

@Component({
  selector: 'app-about',
  imports: [Icon, RevealDirective, TiltDirective],
  template: `
    <section id="about" class="section">
      <div class="container">
        <header class="section-head" reveal>
          <p class="eyebrow">01 — About</p>
          <h2>Engineering that scales, <span class="gradient-text">interfaces that feel fast.</span></h2>
        </header>

        <div class="about">
          <div class="about__text">
            @for (para of a.paragraphs; track $index) {
              <p reveal="{{ $index * 120 }}">{{ para }}</p>
            }
            <div class="stats" reveal="200">
              @for (s of a.stats; track s.label; let i = $index) {
                <div class="stat">
                  <strong class="stat__value">{{ counts()[i] }}{{ s.suffix }}</strong>
                  <span class="stat__label">{{ s.label }}</span>
                </div>
              }
            </div>
          </div>

          <div class="bento">
            @for (item of a.pillars; track item.title; let i = $index) {
              <article class="card card--spot" tilt="6" reveal="{{ i * 90 }}">
                <span class="card__icon"><app-icon [name]="item.icon" [size]="22" /></span>
                <h3>{{ item.title }}</h3>
                <p>{{ item.text }}</p>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly a = ABOUT;
  protected readonly counts = signal(ABOUT.stats.map(() => 0));
  private el = inject(ElementRef<HTMLElement>);

  constructor() {
    afterNextRender(() => {
      const target = this.el.nativeElement.querySelector('.stats');
      if (!target) return;
      const run = () => {
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min((now - start) / 1400, 1);
          const e = 1 - Math.pow(1 - t, 4);
          this.counts.set(ABOUT.stats.map((s) => Math.round(s.value * e)));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          run();
          io.disconnect();
        }
      });
      io.observe(target);
    });
  }
}
