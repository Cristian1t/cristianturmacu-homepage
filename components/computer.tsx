'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

/** The retro computer: a still image first, swapped for the 3D model once it is ready. */
export function Computer() {
  const container = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = container.current
    if (!el) return
    let cancelled = false
    let dispose: (() => void) | undefined

    import('@/lib/computer-scene')
      .then(({ mountComputer }) => mountComputer(el, () => cancelled))
      .then(cleanup => {
        if (cancelled) return cleanup?.()
        dispose = cleanup
        if (cleanup) setReady(true)
      })
      // Without WebGL the still image simply stays.
      .catch(() => {})

    return () => {
      cancelled = true
      dispose?.()
    }
  }, [])

  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-[40rem]">
      <Image
        src="/images/computer.webp"
        alt="A beige desktop computer from the nineties, with a CRT monitor and a keyboard"
        fill
        preload
        sizes="(min-width: 1024px) 40rem, 100vw"
        className={ready ? 'opacity-0' : undefined}
      />
      <div
        ref={container}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
      />
    </div>
  )
}
