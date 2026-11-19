'use client'

import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import type { PointerEvent, ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface MagicCardProps {
  children?: ReactNode
  className?: string
  /** Radius of the spotlight in px. */
  gradientSize?: number
  /** Soft fill that lights the surface under the pointer. */
  gradientColor?: string
  /** Core and falloff colours of the spotlight on the border ring. */
  gradientFrom?: string
  gradientTo?: string
}

/**
 * Pointer-following spotlight, restyled for the glass panels: it never paints
 * an opaque surface. The parent supplies the glass; this adds two pointer-lit
 * overlays (a soft surface wash and a 1px border ring). Mouse and pen only,
 * and only where hover exists, so touch never sees it. Values change, the
 * element tree does not, so server and client markup agree.
 */
export function MagicCard({
  children,
  className,
  gradientSize = 200,
  gradientColor = 'var(--ember-soft)',
  gradientFrom = 'var(--ember)',
  gradientTo = 'transparent',
}: MagicCardProps) {
  const mouseX = useMotionValue(-gradientSize)
  const mouseY = useMotionValue(-gradientSize)

  const surface = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientColor}, transparent 100%)`
  const ring = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientFrom}, ${gradientTo} 100%)`

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'touch') return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  function onLeave() {
    mouseX.set(-gradientSize)
    mouseY.set(-gradientSize)
  }

  return (
    <div className={cn('group relative rounded-[inherit]', className)} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div
        aria-hidden="true"
        style={{ background: surface }}
        className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100"
      />
      <motion.div
        aria-hidden="true"
        style={{
          background: ring,
          padding: 1,
          WebkitMask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
          mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
        }}
        className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100"
      />
      <div className="relative z-10 flex h-full flex-col rounded-[inherit]">{children}</div>
    </div>
  )
}
