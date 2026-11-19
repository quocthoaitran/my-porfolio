import { describe, expect, it } from 'vitest'
import { isSiteRoute, NAV_OFFSET } from './site'

describe('isSiteRoute', () => {
  it('is true for site pages', () => {
    expect(isSiteRoute('/')).toBe(true)
    expect(isSiteRoute('/privacy')).toBe(true)
    expect(isSiteRoute('/studios')).toBe(true)
  })

  it('is false for the Sanity Studio', () => {
    expect(isSiteRoute('/studio')).toBe(false)
    expect(isSiteRoute('/studio/desk/x')).toBe(false)
  })

  it('exposes the navbar offset', () => {
    expect(NAV_OFFSET).toBe(88)
  })
})
