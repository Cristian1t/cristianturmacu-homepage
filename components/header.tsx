import Image from 'next/image'
import { site } from '@/lib/content'
import {
  getDictionary,
  langNames,
  langs,
  localePath,
  type Lang
} from '@/lib/i18n'
import { ThemeToggle } from './theme-toggle'

/** `path` is the current page without its language prefix, so switching language stays on it. */
export function Header({ lang, path = '' }: { lang: Lang; path?: string }) {
  const { nav } = getDictionary(lang)
  const home = localePath(lang)

  return (
    <header className="z-10 bg-hero sm:sticky sm:top-0">
      <div className="wrap flex flex-wrap items-center py-2.5 sm:flex-nowrap">
        <a
          href={home}
          className="mr-auto flex min-h-11 items-center gap-2.5 font-extrabold max-sm:w-[calc(100%-7.5rem)]"
        >
          <Image
            src="/images/paw-dark.png"
            alt=""
            width={28}
            height={28}
            className="-rotate-20 dark:hidden"
          />
          <Image
            src="/images/paw-light.png"
            alt=""
            width={28}
            height={28}
            className="hidden -rotate-20 dark:block"
          />
          <span className="sm:max-md:sr-only">{site.name}</span>
        </a>
        <nav
          aria-label={nav.label}
          className="-mx-3 flex max-sm:order-1 max-sm:mr-auto"
        >
          {(['projects', 'about', 'contact'] as const).map(id => (
            <a
              key={id}
              href={id === 'contact' ? '#contact' : `${home}#${id}`}
              className="flex min-h-11 items-center px-3 underline-offset-4 hover:underline md:px-4"
            >
              {nav[id]}
            </a>
          ))}
        </nav>
        <nav aria-label={nav.language} className="flex sm:ml-6">
          {langs.map(l => (
            <a
              key={l}
              href={localePath(l, path)}
              hrefLang={l}
              lang={l}
              aria-label={langNames[l]}
              aria-current={l === lang ? 'true' : undefined}
              className="flex min-h-11 min-w-10 items-center justify-center uppercase underline-offset-4 hover:underline aria-current:font-extrabold aria-current:underline aria-current:decoration-3"
            >
              {l}
            </a>
          ))}
        </nav>
        <div className="max-sm:order-2">
          <ThemeToggle label={nav.theme} />
        </div>
      </div>
    </header>
  )
}
