import { Link, useLocation } from 'react-router'
import { useLanguage } from '@/i18n/LanguageContext'
import { cn } from '@/utils/cn'
import { LANGS, matchRoute, pathFor } from '@/routes'

/** Segmented UZ / EN / RU switch with a sliding neon indicator. Each option links to the same page in that language. */
export default function LanguageToggle({ className }: { className?: string }) {
  const { lang, t } = useLanguage()
  const page = matchRoute(useLocation().pathname)?.page ?? 'home'

  return (
    <div
      role="group"
      aria-label={t.nav.switchLanguage}
      className={cn(
        'relative flex items-center rounded-full border border-line bg-bg-soft p-0.5',
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute top-0.5 bottom-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-full bg-gradient-to-r from-neon/25 to-cyan/25 ring-1 ring-neon/40 transition-transform duration-300 ease-out"
        style={{ transform: `translateX(${LANGS.indexOf(lang) * 100}%)` }}
      />
      {LANGS.map((option) => (
        <Link
          key={option}
          to={pathFor(page, option)}
          hrefLang={option}
          aria-current={lang === option ? 'true' : undefined}
          className={cn(
            'relative z-10 w-10 rounded-full py-1 text-center font-mono text-[11px] tracking-widest uppercase transition-colors',
            lang === option ? 'text-neon' : 'text-muted hover:text-ink',
          )}
        >
          {option}
        </Link>
      ))}
    </div>
  )
}
