'use client'

import { motion, useReducedMotion, type Transition, type Variants } from 'motion/react'
import { Children, Fragment, isValidElement, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react'
import { useIntroDone } from '@/lib/motion/intro'

/**
 * Motion primitives for the whole site.
 *
 *   entry   blur fade: opacity + translateY 12px + blur 8px -> 0, 600ms expo-out
 *   stagger 90ms between items
 *   physics spring, stiffness 100 / damping 20 (all interactive elements)
 *   liquid  underdamped spring for glass that moves between positions, so it
 *           overshoots a touch and settles like a droplet
 *   mask    words rise from behind their own baseline (section titles)
 *   frame   clip-path inset opens to full size (project media)
 *
 * Sections stay server components; they pass children into these wrappers.
 */

export const SPRING: Transition = { type: 'spring', stiffness: 100, damping: 20 }
export const SNAPPY: Transition = { type: 'spring', stiffness: 380, damping: 32 }
export const LIQUID: Transition = { type: 'spring', stiffness: 320, damping: 22, mass: 0.9 }

const VIEWPORT = { once: true, margin: '0px 0px -60px 0px' } as const

export const blurFade: Variants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(8px)' },
  // a lingering filter makes the element a backdrop root, which would starve glass blur inside it
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    transitionEnd: { filter: 'none' },
  },
}

// Reduced motion: same hidden/show states, zero duration. The element tree and
// props stay identical to the server render (the server cannot know the
// preference), only the non-DOM transition differs, so hydration never mismatches.
const blurFadeInstant: Variants = {
  hidden: blurFade.hidden,
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0 }, transitionEnd: { filter: 'none' } },
}

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

type RevealProps<T extends ElementType> = {
  children: ReactNode
  as?: T
  className?: string
  /** Seconds of delay before this element animates in. */
  delay?: number
  id?: string
} & Omit<ComponentPropsWithoutRef<T>, 'children' | 'className' | 'id'>

/** Blur fade + rise as the element scrolls into view, once. */
export function Reveal<T extends ElementType = 'div'>({
  children,
  as,
  className,
  delay = 0,
  id,
  ...rest
}: RevealProps<T>) {
  const reduced = useReducedMotion()
  const Tag = (motion[(as ?? 'div') as 'div'] ?? motion.div) as typeof motion.div

  return (
    <Tag
      id={id}
      className={className}
      initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
      viewport={VIEWPORT}
      transition={reduced ? { duration: 0 } : { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Parent that cascades its <StaggerItem> children. Both must sit in this tree. */
export function Stagger<T extends ElementType = 'div'>({
  children,
  as,
  className,
  id,
  immediate = false,
  waitForIntro = false,
}: {
  children: ReactNode
  as?: T
  className?: string
  id?: string
  /** Animate on mount instead of on scroll — for above-the-fold content. */
  immediate?: boolean
  /** With `immediate`: hold the hidden state until the intro preloader has wiped away. */
  waitForIntro?: boolean
}) {
  const introDone = useIntroDone()
  const Tag = (motion[(as ?? 'div') as 'div'] ?? motion.div) as typeof motion.div
  // only the non-DOM `animate` target depends on the intro, so the markup matches the server
  const ready = !waitForIntro || introDone
  return (
    <Tag
      id={id}
      className={className}
      variants={staggerParent}
      initial="hidden"
      {...(immediate ? { animate: ready ? 'show' : 'hidden' } : { whileInView: 'show', viewport: VIEWPORT })}
    >
      {children}
    </Tag>
  )
}

export function StaggerItem<T extends ElementType = 'div'>({
  children,
  as,
  className,
}: {
  children: ReactNode
  as?: T
  className?: string
}) {
  const reduced = useReducedMotion()
  const Tag = (motion[(as ?? 'div') as 'div'] ?? motion.div) as typeof motion.div
  return (
    <Tag className={className} variants={reduced ? blurFadeInstant : blurFade}>
      {children}
    </Tag>
  )
}

/**
 * Splits a title into word units. Whitespace separates units; an element glued
 * to a word (the ember period after a title) rides with that word so the line
 * can never break between them.
 */
function wordUnits(children: ReactNode): ReactNode[][] {
  const units: ReactNode[][] = [[]]
  const walk = (node: ReactNode) => {
    if (typeof node === 'string' || typeof node === 'number') {
      for (const part of String(node).split(/(\s+)/)) {
        if (!part) continue
        if (/^\s+$/.test(part)) {
          if (units[units.length - 1].length) units.push([])
        } else {
          units[units.length - 1].push(part)
        }
      }
    } else if (isValidElement<{ children?: ReactNode }>(node) && node.type === Fragment) {
      Children.forEach(node.props.children, walk)
    } else if (node != null && typeof node !== 'boolean') {
      units[units.length - 1].push(node)
    }
  }
  Children.forEach(children, walk)
  return units.filter((unit) => unit.length > 0)
}

const wordRise: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

const wordRiseInstant: Variants = { hidden: wordRise.hidden, show: { y: '0%', transition: { duration: 0 } } }

/** Each word rises from behind its own baseline, staggered, once. Put it inside the heading. */
export function MaskText({ children }: { children: ReactNode }) {
  // same tree under reduced motion (only the non-DOM variants differ) so hydration matches the server
  const reduced = useReducedMotion()

  return (
    <motion.span
      className="block"
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ show: { transition: { staggerChildren: 0.04 } } }}
    >
      {wordUnits(children).map((unit, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          {/* clip only the bottom edge, padded for descenders, so tight tracking never shaves glyphs */}
          <span className="-mb-[0.12em] inline-block pb-[0.12em] align-top [clip-path:inset(-0.5em_-0.25em_0_-0.25em)]">
            <motion.span className="inline-block" variants={reduced ? wordRiseInstant : wordRise}>
              {unit.map((node, j) => (
                <Fragment key={j}>{node}</Fragment>
              ))}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </motion.span>
  )
}

/**
 * Opens from a cropped inset to full size, once. `anchor` is the edge that
 * stays put — the frame grows away from it.
 */
export function FrameReveal({
  children,
  className,
  anchor = 'left',
}: {
  children: ReactNode
  className?: string
  anchor?: 'left' | 'right'
}) {
  const reduced = useReducedMotion()
  // clip-path is not a transform, so MotionConfig would still play it; reduced
  // motion zeroes the duration but keeps the tree identical to the server render
  const from = anchor === 'left' ? 'inset(6% 18% 6% 0% round 2.5rem)' : 'inset(6% 0% 6% 18% round 2.5rem)'
  return (
    <motion.div
      className={className}
      initial={{ clipPath: from, opacity: 0.4 }}
      // a lingering clip-path makes this a backdrop root, which would starve the glass blur inside
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 2.5rem)', opacity: 1, transitionEnd: { clipPath: 'none' } }}
      viewport={VIEWPORT}
      transition={reduced ? { duration: 0 } : { duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
