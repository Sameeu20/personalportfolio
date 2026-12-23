// Neon theme view of the shared content (src/app/core/content.ts).
import {
  ABOUT as PARAGRAPHS,
  EXPERIENCE,
  PILLARS,
  PROFILE as BASE,
  PROJECTS as ALL_PROJECTS,
  SECURITY_SKILLS,
  SKILLS as GROUPS,
  STATS,
} from '../../../core/content';

export { EXPERIENCE };
export type { Job } from '../../../core/content';

export interface Project {
  title: string;
  blurb: string;
  image: string;
  tags: string[];
  github?: string;
  live?: string;
  accent: string;
}

export const PROFILE = { ...BASE, title: BASE.role };

export const ABOUT = {
  paragraphs: PARAGRAPHS,
  stats: STATS,
  pillars: PILLARS.map((p) => (p.title === 'Performance Optimization' ? { ...p, title: 'Performance' } : p)),
};

export const SKILLS = [...GROUPS, SECURITY_SKILLS].map((g) => ({
  group: g.name === 'Database' ? 'Data' : g.name,
  items: g.items,
}));

export const PROJECTS: Project[] = ALL_PROJECTS.map((p) => ({
  title: p.title,
  blurb: p.blurb,
  image: p.image,
  tags: p.stack,
  github: p.github,
  live: p.live,
  accent: p.accent,
}));
