import type { ReactNode } from 'react'

export function Section({
  id,
  title,
  children
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="wrap py-14 md:py-20"
    >
      <h2
        id={`${id}-title`}
        className="mb-8 text-3xl leading-tight md:mb-12 md:text-4xl"
      >
        {title}
      </h2>
      {children}
    </section>
  )
}
