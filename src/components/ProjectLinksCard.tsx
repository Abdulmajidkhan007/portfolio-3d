import { useLanguage } from '@/i18n/LanguageContext'
import type { ClosedTest, Project } from '@/types'
import { cn } from '@/utils/cn'

const PILL = 'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors'

interface Target {
  href: string
  label: string
}

const present = (targets: { href: string | undefined; label: string }[]): Target[] =>
  targets.filter((target): target is Target => target.href !== undefined)

function TargetLink({ target, primary }: { target: Target; primary: boolean }) {
  return (
    <a
      href={target.href}
      target="_blank"
      rel="noreferrer noopener"
      className={cn(
        PILL,
        primary
          ? 'border-neon/40 bg-neon/10 text-neon hover:bg-neon/20'
          : 'border-line text-ink hover:border-neon/40 hover:text-neon',
      )}
    >
      {target.label}
    </a>
  )
}

/** The way into a closed test. A plain <details>, so it opens without JavaScript. */
function TestGuide({ test }: { test: ClosedTest }) {
  const { t } = useLanguage()
  const steps = [
    { href: test.group, label: t.links.testSteps.group },
    { href: test.optIn, label: t.links.testSteps.optIn },
    { href: test.install, label: t.links.testSteps.install },
  ]

  return (
    <details className="group/test open:w-full">
      <summary
        className={cn(
          PILL,
          'cursor-pointer list-none border-cyan/40 text-cyan hover:bg-cyan/10 [&::-webkit-details-marker]:hidden',
        )}
      >
        {t.links.closedTest}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="h-4 w-4 transition-transform group-open/test:rotate-180"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <ol className="mt-3 grid gap-1 border-l border-line pl-4">
        {steps.map((step, index) => (
          <li key={step.href}>
            <a
              href={step.href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center gap-3 text-sm text-ink transition-colors hover:text-neon"
            >
              <span aria-hidden className="font-mono text-cyan">
                {index + 1}
              </span>
              {step.label}
              <span aria-hidden>↗</span>
            </a>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-xs leading-relaxed text-muted">{t.links.testNote}</p>
    </details>
  )
}

/** One project on /havolalar with every place it can be opened from. */
export default function ProjectLinksCard({ project }: { project: Project }) {
  const { t, pick } = useLanguage()
  const { links } = project
  if (!links) return null

  // A released app comes first, then the web build. A closed test needs steps, so
  // it follows the web build that anyone can open right away.
  const main = present([
    { href: project.app, label: t.links.play },
    { href: project.live, label: t.links.web },
  ])
  const extra = present([
    { href: project.video, label: t.projects.video },
    { href: project.demo, label: t.links.demo },
    { href: project.telegramBot, label: t.links.bot },
  ])

  return (
    <article className="glass flex flex-col rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h4 className="font-display text-xl font-semibold text-ink">{project.title}</h4>
        {links.badge && (
          <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{pick(links.badge)}</span>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{pick(links.brief)}</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {main.map((target, index) => (
          <TargetLink key={target.href} target={target} primary={index === 0} />
        ))}
        {project.closedTest && <TestGuide test={project.closedTest} />}
        {extra.map((target, index) => (
          <TargetLink key={target.href} target={target} primary={main.length === 0 && index === 0} />
        ))}
        {project.noIos && <span className="px-2 text-sm text-muted">{t.links.noIos}</span>}
      </div>
    </article>
  )
}
