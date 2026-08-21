'use client'

import { motion, useReducedMotion, type Transition, type Variants } from 'motion/react'
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

/**
 * Motion primitives for the whole site.
 *
 * Timings come from the Aurora design system:
 *   entry   fade + translateY 16px → 0, 480ms ease-out
 *   stagger 100ms between items
 *   hover   scale(1.03) + shadow lift, 200ms
 *   physics spring, stiffness 120 / damping 20
 *
 * Sections stay server components — they pass children into these wrappers.
 */

export const SPRING: Transition = { type: 'spring', stiffness: 120, damping: 20 }
export const EASE_OUT: Transition = { duration: 0.48, ease: [0.16, 1, 0.3, 1] }

const VIEWPORT = { once: true, margin: '0px 0px -40px 0px' } as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: EASE_OUT },
}

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

type RevealProps<T extends ElementType> = {
  children: ReactNode
  as?: T
  className?: string
  /** Seconds of delay before this element animates in. */
  delay?: number
  /** Adds the card hover: scale + lift on a spring, tactile press on tap. */
  hover?: boolean
  id?: string
} & Omit<ComponentPropsWithoutRef<T>, 'children' | 'className' | 'id'>

/**
 * Fade + rise as the element scrolls into view, once.
 * Same API the CSS/IntersectionObserver version had, so sections did not change.
 */
export function Reveal<T extends ElementType = 'div'>({
  children,
  as,
  className,
  delay = 0,
  hover = false,
  id,
  ...rest
}: RevealProps<T>) {
  const reduced = useReducedMotion()
  const Tag = (motion[(as ?? 'div') as 'div'] ?? motion.div) as typeof motion.div

  if (reduced) {
    const Plain = (as ?? 'div') as ElementType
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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ ...EASE_OUT, delay }}
      whileHover={hover ? { scale: 1.03, y: -2, transition: SPRING } : undefined}
      whileTap={hover ? { scale: 0.995, transition: SPRING } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Parent that cascades its <StaggerItem> children 100ms apart. */
export function Stagger({
  children,
  className,
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <motion.div
      id={id}
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  )
}

/**
 * Card hover: scale + lift on a spring, tactile press on tap.
 * Replaces the CSS `.lift` rule so the whole interaction runs on one system.
 */
export function HoverLift<T extends ElementType = 'div'>({
  children,
  as,
  className,
  ...rest
}: RevealProps<T>) {
  const reduced = useReducedMotion()
  const Tag = (motion[(as ?? 'div') as 'div'] ?? motion.div) as typeof motion.div

  return (
    <Tag
      className={className}
      whileHover={reduced ? undefined : { scale: 1.03, y: -2 }}
      whileTap={reduced ? undefined : { scale: 0.995 }}
      transition={SPRING}
      {...rest}
    >
      {children}
    </Tag>
  )
}
