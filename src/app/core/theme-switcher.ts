import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteThemeService } from './site-theme.service';
import { SiteThemeId, THEME_LIST } from './themes';

/** Floating toggle that swaps the whole site between the portfolio designs. */
@Component({
  selector: 'app-theme-switcher',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="switcher" role="radiogroup" aria-label="Portfolio theme">
      <span class="title" aria-hidden="true">Theme</span>
      @for (t of themes; track t.id) {
        <button
          type="button"
          role="radio"
          [attr.aria-checked]="site.active() === t.id"
          [class.on]="site.active() === t.id"
          [class.loading]="site.pending() === t.id"
          [attr.title]="t.label + ' — ' + t.description"
          (pointerenter)="site.prefetch(t.id)"
          (focus)="site.prefetch(t.id)"
          (click)="pick(t.id, $event)"
          (keydown)="onKey($event)"
          [attr.tabindex]="site.active() === t.id ? 0 : -1"
        >
          <span class="dot" [style.--a]="t.swatch[0]" [style.--b]="t.swatch[1]" aria-hidden="true"></span>
          <span class="label">{{ t.label }}</span>
        </button>
      }
    </div>
  `,
  styles: `
    :host {
      position: fixed;
      right: max(16px, env(safe-area-inset-right));
      bottom: max(16px, env(safe-area-inset-bottom));
      z-index: 2147483000;
      font: 500 13px/1 system-ui, -apple-system, 'Segoe UI', sans-serif;
      letter-spacing: 0;
      text-transform: none;
    }
    .switcher {
      display: flex;
      align-items: center;
      gap: 2px;
      padding: 4px;
      border-radius: 999px;
      background: rgba(18, 18, 28, 0.78);
      color: #f4f4f8;
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 12px 32px -12px rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(14px) saturate(1.4);
      -webkit-backdrop-filter: blur(14px) saturate(1.4);
    }
    .title {
      padding: 0 8px 0 10px;
      font-size: 10px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      opacity: 0.6;
    }
    button {
      all: unset;
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      height: 32px;
      padding: 0 12px 0 9px;
      border-radius: 999px;
      cursor: pointer;
      color: inherit;
      opacity: 0.75;
      transition: background-color 0.2s, opacity 0.2s;
    }
    button:hover { opacity: 1; background: rgba(255, 255, 255, 0.08); }
    button.on { opacity: 1; background: rgba(255, 255, 255, 0.16); }
    button:focus-visible { outline: 2px solid #8b7dff; outline-offset: 2px; }
    .dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--a) 0 50%, var(--b) 50% 100%);
      box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.35);
      flex: none;
    }
    .loading .dot { animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (max-width: 640px) {
      .title, .label { display: none; }
      button { padding: 0 9px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .loading .dot { animation: none; opacity: 0.5; }
    }
  `,
})
export class ThemeSwitcher {
  protected readonly site = inject(SiteThemeService);
  protected readonly themes = THEME_LIST;

  pick(id: SiteThemeId, e: MouseEvent): void {
    // Keyboard "clicks" report 0,0: grow the transition from the button instead.
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const origin = e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    void this.site.set(id, origin);
  }

  onKey(e: KeyboardEvent): void {
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const i = this.themes.findIndex((t) => t.id === this.site.active());
    const next = this.themes[(i + dir + this.themes.length) % this.themes.length];
    const buttons = (e.currentTarget as HTMLElement).parentElement?.querySelectorAll('button');
    (buttons?.[(i + dir + this.themes.length) % this.themes.length] as HTMLElement | undefined)?.focus();
    void this.site.set(next.id);
  }
}
