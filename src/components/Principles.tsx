import { useLanguage } from '@/i18n/LanguageContext'

/** Short "how I work" block under the hero on the home page. */
export default function Principles() {
  const { t } = useLanguage()
  const { eyebrow, title, items } = t.principles

  return (
    <section aria-labelledby="principles-title" className="relative pb-24">
      <div className="section-shell">
        <p className="font-mono text-xs tracking-[0.3em] text-neon uppercase">{eyebrow}</p>
        <h2 id="principles-title" className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
          {title}
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.title} className="glass rounded-2xl border border-line p-5">
              <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
