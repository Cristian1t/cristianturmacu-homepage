import type { MetadataRoute } from 'next'
import { projects, site } from '@/lib/content'
import { langs, localePath } from '@/lib/i18n'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...projects.map(({ slug }) => `/projects/${slug}`)]
  const absolute = (path: string) => new URL(path, site.url).href

  return paths.flatMap(path => {
    const languages = Object.fromEntries(
      langs.map(lang => [lang, absolute(localePath(lang, path))])
    )
    return langs.map(lang => ({
      url: languages[lang],
      alternates: { languages }
    }))
  })
}
