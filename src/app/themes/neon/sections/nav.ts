import { Component, inject, input, signal } from '@angular/core';
import { Icon } from '../shared/icon';
import { ThemeService } from '../shared/theme.service';
import { MagneticDirective } from '../shared/pointer.directives';

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

@Component({
  selector: 'app-nav',
  imports: [Icon, MagneticDirective],
  template: `
    <header class="nav" [class.nav--hidden]="hidden()" [class.nav--solid]="scrolled()">
      <a class="nav__logo" href="#top" aria-label="Back to top">
        <span class="nav__logo-mark">AS</span>
      </a>

      <nav class="nav__links" aria-label="Sections">
        @for (l of links; track l.id) {
          <a [href]="'#' + l.id" [class.active]="active() === l.id" [attr.aria-current]="active() === l.id ? 'true' : null">
            {{ l.label }}
            @if (active() === l.id) {
              <span class="nav__pill" animate.enter="pill-in" aria-hidden="true"></span>
            }
          </a>
        }
      </nav>

      <div class="nav__actions">
        <button class="icon-btn" (click)="theme.toggle($event)" [attr.aria-label]="theme.theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'">
          <app-icon [name]="theme.theme() === 'dark' ? 'sun' : 'moon'" [size]="18" />
        </button>
        <a class="btn btn--primary btn--sm hide-sm" href="#contact" magnetic="0.25">Let's talk</a>
        <button class="icon-btn show-sm" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-label="Menu">
          <app-icon [name]="open() ? 'close' : 'menu'" [size]="18" />
        </button>
      </div>
    </header>

    @if (open()) {
      <div class="sheet" animate.enter="sheet-in" animate.leave="sheet-out" (click)="open.set(false)">
        @for (l of links; track l.id; let i = $index) {
          <a [href]="'#' + l.id" [style.--i]="i">{{ l.label }}</a>
        }
      </div>
    }
  `,
})
export class Nav {
  readonly active = input('');
  readonly hidden = input(false);
  readonly scrolled = input(false);
  protected readonly links = NAV_LINKS;
  protected readonly open = signal(false);
  protected readonly theme = inject(ThemeService);
}
