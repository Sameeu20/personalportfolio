import { Component } from '@angular/core';
import { EXPERIENCE } from '../data/portfolio.data';

@Component({
  selector: 'app-experience',
  template: `
    <section id="experience" class="section wrap" aria-labelledby="experience-title">
      <h2 id="experience-title">Where I've worked</h2>
      <ol class="jobs">
        @for (job of jobs; track job.company) {
          <li class="job">
            <h3>{{ job.company }}</h3>
            <div class="job__body">
              <p class="job__role">{{ job.role }}</p>
              <p class="quiet">{{ job.period }}</p>
              <p>{{ job.summary }}</p>
              @if (job.points.length) {
                <ul>
                  @for (pt of job.points; track pt) {
                    <li>{{ pt }}</li>
                  }
                </ul>
              }
            </div>
          </li>
        }
      </ol>
    </section>
  `,
})
export class Experience {
  protected readonly jobs = EXPERIENCE;
}
