import type { Metadata, Viewport } from 'next'
import { site } from '@/lib/content'
import { archivo } from '@/lib/font'
import { getDictionary, langs } from '@/lib/i18n'
import { langFrom } from '@/lib/lang-from'
import { themeScript } from '@/lib/theme-script'
import '../globals.css'

export const dynamicParams = false
export const generateStaticParams = () => langs.map(lang => ({ lang }))

export async function generateMetadata({
  params
}: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const lang = await langFrom(params)
  const { meta } = getDictionary(lang)

  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: lang,
      images: [{ url: `/images/og-${lang}.png`, width: 1200, height: 630 }]
    },
    twitter: { card: 'summary_large_image' }
  }
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ff6b45' },
    { media: '(prefers-color-scheme: dark)', color: '#1a0f0b' }
  ]
}

export default async function RootLayout({
  children,
  params
}: LayoutProps<'/[lang]'>) {
  const lang = await langFrom(params)

  return (
    <html
      lang={lang}
      className={archivo.variable}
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
