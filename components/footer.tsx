import { site, socials } from '@/lib/content'
import { getDictionary, type Lang } from '@/lib/i18n'

export function Footer({ lang }: { lang: Lang }) {
  const { contact } = getDictionary(lang)

  return (
    <footer id="contact" className="bg-brand text-on-brand">
      <div className="wrap py-14 md:py-20">
        <h2 className="text-3xl leading-tight md:text-4xl">{contact.title}</h2>
        <p className="mt-4 max-w-[36rem]">{contact.text}</p>
        <a
          href={`mailto:${site.email}`}
          className="mt-6 inline-flex min-h-11 items-center text-xl font-bold underline decoration-2 underline-offset-4 hover:decoration-4 sm:text-3xl"
        >
          {site.email}
        </a>
        <ul className="mt-8 flex flex-wrap gap-x-6">
          {[...socials, { label: contact.source, href: site.source }].map(
            link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            )
          )}
        </ul>
      </div>
    </footer>
  )
}
