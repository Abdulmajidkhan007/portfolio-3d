import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { describe, expect, it } from 'vitest'
import { ALL_ROUTES, LEGACY_PATHS, langFromPath, matchRoute, pageFromLegacyHash, pathFor } from '@/routes'

describe('routes', () => {
  it('puts Uzbek at the root and English under /en', () => {
    expect(pathFor('home', 'uz')).toBe('/')
    expect(pathFor('about', 'uz')).toBe('/haqimda')
    expect(pathFor('lab', 'uz')).toBe('/3d-lab')
    expect(pathFor('home', 'en')).toBe('/en')
    expect(pathFor('contact', 'en')).toBe('/en/contact')
  })

  it('gives every route a unique path', () => {
    const paths = ALL_ROUTES.map((route) => route.path)
    expect(new Set(paths).size).toBe(paths.length)
  })

  it('matches paths with or without a trailing slash', () => {
    expect(matchRoute('/loyihalar/')).toEqual({ page: 'projects', lang: 'uz', path: '/loyihalar' })
    expect(matchRoute('/en/skills')?.page).toBe('skills')
    expect(matchRoute('/admin')).toBeNull()
  })

  it('reads the language from the prefix', () => {
    expect(langFromPath('/en/nope')).toBe('en')
    expect(langFromPath('/english')).toBe('uz')
    expect(langFromPath('/tajriba')).toBe('uz')
  })

  it('sends old one-page links to real pages', () => {
    expect(LEGACY_PATHS['/ocean']).toBe('/3d-lab')
    expect(LEGACY_PATHS['/contact']).toBe('/boglanish')
    expect(pageFromLegacyHash('#projects')).toBe('projects')
    expect(pageFromLegacyHash('#home')).toBeNull()
    expect(pageFromLegacyHash('')).toBeNull()
  })
})

describe('sitemap and hosting', () => {
  const read = (relative: string) =>
    readFileSync(fileURLToPath(new URL(`../../${relative}`, import.meta.url)), 'utf8')
  const sitemap = read('public/sitemap.xml')
  const firebase = JSON.parse(read('firebase.json')) as {
    hosting: { redirects: { source: string; destination: string }[] }
  }

  it.each(ALL_ROUTES.map((route) => route.path))('sitemap lists %s', (path) => {
    expect(sitemap).toContain(`<loc>https://abdulmajid.uz${path === '/' ? '/' : path}</loc>`)
  })

  it.each(Object.entries(LEGACY_PATHS))('firebase.json redirects %s to %s', (from, to) => {
    expect(firebase.hosting.redirects).toContainEqual(expect.objectContaining({ source: from, destination: to }))
  })
})
