import { Component } from '@angular/core';
import { PROJECTS } from '../../../../core/content';
import { SectionTitle } from '../../shared/section-title/section-title';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

@Component({
  selector: 'app-projects',
  imports: [SectionTitle, ScrollRevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projects = PROJECTS.map((p) => ({
    title: p.title,
    image: p.image,
    tech: p.stack,
    github: p.github ?? '#',
    demo: p.live ?? '#',
  }));

  openLink(url: string) {
    if (url !== '#') {
      window.open(url, '_blank');
    }
  }
}
