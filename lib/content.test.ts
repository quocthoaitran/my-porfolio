import { describe, expect, it } from 'vitest'
import { mergeSettings } from './content'
import { fallbackSettings } from './fallback-content'
import type { SiteSettings } from './types'

describe('mergeSettings', () => {
  it('uses the seed settings, alternates included, when the CMS has no document', () => {
    expect(mergeSettings(null, fallbackSettings)).toEqual(fallbackSettings)
    expect(mergeSettings(null, fallbackSettings).headlineAccentAlternates).toEqual([
      'booking SaaS',
      'credit platforms',
      'micro-frontends',
    ])
  })

  it('keeps the seed alternates when the CMS has no accent of its own', () => {
    const merged = mergeSettings({ name: 'CMS name', headlineAccent: null } as unknown as Partial<SiteSettings>, fallbackSettings)
    expect(merged.name).toBe('CMS name')
    expect(merged.headlineAccentAlternates).toEqual(fallbackSettings.headlineAccentAlternates)
  })

  it('stops rotation when the CMS sets an accent but no alternates', () => {
    // GROQ returns null for a field that was never set, and Sanity unsets cleared arrays
    const absent = { headlineAccent: 'design systems', headlineAccentAlternates: null } as unknown as Partial<SiteSettings>
    expect(mergeSettings(absent, fallbackSettings).headlineAccentAlternates).toEqual([])
    expect(mergeSettings(absent, fallbackSettings).headlineAccent).toBe('design systems')

    const empty = { headlineAccent: 'design systems', headlineAccentAlternates: [] }
    expect(mergeSettings(empty, fallbackSettings).headlineAccentAlternates).toEqual([])
  })

  it('uses the CMS alternates when it has its own', () => {
    const cms = { headlineAccent: 'design systems', headlineAccentAlternates: ['dashboards', 'checkouts'] }
    expect(mergeSettings(cms, fallbackSettings).headlineAccentAlternates).toEqual(['dashboards', 'checkouts'])
  })

  it('keeps fallback values for empty CMS fields', () => {
    const merged = mergeSettings({ intro: '', stats: [], role: null } as unknown as Partial<SiteSettings>, fallbackSettings)
    expect(merged.intro).toBe(fallbackSettings.intro)
    expect(merged.stats).toEqual(fallbackSettings.stats)
    expect(merged.role).toBe(fallbackSettings.role)
  })
})
