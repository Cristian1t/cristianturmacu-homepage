'use client'

import Image from 'next/image'
import { useState, type ReactNode } from 'react'

export type ShowcaseItem = {
  slug: string
  name: string
  summary: string
  href: string
  image: string
  alt: string
}

/** The hero: a monitor that shows whichever project is picked from the list. */
export function Showcase({
  items,
  more,
  children
}: {
  items: ShowcaseItem[]
  more: string
  children: ReactNode
}) {
  const [activeSlug, setActiveSlug] = useState(items[0].slug)
  const active = items.find(item => item.slug === activeSlug) ?? items[0]

  return (
    <section className="wrap grid items-center gap-x-14 gap-y-8 pt-6 pb-14 lg:grid-cols-[1fr_1.5fr] lg:pt-10 lg:pb-20">
      <div className="lg:self-end">{children}</div>

      <div className="pr-3 sm:pr-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div className="rounded-2xl bg-device p-2.5 shadow-[12px_12px_0_var(--shade)] sm:p-3.5 sm:shadow-[18px_18px_0_var(--shade)]">
          <div className="relative aspect-[1600/1012] overflow-hidden rounded-md bg-ground">
            {items.map((item, index) => (
              <Image
                key={item.slug}
                src={item.image}
                alt={item === active ? item.alt : ''}
                fill
                preload={index === 0}
                loading={index === 0 ? undefined : 'eager'}
                fetchPriority={index === 0 ? undefined : 'low'}
                sizes="(min-width: 1152px) 38rem, (min-width: 1024px) 55vw, 90vw"
                className={`object-cover transition-opacity motion-reduce:transition-none ${
                  item === active ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="mx-auto h-8 w-24 bg-device sm:h-12 sm:w-36" />
        <div className="mx-auto h-3 w-48 rounded-t-md bg-device sm:w-72" />
      </div>

      <div className="lg:self-start">
        <ul className="border-t-3 border-line">
          {items.map(item => (
            <li key={item.slug} className="border-b-3 border-line">
              <button
                type="button"
                aria-pressed={item === active}
                onClick={() => setActiveSlug(item.slug)}
                className="min-h-14 w-full cursor-pointer px-3.5 text-left text-2xl font-extrabold underline-offset-4 hover:underline aria-pressed:bg-device aria-pressed:text-on-device aria-pressed:no-underline"
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
        <div aria-live="polite" className="mt-4 min-h-28">
          <p>{active.summary}</p>
          <a
            href={active.href}
            className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
          >
            {more} {active.name}
          </a>
        </div>
      </div>
    </section>
  )
}
