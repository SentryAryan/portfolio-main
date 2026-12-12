/**
 * Single source of truth for portfolio content.
 * Edit this file to customise the whole site — components read from here.
 */

export const profile = {
  name: 'Aryan',
  role: 'Software Developer',
  location: 'India',
  email: 'hello@example.com',
  availability: 'Open to new opportunities',
  tagline: 'I build fast, accessible web apps with React and TypeScript.',
  bio: [
    'Replace this paragraph with a short introduction: what you build, what you care about, and the kind of work you want next.',
    'Add a second paragraph for background — tools you reach for, how you work, or something you have shipped that you are proud of.',
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/SentryAryan', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
    { label: 'Twitter / X', href: 'https://x.com/', icon: 'twitter' },
    { label: 'Email', href: 'mailto:hello@example.com', icon: 'mail' },
  ] as const,
} as const

export type SocialIcon = (typeof profile.socials)[number]['icon']

export const skills: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router'] },
  { group: 'Backend & Data', items: ['Node.js', 'REST APIs', 'PostgreSQL', 'Prisma'] },
  { group: 'Tooling', items: ['Git & GitHub', 'Vitest', 'ESLint / Oxlint', 'Prettier', 'Docker'] },
]

export interface Project {
  slug: string
  title: string
  summary: string
  description: string[]
  tags: string[]
  year: string
  liveUrl?: string
  repoUrl?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'example-project-one',
    title: 'Example Project One',
    summary: 'A short one-line summary of what this project does and why it matters.',
    description: [
      'Describe the problem this project solved, the role you played, and the key technical decisions.',
      'Note the outcome: what shipped, who uses it, and what you would improve next.',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    year: '2026',
    repoUrl: 'https://github.com/SentryAryan/portfolio-main',
    featured: true,
  },
  {
    slug: 'example-project-two',
    title: 'Example Project Two',
    summary: 'Another placeholder — replace with a real project, screenshot, and links.',
    description: [
      'Describe this project in two or three sentences. Focus on the result, not just the tech stack.',
    ],
    tags: ['Node.js', 'PostgreSQL'],
    year: '2025',
  },
  {
    slug: 'example-project-three',
    title: 'Example Project Three',
    summary: 'Keep 3–6 projects here. Quality over quantity — link each to a detail page.',
    description: ['Add your longer write-up here. Each project gets its own page at /projects/<slug>.'],
    tags: ['Vite', 'REST API'],
    year: '2025',
  },
]

export const experience: { role: string; org: string; period: string; points: string[] }[] = [
  {
    role: 'Software Developer',
    org: 'Your Company / Organisation',
    period: '2025 — Present',
    points: [
      'What you built or owned, measured where you can (users, speed, reliability).',
      'A second bullet: a tool, migration, or improvement you are proud of.',
    ],
  },
  {
    role: 'Earlier Role or Project',
    org: 'Organisation',
    period: '2023 — 2025',
    points: ['One or two bullets on responsibilities and outcomes.'],
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const
