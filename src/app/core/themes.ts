import { Type } from '@angular/core';

export type SiteThemeId = 'neon' | 'sunset' | 'classic';

export interface SiteTheme {
  id: SiteThemeId;
  label: string;
  description: string;
  /** Colours shown in the switcher swatch. */
  swatch: [string, string];
  /** Google Fonts stylesheet for this theme only. Keep in sync with the boot script in src/index.html. */
  fonts: string;
  /**
   * Lazily imports the theme's root component. Each theme is its own JS chunk, and its global
   * stylesheet is its own CSS file (<id>.css, see angular.json), so visitors only download the
   * theme they are looking at.
   */
  load: () => Promise<Type<unknown>>;
}

export const DEFAULT_THEME: SiteThemeId = 'neon';

export const THEMES: Record<SiteThemeId, SiteTheme> = {
  neon: {
    id: 'neon',
    label: 'Neon',
    description: 'Dark, motion-rich and interactive',
    swatch: ['#7c6cff', '#22d3ee'],
    fonts:
      'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap',
    load: () => import('../themes/neon/neon-theme').then((m) => m.NeonTheme),
  },
  sunset: {
    id: 'sunset',
    label: 'Sunset',
    description: 'Painted, a day passing as you scroll',
    swatch: ['#8e86c0', '#fbb927'],
    fonts:
      'https://fonts.googleapis.com/css2?family=Martian+Mono:wght@100..800&family=Mona+Sans:wdth,wght@75..125,200..900&display=swap',
    load: () => import('../themes/sunset/sunset-theme').then((m) => m.SunsetTheme),
  },
  classic: {
    id: 'classic',
    label: 'Classic',
    description: 'Clean, light and minimal',
    swatch: ['#6366f1', '#f8fafc'],
    fonts:
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap',
    load: () => import('../themes/classic/classic-theme').then((m) => m.ClassicTheme),
  },
};

export const THEME_LIST = Object.values(THEMES);

export const isThemeId = (v: unknown): v is SiteThemeId => typeof v === 'string' && v in THEMES;
