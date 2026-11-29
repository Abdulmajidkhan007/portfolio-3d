import { lazy, Suspense, useEffect, useState } from 'react'
import { LanguageProvider } from '@/i18n/LanguageContext'
import { useLenis } from '@/hooks/useLenis'
import Navbar from '@/components/Navbar'
import ScrollProgress from '@/components/ScrollProgress'
import CustomCursor from '@/components/CustomCursor'
import LoadingScreen, { introAlreadySeen } from '@/components/LoadingScreen'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { isOceanPath, sectionFromLocation } from '@/routes'
import { scrollToSection } from '@/hooks/useLenis'

// The 3D Lab is a separate page with its own chunk; the portfolio never loads it.
const OceanPage = lazy(() => import('@/features/ocean/OceanPage'))

function Site() {
  const [intro, setIntro] = useState(() => !introAlreadySeen())
  useLenis()

  // Deep links like abdulmajid.uz/contact: once the intro is gone, scroll to that section.
  useEffect(() => {
    if (intro) return
    const section = sectionFromLocation(window.location.pathname, window.location.hash)
    if (!section) return
    const id = window.setTimeout(() => scrollToSection(section), 150)
    return () => window.clearTimeout(id)
  }, [intro])

  return (
    <>
      {intro && <LoadingScreen onDone={() => setIntro(false)} />}
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      {isOceanPath(window.location.pathname) ? (
        <Suspense fallback={null}>
          <OceanPage />
        </Suspense>
      ) : (
        <Site />
      )}
    </LanguageProvider>
  )
}
