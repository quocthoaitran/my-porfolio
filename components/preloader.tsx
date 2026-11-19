'use client'

import { useLenis } from 'lenis/react'
import { motion } from 'motion/react'
import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import {
  ACTIVE_CLASS,
  GREETING_MS,
  GREETINGS,
  INTRO_SAFETY_MS,
  isIntroDone,
  markIntroDone,
  PENDING_CLASS,
  SEEN_KEY,
  shouldShowPreloader,
  WIPE_AT_MS,
  WIPE_MS,
} from '@/lib/motion/intro'

type Phase = 'off' | 'greet' | 'wipe'

const OPEN = 'inset(0% 0% 0% 0%)'
const CLOSED = 'inset(0% 0% 100% 0%)'

function readSeen(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    // no storage means no way to show it only once, so do not show it at all
    return true
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {}
}

/**
 * Greetings over a full-screen panel, then the panel wipes up and the hero
 * stagger plays. Decided in an effect, so the SSR markup never contains it;
 * until it mounts, the `html.intro-pending` CSS cover stands in for it.
 */
export function Preloader() {
  const [phase, setPhase] = useState<Phase>('off')
  const [index, setIndex] = useState(0)
  const lenis = useLenis()
  const active = phase !== 'off'

  const finish = useCallback(() => {
    markSeen()
    document.documentElement.classList.remove(PENDING_CLASS)
    markIntroDone()
    setPhase('off')
  }, [])

  // Decide once per document load. Seen is written in `finish`, not here, so
  // a dev StrictMode re-run of this effect reaches the same decision.
  useEffect(() => {
    const show =
      !isIntroDone() &&
      // the CSS cover gives up at 2.5s; never drop a panel back over a page that is already showing
      performance.now() < INTRO_SAFETY_MS &&
      shouldShowPreloader({
        reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        seen: readSeen(),
        pathname: window.location.pathname,
      })

    if (!show) {
      document.documentElement.classList.remove(PENDING_CLASS)
      markIntroDone()
      return
    }

    setPhase('greet')
    // whatever happens to the timers or the wipe, the hero is released
    const safety = window.setTimeout(finish, INTRO_SAFETY_MS)
    return () => window.clearTimeout(safety)
  }, [finish])

  // The panel is in the DOM now; drop the CSS cover before the next paint.
  // ACTIVE_CLASS keeps the scrollbar while Lenis is stopped (see globals.css).
  useLayoutEffect(() => {
    if (!active) return
    const root = document.documentElement
    root.classList.remove(PENDING_CLASS)
    root.classList.add(ACTIVE_CLASS)
    return () => root.classList.remove(ACTIVE_CLASS)
  }, [active])

  useEffect(() => {
    if (phase !== 'greet') return
    const timers = GREETINGS.slice(1).map((_, i) => window.setTimeout(() => setIndex(i + 1), (i + 1) * GREETING_MS))
    timers.push(window.setTimeout(() => setPhase('wipe'), WIPE_AT_MS))
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [phase])

  // no wheel/touch scrolling while the panel is up (Lenis swallows the events)
  useEffect(() => {
    if (!lenis || !active) return
    lenis.stop()
    return () => lenis.start()
  }, [lenis, active])

  if (!active) return null

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-150 grid place-items-center bg-(--strong)"
      initial={{ clipPath: OPEN }}
      animate={{ clipPath: phase === 'wipe' ? CLOSED : OPEN }}
      transition={{ duration: WIPE_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={(def) => {
        if (typeof def === 'object' && 'clipPath' in def && def.clipPath === CLOSED) finish()
      }}
    >
      <motion.p
        key={index}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-4 text-4xl font-semibold tracking-tighter text-(--bg) md:text-6xl"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-ember md:h-3 md:w-3" />
        {GREETINGS[index]}
      </motion.p>
    </motion.div>
  )
}
