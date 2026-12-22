import type { Dictionary } from '../i18n'

export const en: Dictionary = {
  meta: {
    title: 'Cristian Turmacu, full-stack developer',
    description:
      'Full-stack developer in Sibiu, Romania. Founder of CRT Digital, building PIP, BaniCasa and websites and apps for clients.'
  },
  nav: {
    label: 'Main',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
    language: 'Language',
    theme: 'Switch between light and dark theme'
  },
  hero: {
    title: 'I build and launch products',
    before:
      'I’m Cristian Turmacu, a full-stack developer in Sibiu and founder of',
    after: '.'
  },
  projects: {
    title: 'Projects',
    more: 'More about',
    builtWith: 'Built with',
    problem: 'The problem',
    built: 'What I built',
    how: 'How it works',
    visit: 'Visit',
    all: 'All projects'
  },
  about: {
    title: 'How I got here',
    portrait: 'Portrait of Cristian Turmacu',
    offline:
      'Away from the keyboard I’m at the gym, reading, playing video games or watching a good series.',
    timeline: {
      '1992': 'Born in Drăgășani, Romania.',
      '2007':
        'Moved to Italy and studied Economics and Informatics at the Marie Curie high school in Garda.',
      '2012': 'Started Computer Science at the University of Verona.',
      '2013':
        'Worked as a waiter, a warehouseman and an industrial machine operator.',
      '2020':
        'Took up programming and web development, working on personal and client projects.',
      '2021':
        'Front-end developer at RainTonic in Padua, on web, mobile and desktop applications.',
      '2022':
        'Full-stack developer at TrueBlue in Verona, then at GFT Technologies, on software for banks and insurers.',
      '2023': 'Founded CRT Digital Innovation in Sibiu, Romania.',
      '2026': 'Launched BaniCasa and opened early access to PIP.'
    }
  },
  skills: {
    title: 'What I work with',
    areas: {
      frontEnd: 'Front end',
      backEnd: 'Back end',
      data: 'Data',
      mobile: 'Mobile',
      styling: 'Styling',
      hosting: 'Hosting'
    }
  },
  contact: {
    title: 'Get in touch',
    text: 'Write to me about a project, a job or anything on this page. I speak English, Italian and Romanian.',
    source: 'Source code'
  },
  project: {
    pip: {
      kind: 'Own product',
      year: '2026',
      summary:
        'Reads Romania’s public documents and emails companies only what matters to them.',
      description:
        'Public information in Romania is scattered across thousands of websites. PIP reads the Official Gazette, city halls, tenders and funding sources, then emails each company only what matters to it, with a summary and a link to the original document. It is in early access.',
      alts: [
        'PIP landing page, with a sample alert about a zoning plan in Sibiu',
        'PIP page explaining how it works, what you get and who it is for'
      ],
      problem: [
        'Public information exists, but it sits on thousands of websites, in hundreds of formats. Companies that depend on it check by hand, or find out too late.',
        'A new zoning plan or a good tender comes to light after competitors have already acted. Changes to funding guidelines appear without notice, often only inside a PDF.'
      ],
      built: [
        {
          title: 'Automatic collection',
          text: 'Documents are gathered from public sources and kept with their full history. New items and changes are detected, even inside PDFs.'
        },
        {
          title: 'Matching to each company',
          text: 'You choose the counties, institutions, keywords and document types to follow.'
        },
        {
          title: 'Email alerts',
          text: 'Each alert has a plain summary, the reason it matched and a link to the original document.'
        },
        {
          title: 'Search and history',
          text: 'You can search every collected document and compare versions to see what changed.'
        }
      ],
      how: [
        'The core that processes documents is written in Python on PostgreSQL, with SQL written by hand. The web app, in Next.js and TypeScript, is separate from the API, so new sources can be added without rewriting it.',
        'Everything runs in Docker on a Hetzner server, and the whole setup can be rebuilt from the repository. The landing page runs on Cloudflare Workers.'
      ]
    },
    banicasa: {
      kind: 'Own product',
      year: '2026',
      summary:
        'Works out what a house in Romania really costs, stage by stage.',
      description:
        'What does it really cost to build a house in Romania? BaniCasa works it out stage by stage, and its 15+ material calculators include waste, real packaging and the prices from your own supplier.',
      alts: [
        'BaniCasa home page, with a quick estimate for a 100 square metre house',
        'BaniCasa budget configurator, with the total split by building stage',
        'BaniCasa concrete calculator, with a drawing of the foundation and a cost estimate'
      ],
      problem: [
        'People who build a house find out the real cost along the way. Estimates circulate in groups and on forums, and the hidden costs turn up in permits and utility connections.',
        'A price per square metre says nothing about stages, finishes or the reserve you need. And because prices differ between suppliers, a calculator with fixed prices doesn’t help.'
      ],
      built: [
        {
          title: 'Budget by stage',
          text: 'An estimate for the shell, the plastered house and the turnkey one, by area and finishes, plus permits, utilities and a reserve.'
        },
        {
          title: 'Material calculators',
          text: 'Concrete, masonry, roofing, insulation, plaster, tiles, paint, flooring, fencing and more.'
        },
        {
          title: 'Your prices, real packaging',
          text: 'Waste is included and quantities are rounded to pallets, bags and boxes, at your supplier’s prices.'
        },
        {
          title: 'Made for the phone',
          text: 'It is designed to be used right on the building site.'
        }
      ],
      how: [
        'It is built with Next.js and TypeScript. Each calculator is a set of plain functions in its own file, which makes it easy to test. Prices and rules are kept as data, so they can be updated without touching the code.',
        'Every change goes live by itself: GitHub Actions builds a Docker image and the Hetzner server picks it up, behind Cloudflare.'
      ]
    },
    'mosta-saloon': {
      kind: 'Client website',
      year: '2022, relaunched 2026',
      summary:
        'A fast site for a barbershop in Verona, with booking on WhatsApp.',
      description:
        'A website for a friend’s barbershop in Verona. Most of his customers arrive on a phone, so it loads fast and booking is one tap away on WhatsApp.',
      alts: [
        'Mosta Saloon home page, with a booking button over barber tools',
        'Mosta Saloon styles section, with photos of haircuts'
      ],
      problem: [
        'Barbershop customers search on their phones. They want to see the style of the place quickly and book without a call or a long form.',
        'The shop also has to show up properly in local searches in Verona.'
      ],
      built: [
        {
          title: 'A design that fits the shop',
          text: 'Dark, contemporary and lightly animated, without slowing the page down.'
        },
        {
          title: 'Booking on WhatsApp',
          text: 'A direct button in every section that matters, with no separate booking system.'
        },
        {
          title: 'Ready for local search',
          text: 'Italian content and a clear structure that search engines can read.'
        }
      ],
      how: [
        'The first version, from 2022, used Gatsby. I rebuilt it in 2026 with Astro and Tailwind CSS: static pages, very little JavaScript, no plugins and no database, so there is almost nothing to maintain.'
      ]
    }
  }
}
