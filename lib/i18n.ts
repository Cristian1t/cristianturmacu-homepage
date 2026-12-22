import type { ProjectSlug, skills, timelineYears } from './content'
import { en } from './locales/en'
import { it } from './locales/it'
import { ro } from './locales/ro'

export const langs = ['en', 'ro', 'it'] as const
export type Lang = (typeof langs)[number]

export const langNames: Record<Lang, string> = {
  en: 'English',
  ro: 'Română',
  it: 'Italiano'
}

export type ProjectText = {
  kind: string
  year: string
  /** One sentence, next to the monitor and in search results. */
  summary: string
  /** The paragraph on the home page. */
  description: string
  /** One per screenshot, in the same order. */
  alts: string[]
  problem: string[]
  built: { title: string; text: string }[]
  how: string[]
}

export type Dictionary = {
  meta: { title: string; description: string }
  nav: {
    label: string
    projects: string
    about: string
    contact: string
    language: string
    theme: string
  }
  hero: { title: string; before: string; after: string }
  projects: {
    title: string
    /** Read out as "More about PIP". */
    more: string
    builtWith: string
    problem: string
    built: string
    how: string
    visit: string
    all: string
  }
  about: {
    title: string
    portrait: string
    offline: string
    timeline: Record<(typeof timelineYears)[number], string>
  }
  skills: { title: string; areas: Record<keyof typeof skills, string> }
  contact: { title: string; text: string; source: string }
  project: Record<ProjectSlug, ProjectText>
}

const dictionaries: Record<Lang, Dictionary> = { en, ro, it }

export const getDictionary = (lang: Lang) => dictionaries[lang]

export const isLang = (value: string): value is Lang =>
  (langs as readonly string[]).includes(value)

/** The public address of a page: `/projects/pip`, `/ro/projects/pip`. */
export const localePath = (lang: Lang, path = '') =>
  lang === 'en' ? path || '/' : `/${lang}${path}`

/** Tells search engines about the same page in the other languages. */
export const alternates = (lang: Lang, path = '') => ({
  canonical: localePath(lang, path),
  languages: {
    ...Object.fromEntries(langs.map(l => [l, localePath(l, path)])),
    'x-default': localePath('en', path)
  }
})
