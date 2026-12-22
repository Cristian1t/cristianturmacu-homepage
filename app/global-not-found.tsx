import type { Metadata } from 'next'
import Link from 'next/link'
import { archivo } from '@/lib/font'
import { themeScript } from '@/lib/theme-script'
import './globals.css'

export const metadata: Metadata = { title: 'Page not found' }

export default function GlobalNotFound() {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-hero font-sans text-xl">
        <main className="wrap grid min-h-dvh content-center gap-4">
          <h1 className="text-5xl">This page doesn’t exist</h1>
          <p>The address may be old or mistyped.</p>
          <p>
            <Link
              href="/"
              className="font-bold underline decoration-2 underline-offset-4"
            >
              Go to the home page
            </Link>
          </p>
        </main>
      </body>
    </html>
  )
}
