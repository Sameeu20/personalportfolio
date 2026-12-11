import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { MagneticDirective, TiltDirective } from '../shared/pointer.directives';

@Component({
  selector: 'app-hero',
  imports: [Icon, MagneticDirective, TiltDirective],
  template: `
    <section id="top" class="hero">
      <div class="hero__bg" aria-hidden="true">
        <div class="blob blob--a"></div>
        <div class="blob blob--b"></div>
        <div class="blob blob--c"></div>
        <div class="grid-lines"></div>
      </div>

      <div class="container hero__inner">
        <div class="hero__copy">
          @if (p.available) {
            <span class="badge intro" style="--d: 0">
              <span class="pulse-dot" aria-hidden="true"></span>
              Open to new opportunities
            </span>
          }

          <h1 class="hero__title" [attr.aria-label]="p.name">
            <span class="line" aria-hidden="true">
              @for (ch of first; track $index) {
                <span class="char" [style.--i]="$index">{{ ch }}</span>
              }
            </span>
            <span class="line line--grad" aria-hidden="true" [style.--n]="last.length">
              @for (ch of last; track $index) {
                <span class="char" [style.--i]="$index + first.length" [style.--j]="$index">{{ ch }}</span>
              }
            </span>
          </h1>

          <p class="hero__role intro" style="--d: 7">
            <span class="muted">I'm a</span>
            <span class="role-slot">
              @for (r of [roles[roleIndex()]]; track r) {
                <span class="role" animate.enter="role-in" animate.leave="role-out">{{ r }}</span>
              }
            </span>
          </p>

          <p class="hero__lead intro" style="--d: 8">{{ p.tagline }}</p>

          <div class="hero__cta intro" style="--d: 9">
            <a class="btn btn--primary" href="#projects" magnetic>
              View my work <app-icon name="arrow" [size]="18" />
            </a>
            <a class="btn btn--ghost" [href]="p.resume" target="_blank" rel="noopener" magnetic>
              <app-icon name="download" [size]="18" /> Resume
            </a>
          </div>

          <div class="hero__social intro" style="--d: 10">
            <a [href]="p.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn" class="icon-btn"><app-icon name="linkedin" /></a>
            <a [href]="p.github" target="_blank" rel="noopener" aria-label="GitHub" class="icon-btn"><app-icon name="github" /></a>
            <span class="hero__loc"><app-icon name="pin" [size]="16" /> {{ p.location }}</span>
          </div>
        </div>

        <div class="hero__visual intro" style="--d: 4">
          <div class="portrait" tilt="10">
            <div class="portrait__ring" aria-hidden="true"></div>
            <img [src]="p.photo" [alt]="'Portrait of ' + p.name" width="420" height="520" fetchpriority="high" />
            <div class="portrait__shine" aria-hidden="true"></div>
          </div>
          <div class="float-card float-card--a"><span class="mono">&lt;/&gt;</span> Angular · React</div>
          <div class="float-card float-card--b"><span class="mono">{{ '{' }}{{ '}' }}</span> Spring Boot · gRPC</div>
        </div>
      </div>

      <a href="#about" class="scroll-cue" aria-label="Scroll to About">
        <span></span>
      </a>
    </section>
  `,
})
export class Hero {
  protected readonly p = PROFILE;
  protected readonly first = PROFILE.firstName.split('');
  protected readonly last = PROFILE.lastName.split('');
  protected readonly roles = PROFILE.roles;
  protected readonly roleIndex = signal(0);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const id = setInterval(() => this.roleIndex.update((i) => (i + 1) % this.roles.length), 2600);
      destroyRef.onDestroy(() => clearInterval(id));
    });
  }
}
