import { useEffect } from 'react'
import type { SeoData } from '@/seo'

/** Per-page head tags; React 19 hoists them into <head>. */
export default function Seo({ seo }: { seo: SeoData }) {
  useEffect(() => {
    document.documentElement.lang = seo.lang
  }, [seo.lang])

  return (
    <>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={seo.canonical} />
      {seo.alternates.map((alt) => (
        <link key={alt.hrefLang} rel="alternate" hrefLang={alt.hrefLang} href={alt.href} />
      ))}
      <meta property="og:url" content={seo.canonical} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:locale" content={seo.locale} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
    </>
  )
}
