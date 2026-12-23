import { ApplicationRef, Injectable, Type, inject, signal } from '@angular/core';
import { DEFAULT_THEME, SiteTheme, SiteThemeId, THEMES, isThemeId } from './themes';

const STORAGE_KEY = 'site-theme';

/**
 * Switches between whole-site themes. Each theme is a lazily loaded root component plus its own
 * global stylesheet. Only the active theme's stylesheet is attached, so themes never clash.
 */
@Injectable({ providedIn: 'root' })
export class SiteThemeService {
  private readonly appRef = inject(ApplicationRef);
  private readonly root = document.documentElement;
  private switched = false;
  private busy = false;

  /** Resolved by the boot script in index.html (URL ?theme=, saved choice, or default). */
  readonly active = signal<SiteThemeId>(this.initial());
  readonly component = signal<Type<unknown> | null>(null);
  readonly pending = signal<SiteThemeId | null>(null);

  /** True until the visitor switches theme for the first time. */
  isFirstRender(): boolean {
    return !this.switched;
  }

  async init(): Promise<void> {
    const theme = THEMES[this.active()];
    this.ensureFonts(theme);
    const [cmp] = await Promise.all([theme.load(), this.ensureCss(theme.id)]);
    this.component.set(cmp);
    // The boot script painted the theme's background to avoid a flash; the theme's CSS owns it now.
    requestAnimationFrame(() => this.root.style.removeProperty('background'));
  }

  /** Warm the theme's JS chunk and stylesheet, e.g. when the visitor hovers its button. */
  prefetch(id: SiteThemeId): void {
    if (id === this.active()) return;
    void THEMES[id].load();
    if (!document.querySelector(`link[data-prefetch="${id}"]`)) {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.as = 'style';
      link.href = `${id}.css`;
      link.dataset['prefetch'] = id;
      document.head.appendChild(link);
    }
  }

  async set(id: SiteThemeId, origin?: { x: number; y: number }): Promise<void> {
    if (id === this.active() || this.busy) return;
    this.busy = true;
    this.pending.set(id);
    const theme = THEMES[id];

    try {
      this.ensureFonts(theme);
      const [cmp] = await Promise.all([theme.load(), this.ensureCss(id)]);
      const anchor = this.currentSection();

      const apply = () => {
        this.switched = true;
        this.active.set(id);
        this.component.set(cmp);
        this.root.dataset['siteTheme'] = id;
        this.appRef.tick(); // render the new theme synchronously, inside the view transition
        this.removeCssExcept(id);
        this.restoreScroll(anchor);
        this.persist(id);
      };

      const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
      if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        apply();
        return;
      }
      const x = origin?.x ?? innerWidth / 2;
      const y = origin?.y ?? innerHeight / 2;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const t = doc.startViewTransition(apply);
      await t.ready;
      this.root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
      );
    } finally {
      this.busy = false;
      this.pending.set(null);
    }
  }

  private initial(): SiteThemeId {
    const fromBoot = this.root.dataset['siteTheme'];
    return isThemeId(fromBoot) ? fromBoot : DEFAULT_THEME;
  }

  private persist(id: SiteThemeId): void {
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* storage unavailable */
    }
    const url = new URL(location.href);
    if (url.searchParams.has('theme')) {
      url.searchParams.set('theme', id);
      history.replaceState(history.state, '', url);
    }
  }

  private ensureFonts(theme: SiteTheme): void {
    if (document.querySelector(`link[href="${theme.fonts}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = theme.fonts;
    document.head.appendChild(link);
  }

  private ensureCss(id: SiteThemeId): Promise<void> {
    let link = document.querySelector<HTMLLinkElement>(`link[data-site-css="${id}"]`);
    if (link && (link.dataset['loaded'] || link.sheet)) return Promise.resolve();
    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `${id}.css`;
      link.dataset['siteCss'] = id;
      document.head.appendChild(link);
    }
    const el = link;
    return new Promise((resolve) => {
      const done = () => {
        el.dataset['loaded'] = '1';
        resolve();
      };
      el.addEventListener('load', done, { once: true });
      el.addEventListener('error', () => resolve(), { once: true });
    });
  }

  private removeCssExcept(id: SiteThemeId): void {
    document.querySelectorAll<HTMLLinkElement>('link[data-site-css]').forEach((l) => {
      if (l.dataset['siteCss'] !== id) l.remove();
    });
  }

  /** The section the visitor is reading, so a theme switch keeps their place. */
  private currentSection(): string | null {
    if (scrollY < innerHeight * 0.5) return null;
    let current: string | null = null;
    document.querySelectorAll<HTMLElement>('main section[id]').forEach((s) => {
      if (s.getBoundingClientRect().top <= innerHeight * 0.4) current = s.id;
    });
    return current;
  }

  private restoreScroll(anchor: string | null): void {
    const target = anchor ? document.getElementById(anchor) : null;
    if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    else scrollTo({ top: 0, behavior: 'instant' });
  }
}
