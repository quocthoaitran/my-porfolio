'use client'

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import type { ComponentPropsWithoutRef, PointerEvent } from 'react'

const PULL = 0.28

/**
 * An anchor that leans toward the pointer. Position lives in motion values,
 * so the pull never re-renders React — it runs entirely on the compositor.
 */
export function MagneticLink({ children, className, ...rest }: ComponentPropsWithoutRef<typeof motion.a>) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 100, damping: 20, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 100, damping: 20, mass: 0.6 })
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
      whileTap={{ scale: 0.97 }}
      {...rest}
    >
      <motion.span className="inline-flex items-center gap-2" style={{ x: lx, y: ly }}>
        {children}
      </motion.span>
    </motion.a>
  )
}
