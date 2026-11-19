'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import type { ComponentPropsWithoutRef, PointerEvent } from 'react'
import { usePrefersReducedMotion } from '@/lib/motion/reduced'

const PULL = 0.28
// light and underdamped: the pill wobbles back like a droplet, not a weight
const PULL_SPRING = { stiffness: 150, damping: 15, mass: 0.1 }
const PRESS_SPRING = { type: 'spring', stiffness: 400, damping: 25 } as const

/**
 * An anchor that leans toward the pointer. Position lives in motion values,
 * so the pull never re-renders React; it runs entirely on the compositor.
 */
export function MagneticLink({ children, className, ...rest }: ComponentPropsWithoutRef<typeof motion.a>) {
  const reduced = usePrefersReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, PULL_SPRING)
  const sy = useSpring(y, PULL_SPRING)
  // the label drifts a little further than the pill, which reads as depth
  const lx = useTransform(sx, (v) => v * 0.35)
  const ly = useTransform(sy, (v) => v * 0.35)

  function onMove(e: PointerEvent<HTMLAnchorElement>) {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * PULL)
    y.set((e.clientY - (r.top + r.height / 2)) * PULL)
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      className={className}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      // inline transform beats the CSS :active press, so the press lives here
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={PRESS_SPRING}
      {...rest}
    >
      <motion.span className="inline-flex items-center gap-2" style={{ x: lx, y: ly }}>
        {children}
      </motion.span>
    </motion.a>
  )
}
