import type { Metadata } from 'next'
import Image from 'next/image'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { Section } from '@/components/section'
import { Showcase } from '@/components/showcase'
import {
  projects,
  screenshot,
  site,
  skills,
  socials,
  timelineYears
} from '@/lib/content'
import { alternates, getDictionary, localePath } from '@/lib/i18n'
import { langFrom } from '@/lib/lang-from'

export async function generateMetadata({
  params
}: PageProps<'/[lang]'>): Promise<Metadata> {
  return { alternates: alternates(await langFrom(params)) }
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  jobTitle: 'Full-stack developer',
  worksFor: {
    '@type': 'Organization',
    name: 'CRT Digital Innovation',
    url: 'https://www.crt-digital.com'
  },
  sameAs: socials.map(social => social.href)
}

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const lang = await langFrom(params)
  const t = getDictionary(lang)
  const href = (slug: string) => localePath(lang, `/projects/${slug}`)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header lang={lang} />
      <main>
        <div className="bg-hero">
          <Showcase
            more={t.projects.more}
            items={projects.map(project => ({
              slug: project.slug,
              name: project.name,
              summary: t.project[project.slug].summary,
              href: href(project.slug),
              image: project.images[0],
              alt: t.project[project.slug].alts[0]
            }))}
          >
            <h1 className="text-5xl leading-none sm:text-6xl lg:text-7xl">
              {t.hero.title}
            </h1>
            <p className="mt-6 text-xl">
              {t.hero.before}{' '}
              <a
                href={`https://www.crt-digital.com/${lang}`}
                className="underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                CRT Digital
              </a>
              {t.hero.after}
            </p>
          </Showcase>
        </div>

        <Section id="projects" title={t.projects.title}>
          <div className="grid gap-14 md:gap-20">
            {projects.map(project => {
              const text = t.project[project.slug]
              return (
                <article
                  key={project.slug}
                  className="grid items-center gap-x-12 gap-y-6 md:grid-cols-[1.25fr_1fr]"
                >
                  <Image
                    src={project.images.at(-1)!}
                    alt={text.alts.at(-1)!}
                    {...screenshot}
                    sizes="(min-width: 1152px) 36rem, (min-width: 768px) 55vw, 100vw"
                    className="w-full rounded-lg border-2 border-device"
                  />
                  <div>
                    <h3 className="text-2xl md:text-3xl">{project.name}</h3>
                    <p className="mt-1 text-soft">
                      {text.kind}, {text.year}
                    </p>
                    <p className="mt-4">{text.description}</p>
                    <p className="mt-4 flex flex-wrap gap-x-6">
                      <a
                        href={href(project.slug)}
                        className="link flex min-h-11 items-center font-bold"
                      >
                        {t.projects.more} {project.name}
                      </a>
                      <a
                        href={project.link.href}
                        className="link flex min-h-11 items-center font-bold"
                      >
                        {project.link.label}
                      </a>
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </Section>

        <div className="bg-panel">
          <Section id="about" title={t.about.title}>
            <div className="grid gap-x-16 gap-y-10 md:grid-cols-[1fr_16rem]">
              <ol className="grid max-w-[42rem] gap-5">
                {timelineYears.map(year => (
                  <li
                    key={year}
                    className="grid grid-cols-[4.5rem_1fr] items-baseline"
                  >
                    <span className="text-lg font-extrabold tabular-nums">
                      {year}
                    </span>
                    <span>{t.about.timeline[year]}</span>
                  </li>
                ))}
              </ol>
              <div className="max-md:order-first">
                <Image
                  src="/images/cristian.webp"
                  alt={t.about.portrait}
                  width={480}
                  height={480}
                  sizes="16rem"
                  className="w-40 rounded-lg md:w-full"
                />
                <p className="mt-5">{t.about.offline}</p>
              </div>
            </div>
          </Section>
        </div>

        <Section id="skills" title={t.skills.title}>
          <dl className="grid gap-x-16 md:grid-cols-2">
            {(Object.keys(skills) as (keyof typeof skills)[]).map(area => (
              <div
                key={area}
                className="grid grid-cols-[6.5rem_1fr] border-t-2 border-line py-4"
              >
                <dt className="font-bold">{t.skills.areas[area]}</dt>
                <dd>{skills[area]}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>
      <Footer lang={lang} />
    </>
  )
}
