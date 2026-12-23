// Neon theme view of the shared content (src/app/core/content.ts).
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS as ALL_PROJECTS,
  SECURITY_SKILLS,
  SKILLS as GROUPS,
} from '../../../core/content';

export { EXPERIENCE, PROFILE };

export interface Project {
  title: string;
  blurb: string;
  image: string;
  stack: string[];
  live?: string;
}

/** Neon names the real client and describes the site in one line. Keyed by the shared project title, lead project first. */
const NEON_PROJECTS: Record<string, Partial<Project>> = {
  'Curtain & Upholstery Portfolio': {
    title: 'Babylon Curtain Trading',
    blurb: 'The website of a curtain, sofa and carpet supplier in the UAE.',
    image: 'assets/project-screenshots/babylon-wide.webp',
    stack: ['React', 'Vite', 'Tailwind CSS'],
  },
  'WellNex Fitness E-Commerce': {
    title: 'WellNex',
    blurb:
      'An online shop for gym equipment, with a product catalogue, a cart and an OpenAI chatbot. Built at TZET, the company I co-founded.',
    image: 'assets/project-screenshots/wellnex-wide.webp',
    stack: ['Next.js', 'Node', 'Express', 'MongoDB', 'OpenAI API'],
  },
  'Travel Booking Website': {
    title: 'Fazè Holidayz',
    blurb:
      'Holiday packages for Kerala, Lakshadweep, the Andamans and beyond, each with its own page.',
    image: 'assets/project-screenshots/faze-wide.webp',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
  },
};

const order = Object.keys(NEON_PROJECTS);
const rank = (title: string) => (order.includes(title) ? order.indexOf(title) : order.length);

export const PROJECTS: Project[] = [...ALL_PROJECTS]
  .sort((a, b) => rank(a.title) - rank(b.title))
  .map((p) => ({
    title: p.title,
    blurb: p.blurb,
    image: p.image,
    stack: p.stack,
    ...NEON_PROJECTS[p.title],
    live: p.live,
  }));

export const SKILLS = [...GROUPS, SECURITY_SKILLS];
