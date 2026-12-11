import { NgComponentOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { SiteThemeService } from './core/site-theme.service';
import { ThemeSwitcher } from './core/theme-switcher';

/** Shell: renders the active theme (lazy loaded) and the theme toggle. Nothing else lives here. */
@Component({
  selector: 'app-root',
  imports: [NgComponentOutlet, ThemeSwitcher],
  template: `
    @if (site.component(); as theme) {
      <ng-container *ngComponentOutlet="theme" />
    }
    <app-theme-switcher />
  `,
})
export class App {
  protected readonly site = inject(SiteThemeService);

  constructor() {
    void this.site.init();
  }
}
