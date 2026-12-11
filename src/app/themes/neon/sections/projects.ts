import { Component, HostListener, signal } from '@angular/core';
import { PROJECTS, PROFILE, Project } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';
import { TiltDirective } from '../shared/pointer.directives';

@Component({
  selector: 'app-projects',
  imports: [Icon, RevealDirective, TiltDirective],
  template: `
    <section id="projects" class="section section--alt">
      <div class="container">
        <header class="section-head section-head--row" reveal>
          <div>
            <p class="eyebrow">04 — Selected work</p>
            <h2>Things I've <span class="gradient-text">built.</span></h2>
          </div>
          <a class="link-arrow" [href]="github" target="_blank" rel="noopener">All repositories <app-icon name="arrow" [size]="16" /></a>
        </header>

        <div class="projects">
          @for (p of projects; track p.title; let i = $index) {
            <article class="project card--spot" tilt="5" reveal="{{ i * 120 }}" [style.--accent]="p.accent"
              tabindex="0" role="button" [attr.aria-label]="'Open details for ' + p.title"
              (click)="open(p)" (keydown.enter)="open(p)">
              <div class="project__media">
                <img [src]="p.image" [alt]="p.title + ' screenshot'" loading="lazy" (error)="$any($event.target).style.opacity = 0" />
                <span class="project__index mono">0{{ i + 1 }}</span>
              </div>
              <div class="project__body">
                <h3>{{ p.title }} <app-icon name="arrow" [size]="18" /></h3>
                <p>{{ p.blurb }}</p>
                <div class="tags">
                  @for (t of p.tags; track t) {
                    <span class="tag">{{ t }}</span>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>

      @if (selected(); as p) {
        <div class="modal-backdrop" animate.enter="fade-in" animate.leave="fade-out" (click)="close()"></div>
        <div class="modal" role="dialog" aria-modal="true" [attr.aria-label]="p.title" animate.enter="modal-in" animate.leave="modal-out" [style.--accent]="p.accent">
          <button class="icon-btn modal__close" (click)="close()" aria-label="Close"><app-icon name="close" /></button>
          <img [src]="p.image" [alt]="p.title + ' screenshot'" />
          <div class="modal__body">
            <h3>{{ p.title }}</h3>
            <p>{{ p.blurb }}</p>
            <div class="tags">
              @for (t of p.tags; track t) {
                <span class="tag">{{ t }}</span>
              }
            </div>
            <div class="modal__actions">
              @if (p.live) {
                <a class="btn btn--primary" [href]="p.live" target="_blank" rel="noopener">Live demo <app-icon name="arrow" [size]="16" /></a>
              }
              @if (p.github) {
                <a class="btn btn--ghost" [href]="p.github" target="_blank" rel="noopener"><app-icon name="github" [size]="16" /> Source</a>
              }
              @if (!p.live && !p.github) {
                <span class="muted small">Links coming soon.</span>
              }
            </div>
          </div>
        </div>
      }
    </section>
  `,
})
export class Projects {
  protected readonly projects = PROJECTS;
  protected readonly github = PROFILE.github;
  protected readonly selected = signal<Project | null>(null);

  open(p: Project) {
    this.selected.set(p);
    document.body.style.overflow = 'hidden';
  }

  @HostListener('document:keydown.escape')
  close() {
    this.selected.set(null);
    document.body.style.overflow = '';
  }
}
