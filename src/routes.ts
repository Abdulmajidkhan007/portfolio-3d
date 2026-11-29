/**
 * The site has no router: one page plus the 3D Lab. Paths live here so the
 * navbar can link to the lab without importing any of it.
 */
export const OCEAN_PATH = '/ocean'

export const isOceanPath = (pathname: string): boolean =>
  pathname.replace(/\/+$/, '') === OCEAN_PATH

/** Section a deep link points at: `/contact` (shareable short link) or `#contact`. */
export const SECTION_PATHS = ['about', 'projects', 'skills', 'experience', 'contact'] as const
export type SectionPath = (typeof SECTION_PATHS)[number]

export function sectionFromLocation(pathname: string, hash: string): SectionPath | null {
  const fromPath = pathname.replace(/^\/+|\/+$/g, '').toLowerCase()
  const fromHash = hash.replace(/^#/, '').toLowerCase()
  const match = (value: string) => SECTION_PATHS.find((id) => id === value) ?? null
  return match(fromPath) ?? match(fromHash)
}
