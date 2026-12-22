import { notFound } from 'next/navigation'
import { isLang } from './i18n'

/** Reads the language out of a route's params, or answers 404. */
export async function langFrom(params: Promise<{ lang: string }>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  return lang
}
