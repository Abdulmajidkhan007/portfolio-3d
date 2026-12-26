import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { useLanguage } from '@/i18n/LanguageContext'
import { setScrollLocked } from '@/hooks/useLenis'
import { cn } from '@/utils/cn'
import { SECTION_PAGES, matchRoute, pathFor } from '@/routes'
import LanguageToggle from './LanguageToggle'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const { t, lang } = useLanguage()
  const active = matchRoute(useLocation().pathname)?.page ?? null
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The mobile sheet covers the page, so the page behind it must not scroll.
  useEffect(() => {
    setScrollLocked(menuOpen)
    return () => setScrollLocked(false)
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  // Unlock right away rather than leaving it to the menuOpen effect, so Lenis
  // is running again when the new page jumps to the top.
  const closeMenu = () => {
    setScrollLocked(false)
    setMenuOpen(false)
  }

  const links = SECTION_PAGES.map((id) => ({ id, to: pathFor(id, lang), label: t.nav[id] }))
  // The desktop bar has no room for one more item; the footer links there instead.
  const desktopLinks = links.filter((link) => link.id !== 'links')

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled ? 'glass-strong border-b border-line py-3' : 'border-b border-transparent py-5',
        )}
      >
        <nav className="section-shell flex items-center justify-between gap-4">
          <Link
            to={pathFor('home', lang)}
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2.5 font-display text-lg font-bold tracking-tight"
          >
            <img src="/favicon.svg" width={32} height={32} alt="" />
            {/* Phones and small laptops have room for the mark only. */}
            <span className="sr-only text-ink sm:not-sr-only lg:sr-only xl:not-sr-only">A.Sharipov</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {desktopLinks.map((link) => (
              <li key={link.id}>
                <Link
                  to={link.to}
                  aria-current={active === link.id ? 'page' : undefined}
                  className={cn(
                    'relative block rounded-full px-3 py-2 text-sm transition-colors',
                    active === link.id ? 'text-neon' : 'text-muted hover:text-ink',
                  )}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-neon/10 ring-1 ring-neon/30"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to={pathFor('lab', lang)}
              className="hidden rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-cyan/50 hover:text-cyan md:block"
            >
              {t.nav.lab}
            </Link>
            <LanguageToggle />
            <ThemeToggle />
            <Link
              to={pathFor('contact', lang)}
              className="hidden rounded-full border border-neon/40 bg-neon/10 px-5 py-2 text-sm font-medium text-neon transition-all hover:bg-neon/20 hover:shadow-neon sm:block"
            >
              {t.nav.contact}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line lg:hidden"
            >
              <span className="sr-only">{menuOpen ? t.nav.close : t.nav.menu}</span>
              <span
                className={cn(
                  'absolute h-px w-5 bg-ink transition-transform duration-300',
                  menuOpen ? 'rotate-45' : '-translate-y-1.5',
                )}
              />
              <span
                className={cn(
                  'absolute h-px w-5 bg-ink transition-all duration-300',
                  menuOpen ? 'opacity-0' : 'opacity-100',
                )}
              />
              <span
                className={cn(
                  'absolute h-px w-5 bg-ink transition-transform duration-300',
                  menuOpen ? '-rotate-45' : 'translate-y-1.5',
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex h-full flex-col items-center justify-center gap-2">
              {links.map((link, index) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * index, duration: 0.4 }}
                >
                  <Link
                    to={link.to}
                    onClick={closeMenu}
                    aria-current={active === link.id ? 'page' : undefined}
                    className={cn(
                      'block px-6 py-3 font-display text-3xl font-bold transition-colors',
                      active === link.id ? 'neon-text' : 'text-ink/80',
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * links.length, duration: 0.4 }}
              >
                <Link
                  to={pathFor('lab', lang)}
                  onClick={closeMenu}
                  className="block px-6 py-3 font-display text-3xl font-bold text-cyan"
                >
                  {t.nav.lab}
                </Link>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
