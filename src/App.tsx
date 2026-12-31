import { lazy, Suspense, useEffect, useState } from 'react'
import type { ComponentType } from 'react'
import { Link, Navigate, Outlet, Route, Routes, useLocation, useNavigate, useNavigationType } from 'react-router'
import { LanguageProvider, useLanguage } from '@/i18n/LanguageContext'
import { jumpToTop, scrollToSection, useLenis } from '@/hooks/useLenis'
import Navbar from '@/components/Navbar'
import ScrollProgress from '@/components/ScrollProgress'
import CustomCursor from '@/components/CustomCursor'
import LoadingScreen, { introAlreadySeen } from '@/components/LoadingScreen'
import Hero from '@/components/Hero'
import FeaturedWork from '@/components/FeaturedWork'
import Principles from '@/components/Principles'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Contact from '@/components/Contact'
import Links from '@/components/Links'
import Footer from '@/components/Footer'
import Seo from '@/components/Seo'
import { LANGS, LEGACY_PATHS, SECTION_PAGES, langFromPath, matchRoute, pageFromLegacyHash, pathFor } from '@/routes'
import type { SectionPage } from '@/routes'
import { seoFor } from '@/seo'
import type { Lang } from '@/types'

// The 3D Lab is a separate page with its own chunk; the portfolio never loads it.
const OceanPage = lazy(() => import('@/features/ocean/OceanPage'))

function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <Principles />
    </>
  )
}

const SECTIONS: Record<SectionPage, ComponentType> = {
  home: HomePage,
  about: About,
  projects: Projects,
  skills: Skills,
  experience: Experience,
  contact: Contact,
  links: Links,
}

function PortfolioLayout() {
  const { lang } = useLanguage()
  const { pathname, hash, key } = useLocation()
  // People open the links page from a bio; they came for a link, not the intro.
  const [intro, setIntro] = useState(() => matchRoute(pathname)?.page !== 'links' && !introAlreadySeen())
  const navigationType = useNavigationType()
  const navigate = useNavigate()
  useLenis()

  // A new page starts at the top, or at the card its hash names (/links#vodiy).
  // Back/Forward keep the browser's position; the first load is a POP as well,
  // told apart by its key.
  useEffect(() => {
    const firstLoad = key === 'default'
    if (navigationType === 'POP' && !firstLoad) return
    if (!firstLoad) jumpToTop()
    if (hash) scrollToSection(hash.slice(1))
  }, [pathname, hash, key, navigationType])

  // Links from the one-page site (abdulmajid.uz/#contact) open the page itself.
  useEffect(() => {
    const page = pageFromLegacyHash(hash)
    if (page) void navigate(pathFor(page, lang), { replace: true })
  }, [hash, lang, navigate])

  return (
    <>
      {intro && <LoadingScreen onDone={() => setIntro(false)} />}
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

function SectionRoute({ page, lang }: { page: SectionPage; lang: Lang }) {
  const Section = SECTIONS[page]
  return (
    <>
      <Seo seo={seoFor(page, lang)} />
      <Section />
    </>
  )
}

function LabRoute({ lang }: { lang: Lang }) {
  return (
    <LanguageProvider lang={lang}>
      <Seo seo={seoFor('lab', lang)} />
      <Suspense fallback={null}>
        <OceanPage />
      </Suspense>
    </LanguageProvider>
  )
}

function NotFound() {
  const { t, lang } = useLanguage()
  return (
    <>
      <Seo seo={seoFor('notFound', lang)} />
      <section className="section-shell flex min-h-[70vh] flex-col items-center justify-center gap-6 py-32 text-center">
        <p className="font-mono text-6xl font-bold neon-text">404</p>
        <h1 className="font-display text-2xl font-bold text-ink">{t.pages.notFound.description}</h1>
        <Link
          to={pathFor('home', lang)}
          className="rounded-full border border-neon/40 bg-neon/10 px-6 py-3 text-sm text-neon hover:bg-neon/20"
        >
          {t.pages.notFound.back}
        </Link>
      </section>
    </>
  )
}

function NotFoundRoute() {
  const { pathname } = useLocation()
  return (
    <LanguageProvider lang={langFromPath(pathname)}>
      <PortfolioLayout />
    </LanguageProvider>
  )
}

/** Keeps the hash: /links#vodiy must still land on the Vodiy card. */
function LegacyRedirect({ to }: { to: string }) {
  const { hash } = useLocation()
  return <Navigate to={{ pathname: to, hash }} replace />
}

export default function App() {
  return (
    <Routes>
      {LANGS.map((lang) => (
        <Route
          key={lang}
          element={
            <LanguageProvider lang={lang}>
              <PortfolioLayout />
            </LanguageProvider>
          }
        >
          {SECTION_PAGES.map((page) => (
            <Route key={page} path={pathFor(page, lang)} element={<SectionRoute page={page} lang={lang} />} />
          ))}
        </Route>
      ))}
      {LANGS.map((lang) => (
        <Route key={`lab-${lang}`} path={pathFor('lab', lang)} element={<LabRoute lang={lang} />} />
      ))}
      {Object.entries(LEGACY_PATHS).map(([from, to]) => (
        <Route key={from} path={from} element={<LegacyRedirect to={to} />} />
      ))}
      <Route element={<NotFoundRoute />}>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
