import type { NextConfig } from 'next'

const config: NextConfig = {
  // The old site had separate pages; everything now lives on the home page.
  redirects: async () => [
    { source: '/projects', destination: '/#projects', permanent: false },
    { source: '/projects/:slug', destination: '/#projects', permanent: false },
    { source: '/skills', destination: '/#skills', permanent: false },
    { source: '/about', destination: '/#about', permanent: false }
  ]
}

export default config
