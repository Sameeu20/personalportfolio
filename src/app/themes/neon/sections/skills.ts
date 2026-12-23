import { Component } from '@angular/core';
import { SKILLS } from '../data/portfolio.data';

@Component({
  selector: 'app-skills',
  template: `
    <section id="skills" class="section wrap" aria-labelledby="skills-title">
      <h2 id="skills-title">What I use</h2>
      <dl class="skills">
        @for (g of groups; track g.name) {
          <div>
            <dt>{{ g.name }}</dt>
            <dd>{{ g.items.join(', ') }}</dd>
          </div>
        }
      </dl>
    </section>
  `,
})
export class Skills {
  protected readonly groups = SKILLS;
}
