import Image from 'next/image'
import { Computer } from '@/components/computer'
import { Header } from '@/components/header'
import { Section } from '@/components/section'
import { projects, site, skills, socials, timeline } from '@/lib/content'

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

export default function Home() {
  return (
    <div id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <section className="wrap grid items-center gap-x-12 gap-y-4 pt-8 pb-14 lg:grid-cols-[1fr_1.1fr] lg:pt-12 lg:pb-20">
          <div>
            <h1 className="text-5xl leading-[1.05] sm:text-6xl">{site.name}</h1>
            <p className="mt-6 max-w-[34rem] text-xl leading-relaxed">
              I’m a full-stack developer in Sibiu, Romania. I run{' '}
              <a href="https://www.crt-digital.com/en" className="link">
                CRT Digital
              </a>
              , where I build web and mobile apps for clients and a few products
              of my own.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#projects"
                className="flex min-h-12 items-center rounded-full bg-ink px-6 font-bold text-ground hover:bg-accent"
              >
                See my projects
              </a>
              <a
                href={`mailto:${site.email}`}
                className="link flex min-h-12 items-center"
              >
                Email me
              </a>
            </div>
          </div>
          <Computer />
        </section>

        <Section id="projects" title="Projects">
          <div className="grid gap-14 md:gap-20">
            {projects.map(project => (
              <article
                key={project.slug}
                className="grid items-center gap-x-12 gap-y-6 md:grid-cols-[1.25fr_1fr]"
              >
                <Image
                  {...project.image}
                  alt={project.image.alt}
                  sizes="(min-width: 1152px) 38rem, (min-width: 768px) 55vw, 100vw"
                  className="aspect-[8/5] w-full rounded-2xl object-cover object-top"
                />
                <div>
                  <h3 className="text-2xl md:text-3xl">{project.name}</h3>
                  <p className="mt-1 text-soft">
                    {project.kind}, {project.year}
                  </p>
                  <p className="mt-4">{project.description}</p>
                  <p className="mt-4 text-base text-soft">
                    Built with {project.stack.join(', ')}
                  </p>
                  <p className="mt-4 flex flex-wrap gap-x-6">
                    {project.links.map(link => (
                      <a
                        key={link.href}
                        href={link.href}
                        aria-label={
                          link.label === 'Case study'
                            ? `${project.name} case study`
                            : undefined
                        }
                        className="link flex min-h-11 items-center font-bold"
                      >
                        {link.label}
                      </a>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <div className="bg-panel">
          <Section id="about" title="How I got here">
            <div className="grid gap-x-16 gap-y-10 md:grid-cols-[1fr_16rem]">
              <ol className="grid max-w-[42rem] gap-5">
                {timeline.map(entry => (
                  <li
                    key={entry.year}
                    className="grid grid-cols-[4.5rem_1fr] items-baseline"
                  >
                    <span className="font-display text-lg font-extrabold">
                      {entry.year}
                    </span>
                    <span>{entry.text}</span>
                  </li>
                ))}
              </ol>
              <div className="max-md:order-first">
                <Image
                  src="/images/cristian.webp"
                  alt="Portrait of Cristian Turmacu"
                  width={480}
                  height={480}
                  sizes="16rem"
                  className="w-40 rounded-2xl md:w-full"
                />
                <p className="mt-5">
                  Away from the keyboard I’m at the gym, reading, playing video
                  games or watching a good series.
                </p>
              </div>
            </div>
          </Section>
        </div>

        <Section id="skills" title="What I work with">
          <dl className="grid gap-x-16 md:grid-cols-2">
            {skills.map(skill => (
              <div
                key={skill.area}
                className="grid grid-cols-[6.5rem_1fr] border-t-2 border-line py-4"
              >
                <dt className="font-bold">{skill.area}</dt>
                <dd>{skill.items}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>

      <footer
        id="contact"
        className="bg-[#222035] text-[#f6f0dc] dark:bg-[#191727]"
      >
        <div className="wrap py-14 md:py-20">
          <h2 className="text-3xl leading-tight md:text-4xl">Get in touch</h2>
          <p className="mt-4 max-w-[36rem]">
            Write to me about a project, a job or anything on this page. I speak
            English, Italian and Romanian.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-flex min-h-11 items-center text-lg font-bold underline decoration-[#ff9685] decoration-2 underline-offset-4 hover:text-[#ff9685] sm:text-2xl"
          >
            {site.email}
          </a>
          <ul className="mt-8 flex flex-wrap gap-x-6">
            {socials.map(social => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-base text-[#bdb7d3]">
            Computer model by{' '}
            <a
              href="https://sketchfab.com/dr.badass2142"
              className="underline underline-offset-4"
            >
              Brandon Westlake
            </a>
            . First version inspired by{' '}
            <a
              href="https://www.youtube.com/c/devaslife"
              className="underline underline-offset-4"
            >
              Takuya Matsuyama
            </a>
            .{' '}
            <a href={site.source} className="underline underline-offset-4">
              Source code
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
