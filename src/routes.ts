import type { Lang } from '@/types'

/**
 * Every page has its own URL. Uzbek lives at the root, other languages under a
 * prefix (/en/..., /ru/...). Paths are plain data so the prerender script, the tests
 * and the navbar all agree without importing any page code.
 */
export const LANGS = ['uz', 'en', 'ru'] as const satisfies readonly Lang[]

export const PAGES = ['home', 'about', 'projects', 'skills', 'experience', 'contact', 'links', 'lab'] as const
export type Page = (typeof PAGES)[number]

/** Pages that live inside the portfolio layout (navbar, footer). */
export const SECTION_PAGES = ['home', 'about', 'projects', 'skills', 'experience', 'contact', 'links'] as const
export type SectionPage = (typeof SECTION_PAGES)[number]

export const SITE_URL = 'https://abdulmajid.uz'

const PREFIX: Record<Lang, string> = { uz: '', en: '/en', ru: '/ru' }

const SLUGS: Record<Lang, Record<Page, string>> = {
  uz: {
    home: '',
    about: 'haqimda',
    projects: 'loyihalar',
    skills: 'konikmalar',
    experience: 'tajriba',
    contact: 'boglanish',
    links: 'havolalar',
    lab: '3d-lab',
  },
  en: {
    home: '',
    about: 'about',
    projects: 'projects',
    skills: 'skills',
    experience: 'experience',
    contact: 'contact',
    links: 'links',
    lab: '3d-lab',
  },
  ru: {
    home: '',
    about: 'about',
    projects: 'projects',
    skills: 'skills',
    experience: 'experience',
    contact: 'contact',
    links: 'links',
    lab: '3d-lab',
  },
}

export function pathFor(page: Page, lang: Lang): string {
  const slug = SLUGS[lang][page]
  const path = `${PREFIX[lang]}${slug ? `/${slug}` : ''}`
  return path === '' ? '/' : path
}

export interface RouteEntry {
  page: Page
  lang: Lang
  path: string
}

export const ALL_ROUTES: readonly RouteEntry[] = LANGS.flatMap((lang) =>
  PAGES.map((page) => ({ page, lang, path: pathFor(page, lang) })),
)

const normalize = (pathname: string): string => {
  const trimmed = pathname.replace(/\/+$/, '').toLowerCase()
  return trimmed === '' ? '/' : trimmed
}

export function matchRoute(pathname: string): RouteEntry | null {
  const path = normalize(pathname)
  return ALL_ROUTES.find((route) => route.path === path) ?? null
}

/** Language a path belongs to, also for unknown paths under a prefix. */
export function langFromPath(pathname: string): Lang {
  const path = normalize(pathname)
  return LANGS.find((lang) => PREFIX[lang] && (path === PREFIX[lang] || path.startsWith(`${PREFIX[lang]}/`))) ?? 'uz'
}

/**
 * Old one-page URLs. Firebase answers them with a 301 (firebase.json); the app
 * repeats the mapping so the dev server and stale links behave the same.
 */
export const LEGACY_PATHS: Readonly<Record<string, string>> = {
  '/ocean': pathFor('lab', 'uz'),
  '/about': pathFor('about', 'uz'),
  '/projects': pathFor('projects', 'uz'),
  '/skills': pathFor('skills', 'uz'),
  '/experience': pathFor('experience', 'uz'),
  '/contact': pathFor('contact', 'uz'),
  '/links': pathFor('links', 'uz'),
}

/** Id of the contact half of the links page: `/links#aloqa`. Projects use their own id. */
export const CONTACT_ANCHOR = 'aloqa'

/** `/#contact` style links from the one-page site. */
export function pageFromLegacyHash(hash: string): SectionPage | null {
  const id = hash.replace(/^#/, '').toLowerCase()
  return SECTION_PAGES.find((page) => page !== 'home' && page === id) ?? null
}
