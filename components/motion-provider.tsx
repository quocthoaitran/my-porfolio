'use client'

import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import { usePathname } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'
import { isSiteRoute } from '@/lib/motion/site'
import { SiteMotion } from './site-motion'

/**
 * App-wide motion settings, the scroll progress bar and the liquid-glass
 * ambience (background light + pointer specular).
 *
 * `reducedMotion="user"` makes every animation in the tree respect the OS
 * setting, so individual components do not each have to check.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const site = isSiteRoute(pathname)

  return (
    <MotionConfig reducedMotion="user">
      {site && (
        <>
          <Ambient />
          <GlassSpecular />
          <ScrollProgress />
        </>
      )}
      <SiteMotion>{children}</SiteMotion>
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
      // scroll-bound style is out of MotionConfig's reach; CSS hides it under reduced motion, same tree
      className="fixed inset-x-0 top-0 z-110 h-[2px] origin-left bg-ember motion-reduce:hidden"
    />
  )
}

/** Two slow light pools behind everything; glass surfaces frost them. */
function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="orb-a animate-drift-a" />
      <span className="orb-b animate-drift-b" />
    </div>
  )
}

/**
 * Moves the specular highlight on whichever `.panel` sits under the pointer.
 * One delegated listener for the whole page, writes CSS variables inside a
 * rAF, never touches React state. Mouse only; skipped under reduced motion.
 */
function GlassSpecular() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let last: PointerEvent | null = null

    function paint() {
      frame = 0
      if (!last) return
      const target = (last.target as Element | null)?.closest?.<HTMLElement>('.panel')
      if (!target) return
      const r = target.getBoundingClientRect()
      target.style.setProperty('--mx', `${last.clientX - r.left}px`)
      target.style.setProperty('--my', `${last.clientY - r.top}px`)
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return
      last = e
      if (!frame) frame = requestAnimationFrame(paint)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return null
}
