'use client'

import { useEffect, useRef, useState } from 'react'

import { usePrefersReducedMotion } from '@/lib/motion/reduced'
import { scrambleFrame } from '@/lib/motion/scramble'
import { cn } from '@/lib/utils'

/**
 * Magic UI Hyper Text, rewritten for inline link labels: the letters scramble
 * and resolve left to right when the enclosing link is hovered (mouse or pen)
 * or gets keyboard focus. Never on mount, never on touch, never under reduced
 * motion. The scramble is an overlay on an invisible copy of the label, so a
 * proportional font can churn without the link changing width.
 */
export function HyperText({
  children,
  className,
  duration = 600,
}: {
  children: string
  className?: string
  /** Milliseconds from the first scrambled frame to the resolved label. */
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [text, setText] = useState(children)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const host = ref.current
    // The link is the hover target, not just the glyphs inside it.
    const trigger = host?.closest<HTMLElement>('a, button') ?? host
    if (!trigger || reduced) return

    let frame = 0
    const run = () => {
      if (frame) return // already resolving; a re-hover mid-run would restart the churn
      const start = performance.now()
      const tick = (now: number) => {
        const progress = (now - start) / duration
        setText(scrambleFrame(children, progress))
        frame = progress < 1 ? requestAnimationFrame(tick) : 0
      }
      frame = requestAnimationFrame(tick)
    }
    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') run()
    }
    const onFocus = () => {
      if (trigger.matches(':focus-visible')) run()
    }

    trigger.addEventListener('pointerenter', onPointerEnter)
    trigger.addEventListener('focus', onFocus)
    return () => {
      trigger.removeEventListener('pointerenter', onPointerEnter)
      trigger.removeEventListener('focus', onFocus)
      cancelAnimationFrame(frame)
      setText(children)
    }
  }, [children, duration, reduced])

  return (
    <span ref={ref} className={cn('relative inline-block whitespace-nowrap', className)}>
      {/* one readable label; the churning letters stay out of the accessibility tree */}
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="invisible">
        {children}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {text}
      </span>
    </span>
  )
}
