import { useLanguage } from '@/i18n/LanguageContext'
import { content } from '@/data/content'
import SectionHeading from './SectionHeading'

/** One shareable page with every public link and a line on what it is for. */
export default function Links() {
  const { t, pick } = useLanguage()

  return (
    <section id="links" className="relative py-28 sm:py-32">
      <div className="section-shell">
        <SectionHeading eyebrow={t.links.eyebrow} title={t.links.title} subtitle={t.links.subtitle} />

        <div className="mt-12 grid gap-12">
          {content.links.map((group) => (
            <div key={group.id}>
              <h3 className="font-display text-xl font-semibold text-ink">{pick(group.title)}</h3>
              <ul className="mt-5 grid gap-4 md:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="glass group flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:ring-1 hover:ring-neon/40"
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-neon">
                          {item.title}
                        </span>
                        {item.badge && (
                          <span className="shrink-0 rounded-full border border-neon/30 bg-neon/10 px-2.5 py-0.5 text-xs text-neon">
                            {pick(item.badge)}
                          </span>
                        )}
                      </span>
                      <span className="mt-2 text-sm leading-relaxed text-muted">{pick(item.description)}</span>
                      <span className="mt-auto pt-4 font-mono text-xs break-all text-cyan">
                        {item.label} <span aria-hidden>↗</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
