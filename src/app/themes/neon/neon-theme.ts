import { Component, DestroyRef, inject } from '@angular/core';
import { Hero } from './sections/hero';
import { Projects } from './sections/projects';
import { Experience } from './sections/experience';
import { Skills } from './sections/skills';
import { Contact } from './sections/contact';

@Component({
  selector: 'app-neon-theme',
  imports: [Hero, Projects, Experience, Skills, Contact],
  template: `
    <a class="skip-link" href="#projects">Skip to work</a>
    <main>
      <app-hero />
      <app-projects />
      <app-experience />
      <app-skills />
      <app-contact />
    </main>
  `,
})
export class NeonTheme {
  constructor() {
    // Neon has its own favicon; put the shared one back when the visitor switches theme.
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
    if (!icon) return;
    const shared = icon.href;
    icon.href = 'favicon-neon.svg';
    inject(DestroyRef).onDestroy(() => (icon.href = shared));
  }
}
