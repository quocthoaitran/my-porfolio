'use client'

import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from 'motion/react'
import { Children, useEffect, useRef, useState, type ReactNode } from 'react'

import { NAV_OFFSET } from '@/lib/motion/site'
import { STACK_PEEK, stackPinTop, stackTargetScale } from '@/lib/motion/stack'

import { Reveal } from './motion'
import { useMediaQuery } from './scroll-motion'
import { usePrefersReducedMotion } from '@/lib/motion/reduced'

const DIM = 0.85

/**
 * Featured projects as a sticky card stack: on desktop each card pins under
 * the navbar and the next slides up over it while the ones beneath shrink and
 * dim. The cards are siblings in one container, so the whole pile releases
 * together when the container ends.
 *
 * The element tree is the same in every mode (the server cannot know the
 * viewport or the motion preference). Pinning comes from CSS (`lg:` +
 * `motion-safe:`), and the scale/dim values stay neutral below 1024px and under
 * reduced motion, so mobile and reduced motion get a plain list with blur-fade
 * reveals.
 */
export function ProjectStack({ children }: { children: ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const cards = Children.toArray(children)

  return (
    <div ref={ref} className="mt-16 flex flex-col gap-[clamp(4.5rem,9vw,8rem)] md:mt-24">
      {cards.map((card, i) => (
        <StackCard key={i} index={i} total={cards.length} progress={scrollYProgress}>
          {card}
        </StackCard>
      ))}
    </div>
  )
}

export function StackCard({
  index,
  total,
  progress,
  children,
}: {
  index: number
  total: number
  progress: MotionValue<number>
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const wide = useMediaQuery('(min-width: 1024px)')
  // server and first client render use the plain offset; the measured one
  // (lower for a card taller than the room) arrives after mount
  const [pinTop, setPinTop] = useState(NAV_OFFSET + index * STACK_PEEK)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // offsetHeight ignores the scale transform, so shrinking never feeds back
    const measure = () => setPinTop(stackPinTop(index, el.offsetHeight, window.innerHeight))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [index])

  const still = reduced || !wide
  // nothing ever covers the last card, so it keeps full size and brightness
  const last = index === total - 1

  const range = [index / total, 1]
  const scale = useTransform(progress, range, [1, stackTargetScale(index, total)])
  // `none` rather than brightness(1) once undimmed: a filter makes an element
  // a backdrop root for what is inside it, which would flatten nested glass
  const brightness = useTransform(progress, range, [1, last ? 1 : DIM])
  const filter = useTransform(brightness, (b) => (b >= 0.999 ? 'none' : `brightness(${b})`))

  // the pin offset is a variable so the media-gated class can apply it;
  // outside that query nothing reads it
  const top = { '--stack-top': `${pinTop}px` } as MotionStyle

  return (
    <motion.div
      ref={ref}
      className="origin-top lg:motion-safe:sticky lg:motion-safe:top-(--stack-top)"
      style={{ ...top, scale: still ? 1 : scale }}
    >
      <Reveal>
        {/* The dim sits on the panel itself: a filter on any ancestor would cut
            the panel's own backdrop blur. Near-opaque fill: at the usual glass
            tint the card beneath bleeds through behind this card's copy. */}
        <motion.div
          className="panel bg-[color-mix(in_srgb,var(--bg)_90%,transparent)]"
          style={{ filter: still ? 'none' : filter }}
        >
          {children}
        </motion.div>
      </Reveal>
    </motion.div>
  )
}
