'use client'

import { motion, useReducedMotion, type Transition, type Variants } from 'motion/react'
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

/**
 * Motion primitives for the whole site.
 *
 *   entry   fade + translateY 20px -> 0, 700ms expo-out
 *   stagger 90ms between items
 *   physics spring, stiffness 100 / damping 20 (all interactive elements)
 *   liquid  underdamped spring for glass that moves between positions, so it
 *           overshoots a touch and settles like a droplet
 *
 * Sections stay server components; they pass children into these wrappers.
 */

export const SPRING: Transition = { type: 'spring', stiffness: 100, damping: 20 }
export const SNAPPY: Transition = { type: 'spring', stiffness: 380, damping: 32 }
export const LIQUID: Transition = { type: 'spring', stiffness: 320, damping: 22, mass: 0.9 }
export const EASE_OUT: Transition = { duration: 0.7, ease: [0.16, 1, 0.3, 1] }

const VIEWPORT = { once: true, margin: '0px 0px -60px 0px' } as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: EASE_OUT },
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

/** Fade + rise as the element scrolls into view, once. */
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

  if (reduced) {
    // typed as a plain HTML tag: R3F adds three.js elements to JSX.IntrinsicElements,
    // which collapses a bare ElementType's props to never
    const Plain = (as ?? 'div') as 'div'
    return (
      <Plain className={className} id={id} {...rest}>
        {children}
      </Plain>
    )
  }

  return (
    <Tag
      id={id}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ ...EASE_OUT, delay }}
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
}: {
  children: ReactNode
  as?: T
  className?: string
  id?: string
  /** Animate on mount instead of on scroll — for above-the-fold content. */
  immediate?: boolean
}) {
  const Tag = (motion[(as ?? 'div') as 'div'] ?? motion.div) as typeof motion.div
  return (
    <Tag
      id={id}
      className={className}
      variants={staggerParent}
      initial="hidden"
      {...(immediate ? { animate: 'show' } : { whileInView: 'show', viewport: VIEWPORT })}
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
  const Tag = (motion[(as ?? 'div') as 'div'] ?? motion.div) as typeof motion.div
  return (
    <Tag className={className} variants={fadeUp}>
      {children}
    </Tag>
  )
}
