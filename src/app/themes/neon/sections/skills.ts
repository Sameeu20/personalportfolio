import { Component, computed, signal } from '@angular/core';
import { SKILLS } from '../data/portfolio.data';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  template: `
    <section id="skills" class="section">
      <div class="container">
        <header class="section-head" reveal>
          <p class="eyebrow">03 — Skills</p>
          <h2>The stack I <span class="gradient-text">ship with.</span></h2>
        </header>

        <div class="filters" role="tablist" aria-label="Skill groups" reveal="100">
          <button role="tab" [attr.aria-selected]="group() === 'All'" [class.on]="group() === 'All'" (click)="group.set('All')">All</button>
          @for (g of groups; track g.group) {
            <button role="tab" [attr.aria-selected]="group() === g.group" [class.on]="group() === g.group" (click)="group.set(g.group)">
              {{ g.group }}
            </button>
          }
        </div>

        <div class="skill-cloud" reveal="180">
          @for (s of visible(); track s.name; let i = $index) {
            <span class="skill" animate.enter="skill-in" animate.leave="skill-out" [style.--i]="i">
              <small>{{ s.group }}</small>{{ s.name }}
            </span>
          }
        </div>
      </div>

      <div class="marquee" aria-hidden="true">
        <div class="marquee__track">
          @for (n of [0, 1]; track n) {
            @for (s of all; track s.name) {
              <span>{{ s.name }}</span><i>✦</i>
            }
          }
        </div>
      </div>
    </section>
  `,
})
export class Skills {
  protected readonly groups = SKILLS;
  protected readonly all = SKILLS.flatMap((g) => g.items.map((name) => ({ name, group: g.group })));
  protected readonly group = signal('All');
  protected readonly visible = computed(() =>
    this.group() === 'All' ? this.all : this.all.filter((s) => s.group === this.group()),
  );
}
