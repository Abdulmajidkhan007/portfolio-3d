import { dictionaries } from '@/i18n/LanguageContext'
import { LANGS, SITE_URL, pathFor } from '@/routes'
import type { Page } from '@/routes'
import type { Lang } from '@/types'

/** Everything a page puts into <head>. Shared by <Seo> and the prerender script. */
export interface SeoData {
  lang: Lang
  title: string
  description: string
  canonical: string
  locale: string
  alternates: { hrefLang: string; href: string }[]
}

const LOCALE: Record<Lang, string> = { uz: 'uz_UZ', en: 'en_US', ru: 'ru_RU' }

export const OG_IMAGE = `${SITE_URL}/images/og-image.png`

const absolute = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`)

export function seoFor(page: Page | 'notFound', lang: Lang): SeoData {
  const { title, description } = dictionaries[lang].pages[page]
  const known = page === 'notFound' ? null : page
  return {
    lang,
    title,
    description,
    canonical: absolute(known ? pathFor(known, lang) : pathFor('home', lang)),
    locale: LOCALE[lang],
    alternates: known
      ? [
          ...LANGS.map((other) => ({ hrefLang: other, href: absolute(pathFor(known, other)) })),
          { hrefLang: 'x-default', href: absolute(pathFor(known, 'uz')) },
        ]
      : [],
  }
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Static <head> tags for prerendered HTML. Marked data-seo so main.tsx can
 * drop them before React renders its own copies (React 19 hoists <title>,
 * <meta> and <link> from <Seo> into <head>).
 */
export function seoHeadHtml(seo: SeoData): string {
  const e = escapeHtml
  return [
    `<title data-seo>${e(seo.title)}</title>`,
    `<meta data-seo name="description" content="${e(seo.description)}" />`,
    `<link rel="canonical" href="${e(seo.canonical)}" data-seo />`,
    ...seo.alternates.map(
      (alt) => `<link data-seo rel="alternate" hreflang="${e(alt.hrefLang)}" href="${e(alt.href)}" />`,
    ),
    `<meta data-seo property="og:url" content="${e(seo.canonical)}" />`,
    `<meta data-seo property="og:title" content="${e(seo.title)}" />`,
    `<meta data-seo property="og:description" content="${e(seo.description)}" />`,
    `<meta data-seo property="og:locale" content="${e(seo.locale)}" />`,
    `<meta data-seo name="twitter:title" content="${e(seo.title)}" />`,
    `<meta data-seo name="twitter:description" content="${e(seo.description)}" />`,
  ].join('\n    ')
}
