import { Component, inject } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';
import { ThemeService } from '../shared/theme.service';

@Component({
  selector: 'app-nav',
  template: `
    <header class="nav wrap">
      <a class="nav__name" href="#top">{{ name }}</a>
      <nav class="nav__links" aria-label="Sections">
        <a href="#projects">Work</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav>
      <button
        type="button"
        class="nav__mode"
        (click)="theme.toggle($event)"
        [attr.aria-label]="'Switch to ' + (theme.theme() === 'dark' ? 'light' : 'dark') + ' mode'"
      >
        {{ theme.theme() === 'dark' ? 'Light' : 'Dark' }} mode
      </button>
    </header>
  `,
})
export class Nav {
  protected readonly name = PROFILE.name;
  protected readonly theme = inject(ThemeService);
}
