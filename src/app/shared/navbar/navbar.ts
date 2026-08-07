import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  isMobileMenuOpen = false;

  navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  scrollToSection(event: Event, href: string) {
    event.preventDefault();
    
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      if (element) {
        // Smooth scroll to the element
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Re-trigger animations in this section for a dramatic effect on click
        const revealElements = element.querySelectorAll('[appScrollReveal]');
        revealElements.forEach((el: any) => {
          const animClass = el.getAttribute('appScrollReveal') || 'animate-fade-in-up';
          el.classList.remove(animClass);
          el.classList.add('opacity-0');
          // Force reflow
          void el.offsetWidth;
          el.classList.add(animClass);
          el.classList.remove('opacity-0');
        });
      }
    }
    this.isMobileMenuOpen = false;
  }
}
