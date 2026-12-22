import { createContext, use, useMemo } from 'react'
import type { ReactNode } from 'react'
import type { Lang, Localized } from '@/types'
import { uz } from './uz'
import type { Dictionary } from './uz'
import { en } from './en'
import { ru } from './ru'

export const dictionaries: Record<Lang, Dictionary> = { uz, en, ru }

interface LanguageValue {
  lang: Lang
  t: Dictionary
  /** Pick the current language out of a `Localized` value from content.ts. */
  pick: (value: Localized) => string
}

const LanguageContext = createContext<LanguageValue | null>(null)

/**
 * The language comes from the URL (/ is Uzbek, /en/... English), so the
 * prerendered HTML and the running app always agree. Switching language is a
 * navigation, see LanguageToggle.
 */
export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      t: dictionaries[lang],
      pick: (localized: Localized) => localized[lang],
    }),
    [lang],
  )

  return <LanguageContext value={value}>{children}</LanguageContext>
}

export function useLanguage(): LanguageValue {
  const ctx = use(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}
