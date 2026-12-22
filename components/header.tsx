import Image from 'next/image'
import { site } from '@/lib/content'
import { ThemeToggle } from './theme-toggle'

const nav = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' }
]

export function Header() {
  return (
    <header className="sticky top-0 z-10 bg-ground">
      <div className="wrap flex h-16 items-center gap-1">
        <a
          href="#top"
          className="mr-auto flex min-h-11 items-center gap-2.5 font-display font-extrabold"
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
          <span className="sr-only sm:not-sr-only">{site.name}</span>
        </a>
        <nav aria-label="Main" className="flex">
          {nav.map(item => (
            <a
              key={item.href}
              href={item.href}
              className="flex min-h-11 items-center rounded-full px-3 hover:bg-panel sm:px-4"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
