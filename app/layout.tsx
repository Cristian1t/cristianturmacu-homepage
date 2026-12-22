import type { Metadata, Viewport } from 'next'
import { M_PLUS_2, M_PLUS_Rounded_1c } from 'next/font/google'
import type { ReactNode } from 'react'
import { site } from '@/lib/content'
import './globals.css'

const body = M_PLUS_2({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-body'
})
const rounded = M_PLUS_Rounded_1c({
  subsets: ['latin', 'latin-ext'],
  weight: '800',
  variable: '--font-rounded'
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.name,
    title: site.title,
    description: site.description
  },
  twitter: { card: 'summary_large_image' }
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffe08a' },
    { media: '(prefers-color-scheme: dark)', color: '#222035' }
  ]
}

// Runs before first paint, so the saved theme never flashes.
const themeScript = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}
if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
document.documentElement.dataset.theme=t})()`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${rounded.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans text-[1.0625rem] leading-relaxed antialiased">
        {children}
      </body>
    </html>
  )
}
