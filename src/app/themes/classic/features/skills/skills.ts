import { Component } from '@angular/core';
import { SKILLS } from '../../../../core/content';
import { SectionTitle } from '../../shared/section-title/section-title';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [SectionTitle, ScrollRevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  skillCategories = SKILLS.map((g) => ({ name: g.name, skills: g.items }));
}
