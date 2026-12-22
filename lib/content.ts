/** Facts that are the same in every language. Words live in `lib/locales`. */

export const site = {
  name: 'Cristian Turmacu',
  url: 'https://www.cristianturmacu.com',
  email: 'contact@crt-digital.com',
  source: 'https://github.com/Cristian1t/cristianturmacu-homepage'
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Cristian1t' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/cristianturmacu' },
  { label: 'Instagram', href: 'https://www.instagram.com/cristianturmacu' },
  { label: 'X', href: 'https://twitter.com/CristianTurmacu' }
]

/** Every project screenshot is taken at this size. */
export const screenshot = { width: 1600, height: 1012 }

export const projects = [
  {
    slug: 'pip',
    name: 'PIP',
    link: { label: 'portal-pip.ro', href: 'https://portal-pip.ro' },
    stack: ['Python', 'PostgreSQL', 'Next.js', 'Cloudflare Workers', 'Docker'],
    images: [
      '/images/projects/pip.webp',
      '/images/projects/pip-how-it-works.webp'
    ]
  },
  {
    slug: 'banicasa',
    name: 'BaniCasa',
    link: { label: 'banicasa.ro', href: 'https://banicasa.ro' },
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Docker'],
    images: [
      '/images/projects/banicasa.webp',
      '/images/projects/banicasa-budget.webp',
      '/images/projects/banicasa-concrete.webp'
    ]
  },
  {
    slug: 'mosta-saloon',
    name: 'Mosta Saloon',
    link: { label: 'mosta-saloon.it', href: 'https://www.mosta-saloon.it' },
    stack: ['Astro', 'TypeScript', 'Tailwind CSS'],
    images: [
      '/images/projects/mosta-saloon.webp',
      '/images/projects/mosta-saloon-styles.webp'
    ]
  }
] as const

export type Project = (typeof projects)[number]
export type ProjectSlug = Project['slug']

export const timelineYears = [
  '1992',
  '2007',
  '2012',
  '2013',
  '2020',
  '2021',
  '2022',
  '2023',
  '2026'
] as const

export const skills = {
  frontEnd: 'TypeScript, React, Next.js, Angular, Vue, Astro',
  backEnd: 'Node.js, NestJS, Express, Python',
  data: 'PostgreSQL, MongoDB, MySQL, SQL Server',
  mobile: 'Flutter',
  styling: 'Tailwind CSS, Sass, Figma',
  hosting: 'Docker, Cloudflare, Hetzner, Vercel, GitHub Actions'
}
