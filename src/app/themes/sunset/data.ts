// Sunset theme view of the shared content (src/app/core/content.ts).
import { ABOUT, PILLARS, PROFILE, PROJECTS as ALL_PROJECTS, SKILLS } from '../../core/content';

export { ABOUT, PROFILE, SKILLS };
export type { SkillGroup } from '../../core/content';

const no = (i: number) => String(i + 1).padStart(2, '0');

export const PRINCIPLES = PILLARS.map((p, i) => ({ no: no(i), title: p.title, body: p.text }));

export const PROJECTS = ALL_PROJECTS.map((p, i) => ({
  no: no(i),
  title: p.title,
  kind: p.kind,
  stack: p.stack,
  github: p.github ?? PROFILE.github,
  demo: p.live,
  palette: p.palette,
}));
