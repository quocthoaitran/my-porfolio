"use client"

import { Fragment, memo } from "react"
import { motion, type Variants } from "motion/react"

import { cn } from "@/lib/utils"
import { usePrefersReducedMotion } from "@/lib/motion/reduced"

/*
 * Magic UI Text Animate, trimmed to the one preset the site uses: characters
 * blur in and rise ("blurInUp"). The other presets, split modes, element types
 * and the built-in screen-reader copy were dropped; the caller (the hero h1)
 * owns the accessible name and hides this span from assistive tech.
 */

interface TextAnimateProps {
  children: string
  className?: string
  /** False holds every character in its hidden state (e.g. behind the preloader). */
  play: boolean
  /** Seconds before the first character starts. */
  delay?: number
  /** Seconds from the first character starting to the last one starting. */
  duration?: number
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const

const item: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)", y: 20 },
  // site entry curve (expo-out); a lingering filter would keep every glyph on its own layer
  show: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.6, ease: EXPO_OUT },
    transitionEnd: { filter: "none" },
  },
}

// Reduced motion: same states, zero duration, so the tree matches the server render.
const itemInstant: Variants = {
  hidden: item.hidden,
  show: { ...(item.show as object), transition: { duration: 0 } },
}

const TextAnimateBase = ({ children, className, play, delay = 0, duration = 0.3 }: TextAnimateProps) => {
  // MotionConfig's reducedMotion only skips transforms; opacity and blur would still play
  const reduced = usePrefersReducedMotion()

  const container: Variants = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: reduced
        ? { duration: 0, delayChildren: 0, staggerChildren: 0 }
        : { delayChildren: delay, staggerChildren: duration / Math.max(1, children.length) },
    },
  }
  const variants = reduced ? itemInstant : item

  // Characters are inline-blocks, and the browser may wrap between any two of
  // them. Grouping each word in a nowrap box keeps line breaks at the spaces.
  let index = 0
  const words = children.split(/(\s+)/).map((word, w) => {
    if (word === "") return null
    if (/^\s+$/.test(word)) {
      index += word.length
      return <Fragment key={`space-${w}`}>{word}</Fragment>
    }
    return (
      <span key={`word-${w}`} className="inline-block whitespace-nowrap">
        {word.split("").map((char) => {
          const i = index++
          return (
            <motion.span key={`character-${char}-${i}`} variants={variants} className="inline-block whitespace-pre">
              {char}
            </motion.span>
          )
        })}
      </span>
    )
  })

  return (
    <motion.span
      variants={container}
      initial="hidden"
      animate={play ? "show" : "hidden"}
      className={cn("whitespace-pre-wrap", className)}
    >
      {words}
    </motion.span>
  )
}

export const TextAnimate = memo(TextAnimateBase)
