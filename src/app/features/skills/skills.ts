import { Component } from '@angular/core';
import { SectionTitle } from '../../shared/section-title/section-title';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [SectionTitle, ScrollRevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  skillCategories = [
    {
      name: 'Frontend',
      skills: ['Angular', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS']
    },
    {
      name: 'Backend',
      skills: ['Java', 'Spring Boot', 'REST', 'gRPC', 'Microservices']
    },
    {
      name: 'Database',
      skills: ['MongoDB', 'MySQL', 'Redis']
    },
    {
      name: 'Cloud & DevOps',
      skills: ['Docker', 'Jenkins', 'Google Cloud']
    }
  ];
}
