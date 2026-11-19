import { useSyncExternalStore } from 'react'

/**
 * Intro preloader: greetings cycle over a full-screen panel, then the panel
 * wipes up and the hero stagger plays. Once per browser session, home page
 * only, never under reduced motion.
 */

// Three greetings, not five: the full 1.6s cycle cost the mobile Lighthouse
// gate (spec fallback 1, see docs/superpowers/plans/2026-11-19-motion-baseline.md).
export const GREETINGS = ['Hello', 'Xin chào', 'Bonjour'] as const
export const GREETING_MS = 180
export const WIPE_MS = 450
/**
 * The last greeting holds for half a beat before the wipe starts, so it stays
 * readable while the panel rises; the whole intro fits the 0.9s budget.
 */
export const WIPE_AT_MS = (GREETINGS.length - 1) * GREETING_MS + GREETING_MS / 2
export const INTRO_TOTAL_MS = WIPE_AT_MS + WIPE_MS
/** Past this, the hero is released no matter what the preloader is doing. */
export const INTRO_SAFETY_MS = 2500

export const SEEN_KEY = 'intro-seen'
/** Set on <html> by the inline init script; paints the pre-hydration cover. */
export const PENDING_CLASS = 'intro-pending'
/** Set on <html> while the preloader panel is up; keeps the scrollbar while Lenis is stopped. */
export const ACTIVE_CLASS = 'intro-active'

export function shouldShowPreloader({
  reduced,
  seen,
  pathname,
}: {
  reduced: boolean
  seen: boolean
  pathname: string
}): boolean {
  return !reduced && !seen && pathname === '/'
}

// The inline init script runs before any bundle, so the class is already
// settled when this module loads: no pending class means no preloader, and
// the hero may play straight away.
let done = typeof document === 'undefined' || !document.documentElement.classList.contains(PENDING_CLASS)
const listeners = new Set<() => void>()

export function isIntroDone(): boolean {
  return done
}

export function markIntroDone(): void {
  if (done) return
  done = true
  listeners.forEach((cb) => cb())
}

export function subscribeIntro(cb: () => void): () => void {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

/** Tests only. */
export function resetIntroForTest(value: boolean): void {
  done = value
  listeners.clear()
}

// Server (and hydration) snapshot is `true`: nothing on the server waits.
const serverSnapshot = () => true

export function useIntroDone(): boolean {
  return useSyncExternalStore(subscribeIntro, isIntroDone, serverSnapshot)
}
