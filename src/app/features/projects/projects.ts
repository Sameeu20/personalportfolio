import { Component } from '@angular/core';
import { SectionTitle } from '../../shared/section-title/section-title';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

@Component({
  selector: 'app-projects',
  imports: [SectionTitle, ScrollRevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projects = [
    {
      title: 'Travel Booking Website',
      image: 'assets/project-screenshots/travel-portfolio.jpg',
      tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      github: 'https://github.com/Sameeu20/explore-journey-showcase',
      demo: 'https://explore-journey-showcase.vercel.app/'
    },
    {
      title: 'Curtain & Upholstery Portfolio',
      image: 'assets/project-screenshots/curtain-uppholstery.jpg',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Redux'],
      github: '#',
      demo: 'https://babylon-git-master-sameeu20s-projects.vercel.app/'
    },
    {
      title: 'WellNex Fitness E-Commerce',
      image: 'assets/project-screenshots/wellnex.jpg',
      tech: ['Next.js', 'Node', 'Express', 'MongoDB'],
      github: '#',
      demo: '#'
    }
  ];

  openLink(url: string) {
    if (url !== '#') {
      window.open(url, '_blank');
    }
  }
}
