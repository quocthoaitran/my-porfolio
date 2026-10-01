'use client'

import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import type { ReactNode } from 'react'

/**
 * App-wide motion settings plus the scroll progress bar.
 *
 * `reducedMotion="user"` makes every animation in the tree respect the OS
 * setting, so individual components do not each have to check.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      {children}
    </MotionConfig>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 20, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-110 h-[2px] origin-left bg-ember"
    />
  )
}
