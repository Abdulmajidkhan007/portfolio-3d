import { useLanguage } from '@/i18n/LanguageContext'
import { content } from '@/data/content'
import { CONTACT_ANCHOR } from '@/routes'
import type { LinkCategory, LinkItem, Project } from '@/types'
import SectionHeading from './SectionHeading'
import ProjectLinksCard from './ProjectLinksCard'

const CATEGORIES: readonly LinkCategory[] = ['games', 'apps', 'services']

const projectsIn = (category: LinkCategory): Project[] =>
  content.projects.filter((project) => project.links?.category === category)

function ContactLink({ item }: { item: LinkItem }) {
  const { pick } = useLanguage()
  const external = item.href.startsWith('http')

  return (
    <a
      href={item.href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      className="glass group flex h-full flex-col gap-1 rounded-2xl p-5 transition-all duration-300 hover:ring-1 hover:ring-neon/40"
    >
      <span className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-neon">
        {item.title}
      </span>
      <span className="font-mono text-xs break-all text-cyan">{item.label}</span>
      {item.description && <span className="mt-1 text-sm leading-relaxed text-muted">{pick(item.description)}</span>}
    </a>
  )
}

/** One shareable page: every project with all its links, then how to reach me. */
export default function Links() {
  const { t, pick } = useLanguage()

  return (
    <section id="links" className="relative py-28 sm:py-32">
      <div className="section-shell">
        <SectionHeading eyebrow={t.links.eyebrow} title={t.links.title} subtitle={t.links.subtitle} />

        <h2 className="mt-12 font-display text-2xl font-bold text-ink">{t.links.projects}</h2>
        <div className="mt-6 grid gap-10">
          {CATEGORIES.map((category) => (
            <div key={category}>
              <h3 className="font-mono text-xs tracking-[0.2em] text-muted uppercase">{t.links.categories[category]}</h3>
              {/* items-start: an opened test guide must not stretch its neighbour. */}
              <ul className="mt-4 grid items-start gap-4 md:grid-cols-2">
                {projectsIn(category).map((project) => (
                  <li key={project.id} id={project.id} className="scroll-mt-24">
                    <ProjectLinksCard project={project} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div id={CONTACT_ANCHOR} className="mt-20 scroll-mt-24">
          <h2 className="font-display text-2xl font-bold text-ink">{t.links.contact}</h2>
          <div className="mt-6 grid gap-10">
            {content.contacts
              .filter((group) => group.items.length > 0)
              .map((group) => (
                <div key={group.id}>
                  <h3 className="font-mono text-xs tracking-[0.2em] text-muted uppercase">{pick(group.title)}</h3>
                  <ul className="mt-4 grid gap-4 md:grid-cols-3">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <ContactLink item={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}
