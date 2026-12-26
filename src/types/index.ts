export type Lang = 'uz' | 'en' | 'ru'

/** A string that exists in both site languages. */
export type Localized = Record<Lang, string>

export type ProjectCategory = 'web' | '3d' | 'mobile' | 'tool'

/** Headings of the /havolalar page. */
export type LinkCategory = 'games' | 'apps' | 'services'

/** An app in closed testing: three steps, in this order, before it installs. */
export interface ClosedTest {
  group: string
  optIn: string
  install: string
}

export interface Project {
  id: string
  title: string
  description: Localized
  category: ProjectCategory
  tags: string[]
  /** Path under /public. Always committed, so it is the guaranteed baseline. */
  image: string
  /**
   * Richer artwork fetched at build time by scripts/fetch-assets.mjs. Preferred
   * when present; the card falls back to `image` if the file never arrived.
   */
  imageHd?: string
  /** Where the web build runs. */
  live?: string
  /** Where the mobile build can be installed from — store page or APK. */
  app?: string
  /** The app is in closed testing, so a plain store link would only show an error. */
  closedTest?: ClosedTest
  /** There is an Android app but no iOS one, and visitors ask. */
  noIos?: boolean
  /** Playable copy with sample data. */
  demo?: string
  telegramBot?: string
  /** Present on projects that get a card on /havolalar. */
  links?: { category: LinkCategory; brief: Localized; badge?: Localized }
  /** Trailer or demo video. */
  video?: string
  repo?: string
  /** Closed-source: the card shows a "Private" badge instead of a code link. */
  private?: boolean
  /** GitLab mirror of the public repo. */
  gitlab?: string
  /** Batafsil sahifa — profil reposidagi docs/<repo>.md (to'liq URL). */
  details?: string
  year: number
  featured?: boolean
  /**
   * What the project actually consists of (site, app, bot, admin panel…),
   * taken from its repo/README. One small badge per entry on the card.
   */
  kinds: Localized[]
}

export type SkillGroup = 'core' | 'threed' | 'tooling'

/** Which pill the skill lives under in the Skills section. */
export type SkillTab = 'skills' | 'tools'

export interface Skill {
  name: string
  group: SkillGroup
  tab: SkillTab
  /** Short label rendered inside the 3D sphere nodes. */
  short: string
  color: string
}

export interface ExperienceItem {
  id: string
  role: Localized
  company: string
  period: Localized
  description: Localized
  stack: string[]
}

export interface SocialLink {
  label: string
  /** null -> render `handle` as plain text rather than a link that goes nowhere. */
  href: string | null
  handle: string
}

export interface LinkItem {
  title: string
  href: string
  /** Short, readable form of the URL shown on the card. */
  label: string
  description?: Localized
  /** Shown in the footer too. */
  footer?: boolean
}

export interface LinkGroup {
  id: string
  title: Localized
  items: LinkItem[]
}

export interface SiteContent {
  profile: {
    name: string
    /** Used for the typewriter subtitle and SEO. */
    role: Localized
    location: Localized
    email: string
    phone?: string
    resume: string
    /** null -> render the 3D avatar. Set a path to render an image instead. */
    avatarImage: string | null
    /**
     * Build-time portrait (see scripts/fetch-assets.mjs). Used when
     * `avatarImage` is null; if the fetch failed, the 3D avatar renders.
     */
    avatarImageHd?: string
  }
  hero: {
    /** null -> render the particle field. Set a path to render a video instead. */
    videoSrc: string | null
    videoPoster: string | null
    /** Rotating strings for the typewriter. */
    typewriter: Record<Lang, string[]>
  }
  about: {
    bio: Record<Lang, string[]>
    stats: { value: string; label: Localized }[]
  }
  projects: Project[]
  skills: Skill[]
  experience: ExperienceItem[]
  socials: SocialLink[]
  contacts: LinkGroup[]
}
