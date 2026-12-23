# abdulsameeu.com

One Angular app, three portfolio designs. A floating toggle (bottom right) switches the whole site between them.

| Theme | Look |
| --- | --- |
| **Neon** (default) | Neon-sign red, big type, work first |
| **Sunset** | Painted, a day passing as you scroll |
| **Classic** | Clean, light and minimal (Tailwind) |

Link to a theme directly with `?theme=neon`, `?theme=sunset` or `?theme=classic`. A visitor's choice is remembered.

## Editing content

All text, links, skills, projects and experience live in **`src/app/core/content.ts`**. Every theme reads from it. Neon rewrites the project blurbs and crops in `src/app/themes/neon/data/portfolio.data.ts`.

## How it stays fast

- Each theme is a lazily loaded chunk (`src/app/themes/<id>`), and its global stylesheet is a separate, non-injected bundle (`<id>.css`, see `angular.json`). Visitors download only the theme they see.
- A small script in `src/index.html` picks the theme before first paint, so there is no flash of the wrong design, and loads only that theme's fonts.
- Hovering a theme in the toggle prefetches it, so switching is instant. Switching keeps your place on the page.

To change the default theme, update `DEFAULT_THEME` in `src/app/core/themes.ts` and the fallback in the `index.html` script.

## Develop

```bash
npm install
npm start        # http://localhost:4200
npm run build    # dist/personalportfolio/browser
```
