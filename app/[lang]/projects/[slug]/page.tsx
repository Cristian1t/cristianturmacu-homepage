import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { projects, screenshot, site } from '@/lib/content'
import { alternates, getDictionary, localePath } from '@/lib/i18n'
import { langFrom } from '@/lib/lang-from'

type Props = PageProps<'/[lang]/projects/[slug]'>

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

async function load(params: Props['params']) {
  const lang = await langFrom(params)
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)
  if (!project) notFound()
  const t = getDictionary(lang)
  return { lang, t, project, text: t.project[project.slug] }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, project, text } = await load(params)
  return {
    title: `${project.name} | ${site.name}`,
    description: text.summary,
    alternates: alternates(lang, `/projects/${project.slug}`)
  }
}

export default async function ProjectPage({ params }: Props) {
  const { lang, t, project, text } = await load(params)
  const [cover, ...others] = project.images
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <>
      <Header lang={lang} path={`/projects/${project.slug}`} />
      <main>
        <div className="bg-hero">
          <div className="wrap grid items-center gap-x-14 gap-y-8 pt-6 pb-14 lg:grid-cols-[1fr_1.5fr] lg:pt-10 lg:pb-20">
            <div>
              <h1 className="text-5xl leading-none sm:text-6xl lg:text-7xl">
                {project.name}
              </h1>
              <p className="mt-6 text-xl">{text.summary}</p>
              <p className="mt-4">
                {text.kind}, {text.year}
              </p>
              <a
                href={project.link.href}
                className="mt-8 inline-flex min-h-12 items-center rounded-md bg-device px-6 font-bold text-on-device underline-offset-4 hover:underline"
              >
                {t.projects.visit} {project.link.label}
              </a>
            </div>
            <Image
              src={cover}
              alt={text.alts[0]}
              {...screenshot}
              preload
              sizes="(min-width: 1152px) 40rem, (min-width: 1024px) 55vw, 100vw"
              className="w-full rounded-lg border-3 border-device"
            />
          </div>
        </div>

        <div className="wrap grid gap-14 py-14 md:gap-20 md:py-20">
          <Block title={t.projects.problem}>
            <div className="grid gap-4">
              {text.problem.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Block>
          <Block title={t.projects.built}>
            <dl>
              {text.built.map(item => (
                <div
                  key={item.title}
                  className="border-t-2 border-line py-4 first:border-0 first:pt-0"
                >
                  <dt className="text-lg font-bold">{item.title}</dt>
                  <dd className="mt-1">{item.text}</dd>
                </div>
              ))}
            </dl>
          </Block>
          {others.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt={text.alts[index + 1]}
              {...screenshot}
              sizes="(min-width: 1152px) 67rem, 100vw"
              className="w-full rounded-lg border-2 border-device"
            />
          ))}
          <Block title={t.projects.how}>
            <div className="grid gap-4">
              {text.how.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="text-soft">
                {t.projects.builtWith} {project.stack.join(', ')}
              </p>
            </div>
          </Block>
          <p className="flex flex-wrap gap-x-8 border-t-2 border-line pt-6">
            <a
              href={localePath(lang, `/projects/${next.slug}`)}
              className="link flex min-h-11 items-center font-bold"
            >
              {t.projects.more} {next.name}
            </a>
            <a
              href={`${localePath(lang)}#projects`}
              className="link flex min-h-11 items-center font-bold"
            >
              {t.projects.all}
            </a>
          </p>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-14 gap-y-4 md:grid-cols-[1fr_2fr]">
      <h2 className="text-3xl leading-tight">{title}</h2>
      <div className="max-w-[42rem]">{children}</div>
    </section>
  )
}
