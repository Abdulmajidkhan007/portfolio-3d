import { Link } from 'react-router'
import { content } from '@/data/content'
import { useLanguage } from '@/i18n/LanguageContext'
import { pathFor } from '@/routes'

/** Home page: a few real projects, so a visitor sees work without leaving the page. */
export default function FeaturedWork() {
  const { t, lang } = useLanguage()
  const { eyebrow, title, items, role, open, tech, all, ctaTitle, ctaBody, ctaLink } = t.work

  const cards = items.flatMap((item) => {
    const project = content.projects.find(({ id }) => id === item.id)
    return project?.live ? [{ ...item, project, live: project.live }] : []
  })

  return (
    <section aria-labelledby="work-title" className="relative pb-24">
      <div className="section-shell">
        <p className="font-mono text-xs tracking-[0.3em] text-neon uppercase">{eyebrow}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2 id="work-title" className="font-display text-3xl font-bold text-ink sm:text-4xl">
            {title}
          </h2>
          <Link to={pathFor('projects', lang)} className="py-2 text-sm text-neon hover:opacity-80">
            {all} <span aria-hidden>→</span>
          </Link>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {cards.map(({ project, live, status, result, role: myRole }) => (
            <li key={project.id} className="glass flex flex-col overflow-hidden rounded-2xl border border-line">
              <a href={live} target="_blank" rel="noreferrer noopener" className="group block">
                {/* Browser window: dots and the real address. */}
                <span className="flex items-center gap-3 border-b border-line bg-bg-soft px-4 py-2.5">
                  <span aria-hidden className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-line" />
                    <span className="size-2.5 rounded-full bg-line" />
                    <span className="size-2.5 rounded-full bg-line" />
                  </span>
                  <span className="min-w-0 truncate rounded-full border border-line px-3 py-0.5 font-mono text-[11px] text-muted">
                    {new URL(live).host}
                  </span>
                </span>
                <span className="block aspect-16/10 overflow-hidden bg-bg-soft">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </span>
              </a>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-ink">{project.title}</h3>
                  <span className="rounded-full border border-cyan/40 px-2.5 py-0.5 font-mono text-[11px] text-cyan">
                    {status}
                  </span>
                </div>
                <p className="mt-3 leading-relaxed text-ink">{result}</p>
                <p className="mt-2 text-sm text-muted">
                  {role}: {myRole}
                </p>
                <div className="mt-auto flex flex-wrap items-start justify-between gap-x-6 gap-y-2 pt-4">
                  <details className="text-sm text-muted">
                    <summary className="cursor-pointer py-1 hover:text-ink">{tech}</summary>
                    <p className="pt-1">{project.tags.join(', ')}</p>
                  </details>
                  <a
                    href={live}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${open}: ${project.title}`}
                    className="py-1 text-sm text-neon hover:opacity-80"
                  >
                    {open} <span aria-hidden>↗</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
          <li className="md:col-span-2">
            <Link
              to={pathFor('contact', lang)}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neon/40 bg-neon/10 p-6 hover:bg-neon/15"
            >
              <span>
                <span className="block font-display text-2xl font-bold text-ink">{ctaTitle}</span>
                <span className="mt-1 block text-muted">{ctaBody}</span>
              </span>
              <span className="text-neon">
                {ctaLink} <span aria-hidden>→</span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  )
}
