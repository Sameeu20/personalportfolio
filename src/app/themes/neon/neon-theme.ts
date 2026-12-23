import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { Loader } from './sections/loader';
import { Nav, NAV_LINKS } from './sections/nav';
import { Hero } from './sections/hero';
import { About } from './sections/about';
import { Experience } from './sections/experience';
import { Skills } from './sections/skills';
import { Projects } from './sections/projects';
import { Contact } from './sections/contact';
import { ThemeService } from './shared/theme.service';
import { SiteThemeService } from '../../core/site-theme.service';

@Component({
  selector: 'app-neon-theme',
  imports: [Loader, Nav, Hero, About, Experience, Skills, Projects, Contact],
  template: `
    @if (loading()) {
      <app-loader (done)="loading.set(false)" />
    }

    <div class="progress" aria-hidden="true"><i [style.transform]="'scaleX(' + progress() + ')'"></i></div>
    <div class="cursor-glow" aria-hidden="true"></div>
    <div class="noise" aria-hidden="true"></div>

    <a class="skip-link" href="#about">Skip to content</a>
    <app-nav [active]="active()" [hidden]="navHidden()" [scrolled]="scrolled()" />

    <main [class.is-ready]="!loading()">
      <app-hero />
      <app-about />
      <app-experience />
      <app-skills />
      <app-projects />
      <app-contact />
    </main>
  `,
})
export class NeonTheme {
  /** The intro loader only plays when Neon is the first theme a visitor sees, not on every switch. */
  protected readonly loading = signal(inject(SiteThemeService).isFirstRender());
  protected readonly active = signal('');
  protected readonly navHidden = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly progress = signal(0);

  constructor() {
    inject(ThemeService); // applies saved theme before first paint of content
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Scroll: progress bar, hide-on-scroll-down nav, solid nav background.
      let lastY = scrollY;
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = scrollY;
          const max = document.documentElement.scrollHeight - innerHeight;
          this.progress.set(max > 0 ? y / max : 0);
          this.scrolled.set(y > 24);
          if (y < 300) this.active.set("");
          this.navHidden.set(y > lastY && y > 400);
          lastY = y;
          ticking = false;
        });
      };
      addEventListener('scroll', onScroll, { passive: true });

      // Active section highlighting.
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) this.active.set(e.target.id);
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      for (const l of NAV_LINKS) {
        const el = document.getElementById(l.id);
        if (el) io.observe(el);
      }

      // Cursor glow (desktop only).
      const glow = document.querySelector<HTMLElement>('.cursor-glow');
      const onMove = (e: PointerEvent) => {
        glow?.style.setProperty('transform', `translate(${e.clientX}px, ${e.clientY}px)`);
      };
      if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', onMove, { passive: true });

      destroyRef.onDestroy(() => {
        removeEventListener('scroll', onScroll);
        removeEventListener('pointermove', onMove);
        io.disconnect();
      });
    });
  }
}
