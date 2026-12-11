// Single source of truth for the portfolio's content.
// Every theme reads from here, so edit this file once and all themes update.

export interface Project {
  title: string;
  kind: string;
  blurb: string;
  image: string;
  stack: string[];
  github?: string;
  live?: string;
  /** Accent used by the Neon theme. */
  accent: string;
  /** Sky / mid / ground colours used by the Sunset theme's painted card art. */
  palette: [string, string, string];
}

export interface Job {
  role: string;
  company: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export const PROFILE = {
  name: 'Abdul Sameeu',
  firstName: 'Abdul',
  lastName: 'Sameeu',
  initials: 'AS',
  role: 'Full Stack Software Engineer',
  roles: ['Full Stack Engineer', 'Spring Boot Developer', 'Angular Developer', 'Distributed Systems Builder'],
  location: 'Kochi, Kerala, India',
  intro:
    'A passionate tech enthusiast specialized in building modern web applications, distributed systems, and scalable backend services.',
  tagline:
    'I build modern web applications, distributed systems and scalable backend services, from Angular front ends to Spring Boot microservices.',
  email: 'abdulsameeu9@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abdulsameeu/',
  github: 'https://github.com/Sameeu20',
  resume: 'https://drive.google.com/file/d/1P3xDdqJAfDbaeCFQGsYxZlUHsQYxAadD/view?usp=sharing',
  photo: 'assets/profile.jpg',
  available: true,
};

export const ABOUT = [
  'I am a Full Stack Software Engineer with a strong foundation in Computer Science. My expertise lies in designing and building scalable web applications and distributed systems using modern technologies like Angular, React, and Spring Boot.',
  'I am a fast learner and a dedicated problem solver, always eager to explore new tools and methodologies to deliver robust and efficient software solutions.',
];

export const PILLARS = [
  { icon: 'code', title: 'Clean Code', text: 'Writing maintainable, scalable, and self-documenting code.' },
  { icon: 'nodes', title: 'Distributed Systems', text: 'Building resilient microservices and scalable architectures.' },
  {
    icon: 'bolt',
    title: 'Performance Optimization',
    text: 'Optimizing APIs, caching strategies, and frontend performance for responsive, high-throughput applications.',
  },
  {
    icon: 'shield',
    title: 'Secure Engineering',
    text: 'Building secure applications with OAuth2, JWT, OIDC, mTLS, and enterprise security best practices.',
  },
];

export const STATS = [
  { value: 3, suffix: '+', label: 'Years building software' },
  { value: 3, suffix: '', label: 'Featured projects' },
  { value: 15, suffix: '+', label: 'Technologies in daily use' },
];

export const SKILLS: SkillGroup[] = [
  { name: 'Frontend', items: ['Angular', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { name: 'Backend', items: ['Java', 'Spring Boot', 'REST', 'gRPC', 'Microservices'] },
  { name: 'Database', items: ['MongoDB', 'MySQL', 'Redis'] },
  { name: 'Cloud & DevOps', items: ['Docker', 'Jenkins', 'Google Cloud'] },
];

/** Neon shows one extra group. */
export const SECURITY_SKILLS: SkillGroup = { name: 'Security', items: ['OAuth2', 'JWT', 'OIDC', 'mTLS', 'Okta'] };

export const EXPERIENCE: Job[] = [
  {
    role: 'Software Developer',
    company: 'UST',
    period: 'Current',
    summary: 'Engineering on the Equifax Commercial Platform (ECP).',
    points: [
      'Build and maintain backend services with Java 21 and Spring Boot 3.',
      'Service-to-service communication over gRPC, with Redis caching.',
      'Okta-based identity, deployed on Google Cloud with Docker and Jenkins pipelines.',
    ],
    stack: ['Java 21', 'Spring Boot 3', 'gRPC', 'Redis', 'Okta', 'GCP', 'Docker', 'Jenkins'],
  },
  {
    role: 'Senior Software Developer & Co-founder',
    company: 'TZET IT Solutions',
    period: 'Previously',
    summary: 'Co-founded the company and led full stack delivery for client products.',
    points: [
      'Built WellNex, a fitness e-commerce platform with an OpenAI-powered chatbot.',
      'Shipped client web apps end to end, from design to deployment.',
    ],
    stack: ['Next.js', 'Node', 'Express', 'MongoDB', 'OpenAI API'],
  },
  {
    role: 'B.Tech, Computer Science & Engineering',
    company: 'KMEA Engineering College',
    period: '2024',
    summary: 'Graduated June 2024.',
    points: [],
    stack: [],
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Travel Booking Website',
    kind: 'Web app',
    blurb: 'A travel booking and destination showcase site with a responsive, component-driven UI.',
    image: 'assets/project-screenshots/travel-portfolio.jpg',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/Sameeu20/explore-journey-showcase',
    live: 'https://explore-journey-showcase.vercel.app/',
    accent: '#22d3ee',
    palette: ['#8e86c0', '#f2d39b', '#1e5141'],
  },
  {
    title: 'Curtain & Upholstery Portfolio',
    kind: 'Business site',
    blurb: 'A business portfolio for a curtain and upholstery studio, with Redux-managed state.',
    image: 'assets/project-screenshots/curtain-uppholstery.jpg',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Redux'],
    live: 'https://babylon-git-master-sameeu20s-projects.vercel.app/',
    accent: '#f59e0b',
    palette: ['#f3e7cf', '#d9998b', '#b4532a'],
  },
  {
    title: 'WellNex Fitness E-Commerce',
    kind: 'E-commerce',
    blurb: 'A fitness e-commerce platform with product catalog, cart and an OpenAI chatbot assistant.',
    image: 'assets/project-screenshots/wellnex.jpg',
    stack: ['Next.js', 'Node', 'Express', 'MongoDB'],
    accent: '#a3e635',
    palette: ['#a6b96c', '#fbb927', '#113d2e'],
  },
];
