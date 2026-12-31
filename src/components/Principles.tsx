import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { useLanguage } from '@/i18n/LanguageContext'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/utils/animations'

/** Short "how I work" block on the home page. The line is drawn as the page scrolls. */
export default function Principles() {
  const { t } = useLanguage()
  const { eyebrow, title, items } = t.principles
  const reducedMotion = useReducedMotion()
  const listRef = useRef<HTMLOListElement>(null)

  // The finished line is the default markup, so it stays complete without JS or motion.
  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.from('[data-line]', {
        scaleX: 0,
        scaleY: 0,
        ease: 'none',
        scrollTrigger: { trigger: listRef.current, start: 'top 80%', end: 'bottom 60%', scrub: true },
      })
    },
    { scope: listRef, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  return (
    <section aria-labelledby="principles-title" className="relative pb-24">
      <div className="section-shell">
        <p className="font-mono text-xs tracking-[0.3em] text-neon uppercase">{eyebrow}</p>
        <h2 id="principles-title" className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
          {title}
        </h2>
        <ol ref={listRef} className="relative mt-10 grid gap-8 pl-8 lg:grid-cols-4 lg:gap-6 lg:pt-10 lg:pl-0">
          <span aria-hidden className="absolute top-0 bottom-0 left-[7px] w-0.5 bg-line lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-0.5 lg:w-auto">
            <span data-line className="block h-full w-full origin-top-left bg-gradient-to-br from-neon to-cyan" />
          </span>
          {items.map((item) => (
            <li key={item.title} className="relative">
              <span
                aria-hidden
                className="absolute top-1.5 -left-8 size-4 rounded-full border-2 border-neon bg-bg lg:-top-10 lg:left-0"
              />
              <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
