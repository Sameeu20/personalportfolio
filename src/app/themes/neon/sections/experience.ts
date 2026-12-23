import { Component } from '@angular/core';
import { EXPERIENCE } from '../data/portfolio.data';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-experience',
  imports: [RevealDirective],
  template: `
    <section id="experience" class="section section--alt">
      <div class="container">
        <header class="section-head" reveal>
          <p class="eyebrow">02 — Experience</p>
          <h2>Where I've been <span class="gradient-text">building.</span></h2>
        </header>

        <div class="timeline-wrap">
        <div class="timeline__rail" aria-hidden="true"><i></i></div>
        <ol class="timeline">
          @for (job of jobs; track job.company; let i = $index) {
            <li class="timeline__item" reveal="{{ i * 120 }}">
              <span class="timeline__dot" aria-hidden="true"></span>
              <div class="card timeline__card">
                <div class="timeline__top">
                  <div>
                    <h3>{{ job.role }}</h3>
                    <p class="timeline__company">{{ job.company }}</p>
                  </div>
                  <span class="chip" [class.chip--live]="job.period === 'Current'">{{ job.period }}</span>
                </div>
                <p class="timeline__summary">{{ job.summary }}</p>
                @if (job.points.length) {
                  <ul class="ticks">
                    @for (pt of job.points; track pt) {
                      <li>{{ pt }}</li>
                    }
                  </ul>
                }
                @if (job.stack.length) {
                  <div class="tags">
                    @for (t of job.stack; track t) {
                      <span class="tag">{{ t }}</span>
                    }
                  </div>
                }
              </div>
            </li>
          }
        </ol>
        </div>
      </div>
    </section>
  `,
})
export class Experience {
  protected readonly jobs = EXPERIENCE;
}
