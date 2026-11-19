'use client'

import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useCallback, useRef, useSyncExternalStore, type ReactNode } from 'react'

import { usePrefersReducedMotion } from '@/lib/motion/reduced'

/**
 * Scroll-linked motion: values follow the scroll position instead of playing once.
 *
 * MotionConfig's `reducedMotion` does not reach values bound through `style`,
 * so every component here checks `usePrefersReducedMotion()` and renders static.
 */

/** Live media query match. False on the server and during hydration, so the first client render matches. */
export function useMediaQuery(query: string) {
  // stable per query: a new subscribe function each render would make React resubscribe every render
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
}

/**
 * Hero hand-off as the page scrolls away: the text leaves faster than the
 * scroll, the stage lags behind it. Desktop only — on mobile the stage sits
 * below the text and is still being read while the hero scrolls.
 */
export function HeroExit({
  children,
  className,
  layer,
}: {
  children: ReactNode
  className?: string
  layer: 'text' | 'stage'
}) {
  const reduced = usePrefersReducedMotion()
  const wide = useMediaQuery('(min-width: 1024px)')
  const { scrollY } = useScroll()
  const stage = layer === 'stage'

  const y = useTransform(scrollY, [0, 640], [0, stage ? 96 : -48])
  const opacity = useTransform(scrollY, [0, stage ? 640 : 480], [1, stage ? 0.35 : 0])
  const scale = useTransform(scrollY, [0, 640], [1, stage ? 0.94 : 1])

  return (
    <motion.div className={className} style={reduced || !wide ? { y: 0, opacity: 1, scale: 1 } : { y, opacity, scale }}>
      {children}
    </motion.div>
  )
}

/**
 * Lets content drift up inside a clipping frame as it scrolls out. It holds
 * top-aligned until just past the middle of the viewport, so the top of a
 * screenshot is never cropped while it is being read. Make the layer taller
 * than the frame by at least `shift`.
 */
export function ParallaxLayer({
  children,
  className,
  shift = 7,
}: {
  children: ReactNode
  className?: string
  /** Percent of the layer's own height travelled upward. */
  shift?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0.4, 1], ['0%', `-${shift}%`])

  return (
    <motion.div ref={ref} className={className} style={{ y: reduced ? 0 : y }}>
      {children}
    </motion.div>
  )
}

// The line on screen where the timeline rail "draws" to.
const RAIL_LINE = ['start 60%', 'end 60%'] as const

/** Timeline wrapper: a hairline rail with an ember fill drawn by scroll. */
export function TimelineRail({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: [...RAIL_LINE] })

  return (
    <div ref={ref} className={`relative ${className ?? ''}`}>
      <span aria-hidden="true" className="absolute bottom-2 left-1.25 top-2 w-px bg-(--line-strong)" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: reduced ? 1 : scrollYProgress }}
        className="absolute bottom-2 left-1.25 top-2 w-px origin-top bg-ember"
      />
      {children}
    </div>
  )
}

/** Timeline marker that fills with ember once the rail reaches it. */
export function RailDot({ current = false }: { current?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: [...RAIL_LINE] })
  const scale = useSpring(scrollYProgress, { stiffness: 380, damping: 32 })

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`absolute left-0 top-1.5 h-2.75 w-2.75 rounded-full border-2 ${
        current ? 'border-ember bg-ember shadow-[0_0_0_5px_var(--ember-soft)]' : 'border-(--line-strong) bg-(--bg)'
      }`}
    >
      {!current && (
        <motion.span style={{ scale: reduced ? 0 : scale }} className="absolute -inset-0.5 rounded-full bg-ember" />
      )}
    </span>
  )
}

/** Grows into place as it enters: scale up while the corners tighten. */
export function SlabEnter({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 35%'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1])
  const borderRadius = useTransform(scrollYProgress, [0, 1], [72, 40])

  return (
    // Static values, not `undefined`: dropping the style would leave the SSR'd
    // start state (scale 0.92) stuck on the element once reduced motion resolves.
    <motion.div
      ref={ref}
      className={className}
      style={{ scale: reduced ? 1 : scale, borderRadius: reduced ? 40 : borderRadius }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Headline that grows into place as its section enters: scale up from 85%
 * while drifting in from the left. Tracking stays put; letter-spacing would
 * reflow the text on every frame, a transform does not.
 */
export function ScrollScaleText({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 30%'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1])
  const x = useTransform(scrollYProgress, [0, 1], ['-4%', '0%'])

  return (
    <motion.div
      ref={ref}
      className={`origin-left ${className ?? ''}`}
      // static values, not `undefined`, for the same reason as SlabEnter
      style={{ scale: reduced ? 1 : scale, x: reduced ? 0 : x }}
    >
      {children}
    </motion.div>
  )
}
