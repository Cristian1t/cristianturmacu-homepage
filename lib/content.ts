export const site = {
  name: 'Cristian Turmacu',
  url: 'https://www.cristianturmacu.com',
  title: 'Cristian Turmacu, full-stack developer',
  description:
    'Full-stack developer in Sibiu, Romania. Founder of CRT Digital, building PIP, BaniCasa and websites and apps for clients across Europe.',
  email: 'contact@crt-digital.com',
  source: 'https://github.com/Cristian1t/cristianturmacu-homepage'
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Cristian1t' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/cristianturmacu' },
  { label: 'Instagram', href: 'https://www.instagram.com/cristianturmacu' },
  { label: 'X', href: 'https://twitter.com/CristianTurmacu' }
]

export type Project = {
  slug: string
  name: string
  kind: string
  year: string
  description: string
  stack: string[]
  image: { src: string; width: number; height: number; alt: string }
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    slug: 'pip',
    name: 'PIP',
    kind: 'Own product',
    year: '2026',
    description:
      'Public information in Romania is scattered across thousands of websites. PIP reads the Official Gazette, city halls, tenders and funding sources, then emails each company only what matters to it, with a summary and a link to the original document. It is in early access.',
    stack: ['Python', 'PostgreSQL', 'Next.js', 'Cloudflare Workers', 'Docker'],
    image: {
      src: '/images/projects/pip.webp',
      width: 800,
      height: 506,
      alt: 'PIP landing page, with a sample alert about a zoning plan in Sibiu'
    },
    links: [
      { label: 'portal-pip.ro', href: 'https://portal-pip.ro' },
      { label: 'Case study', href: 'https://www.crt-digital.com/en/work/pip' }
    ]
  },
  {
    slug: 'banicasa',
    name: 'BaniCasa',
    kind: 'Own product',
    year: '2026',
    description:
      'What does it really cost to build a house in Romania? BaniCasa works it out stage by stage, and its 15+ material calculators include waste, real packaging and the prices from your own supplier.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Docker'],
    image: {
      src: '/images/projects/banicasa.webp',
      width: 800,
      height: 506,
      alt: 'BaniCasa home page, with a quick estimate for a 100 square metre house'
    },
    links: [
      { label: 'banicasa.ro', href: 'https://banicasa.ro' },
      {
        label: 'Case study',
        href: 'https://www.crt-digital.com/en/work/banicasa'
      }
    ]
  },
  {
    slug: 'mosta-saloon',
    name: 'Mosta Saloon',
    kind: 'Client website',
    year: '2022, relaunched 2026',
    description:
      'A website for a friend’s barbershop in Verona. Most of his customers arrive on a phone, so it loads fast and booking is one tap away on WhatsApp.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS'],
    image: {
      src: '/images/projects/mosta-saloon.webp',
      width: 799,
      height: 600,
      alt: 'Mosta Saloon home page, with a booking button over barber tools'
    },
    links: [
      { label: 'mosta-saloon.it', href: 'https://www.mosta-saloon.it' },
      {
        label: 'Case study',
        href: 'https://www.crt-digital.com/en/work/mosta-saloon'
      }
    ]
  }
]

export const timeline = [
  { year: '1992', text: 'Born in Drăgășani, Romania.' },
  {
    year: '2007',
    text: 'Moved to Italy and studied Economics and Informatics at the Marie Curie high school in Garda.'
  },
  {
    year: '2012',
    text: 'Started Computer Science at the University of Verona.'
  },
  {
    year: '2013',
    text: 'Worked as a waiter, a warehouseman and an industrial machine operator.'
  },
  {
    year: '2020',
    text: 'Took up programming and web development, working on personal and client projects.'
  },
  {
    year: '2021',
    text: 'Front-end developer at RainTonic in Padua, on web, mobile and desktop applications.'
  },
  {
    year: '2022',
    text: 'Full-stack developer at TrueBlue in Verona, then at GFT Technologies, on software for banks and insurers.'
  },
  {
    year: '2023',
    text: 'Founded CRT Digital Innovation in Sibiu, Romania.'
  },
  { year: '2026', text: 'Launched BaniCasa and opened early access to PIP.' }
]

export const skills = [
  {
    area: 'Front end',
    items: 'TypeScript, React, Next.js, Angular, Vue, Astro'
  },
  { area: 'Back end', items: 'Node.js, NestJS, Express, Python' },
  { area: 'Data', items: 'PostgreSQL, MongoDB, MySQL, SQL Server' },
  { area: 'Mobile', items: 'Flutter' },
  { area: 'Styling', items: 'Tailwind CSS, Sass, Figma' },
  {
    area: 'Hosting',
    items: 'Docker, Cloudflare, Hetzner, Vercel, GitHub Actions'
  }
]
