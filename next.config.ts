import type { NextConfig } from 'next'

const config: NextConfig = {
  // The root layout sits under [lang], so unmatched addresses need their own 404 page.
  experimental: { globalNotFound: true },
  // English has no prefix in its addresses; /ro and /it do.
  rewrites: async () => [
    { source: '/', destination: '/en' },
    { source: '/projects/:slug', destination: '/en/projects/:slug' }
  ],
  // Addresses of the 2022 site that no longer have a page of their own.
  redirects: async () => [
    { source: '/en', destination: '/', permanent: false },
    { source: '/projects', destination: '/#projects', permanent: false },
    {
      source: '/projects/:slug(ottica-elite|old-website)',
      destination: '/#projects',
      permanent: false
    },
    { source: '/skills', destination: '/#skills', permanent: false },
    { source: '/about', destination: '/#about', permanent: false }
  ]
}

export default config
