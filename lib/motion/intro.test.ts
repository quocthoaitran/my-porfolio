import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  GREETINGS,
  INTRO_TOTAL_MS,
  isIntroDone,
  markIntroDone,
  resetIntroForTest,
  shouldShowPreloader,
  subscribeIntro,
} from './intro'

describe('shouldShowPreloader', () => {
  const base = { reduced: false, seen: false, pathname: '/' }

  it('shows on a first visit to the home page', () => {
    expect(shouldShowPreloader(base)).toBe(true)
  })

  it('never shows under reduced motion', () => {
    expect(shouldShowPreloader({ ...base, reduced: true })).toBe(false)
  })

  it('shows once per session', () => {
    expect(shouldShowPreloader({ ...base, seen: true })).toBe(false)
  })

  it('only shows on the home page', () => {
    expect(shouldShowPreloader({ ...base, pathname: '/privacy' })).toBe(false)
  })
})

describe('intro timing', () => {
  // cut from five greetings / 1.6s by the Lighthouse gate (spec fallback 1)
  it('cycles three greetings and wipes within 0.9s', () => {
    expect(GREETINGS.length).toBe(3)
    expect(INTRO_TOTAL_MS).toBeLessThanOrEqual(900)
  })
})

describe('intro store', () => {
  afterEach(() => resetIntroForTest(true))

  it('can start pending', () => {
    resetIntroForTest(false)
    expect(isIntroDone()).toBe(false)
  })

  it('notifies subscribers once when the intro ends', () => {
    resetIntroForTest(false)
    const cb = vi.fn()
    subscribeIntro(cb)
    markIntroDone()
    expect(isIntroDone()).toBe(true)
    expect(cb).toHaveBeenCalledTimes(1)
    markIntroDone()
    expect(cb).toHaveBeenCalledTimes(1)
  })

  it('stops notifying after unsubscribe', () => {
    resetIntroForTest(false)
    const cb = vi.fn()
    const unsubscribe = subscribeIntro(cb)
    unsubscribe()
    markIntroDone()
    expect(cb).not.toHaveBeenCalled()
  })
})
