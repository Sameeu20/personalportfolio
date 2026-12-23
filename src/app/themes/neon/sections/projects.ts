import { Component } from '@angular/core';
import { PROJECTS } from '../data/portfolio.data';

@Component({
  selector: 'app-projects',
  template: `
    <section id="projects" class="section wrap" aria-labelledby="projects-title">
      <h2 id="projects-title">Sites I've built</h2>
      <div class="projects">
        @for (p of projects; track p.title) {
          <article class="project">
            <img
              [src]="p.image"
              [alt]="'Home page of ' + p.title"
              width="1750"
              height="700"
              loading="lazy"
            />
            <div class="project__text">
              <h3>{{ p.title }}</h3>
              <div>
                <p>{{ p.blurb }}</p>
                <p class="quiet">{{ p.stack.join(', ') }}</p>
                @if (p.live) {
                  <a
                    class="link"
                    [href]="p.live"
                    target="_blank"
                    rel="noopener"
                    [attr.aria-label]="'Visit ' + p.title"
                    >Visit the site</a
                  >
                }
              </div>
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export class Projects {
  protected readonly projects = PROJECTS;
}
