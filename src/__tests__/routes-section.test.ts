import { describe, expect, it } from 'vitest'
import { sectionFromLocation } from '@/routes'

describe('sectionFromLocation', () => {
  it('reads the section from the path', () => {
    expect(sectionFromLocation('/contact', '')).toBe('contact')
    expect(sectionFromLocation('/contact/', '')).toBe('contact')
    expect(sectionFromLocation('/Projects', '')).toBe('projects')
  })
  it('falls back to the hash', () => {
    expect(sectionFromLocation('/', '#contact')).toBe('contact')
  })
  it('ignores unknown paths', () => {
    expect(sectionFromLocation('/', '')).toBeNull()
    expect(sectionFromLocation('/ocean', '')).toBeNull()
    expect(sectionFromLocation('/admin', '#x')).toBeNull()
  })
})
