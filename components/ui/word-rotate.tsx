"use client"

import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useInView,
  type Variants,
} from "motion/react"

import { clsx } from 'clsx'
import { usePrefersReducedMotion } from "@/lib/motion/reduced"

interface WordRotateProps {
  words: string[]
  /** Milliseconds each word stays up. */
  duration?: number
  /** False holds the first word in its hidden state (e.g. behind a preloader). */
  play?: boolean
  /** Seconds before the first word enters once `play` is true. */
  delay?: number
  className?: string
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const

const variants: Variants = {
  hidden: { opacity: 0, y: "0.35em", filter: "blur(8px)" },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EXPO_OUT, delay },
    transitionEnd: { filter: "none" },
  }),
  exit: {
    opacity: 0,
    y: "-0.35em",
    filter: "blur(8px)",
    transition: { duration: 0.35, ease: EXPO_OUT },
  },
}

const instantVariants: Variants = {
  hidden: variants.hidden,
  show: { opacity: 1, y: 0, filter: "none", transition: { duration: 0 } },
  exit: { opacity: 0, transition: { duration: 0 } },
}

/**
 * Cycles through `words` in one grid cell. Every word also sits in that cell
 * as an invisible sizer, so the box is always as wide and tall as the longest
 * one and nothing after it moves when the word changes. The box is an atomic
 * inline and cannot flow across lines, so a single word is better rendered as
 * plain inline text by the caller. Pauses off-screen; under reduced motion the
 * first word stays put.
 */
export function WordRotate({
  words,
  duration = 2500,
  play = true,
  delay = 0,
  className,
}: WordRotateProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref)
  const reduced = usePrefersReducedMotion()
  // a running count rather than an index, so the first word's delay applies once
  const [turn, setTurn] = useState(0)
  const rotating = play && inView && !reduced && words.length > 1

  useEffect(() => {
    if (!rotating) return
    const interval = setInterval(() => setTurn((t) => t + 1), duration)
    return () => clearInterval(interval)
  }, [rotating, duration])

  const word = words[turn % words.length]

  return (
    <span ref={ref} className={clsx("inline-grid", className)}>
      {words.map((w) => (
        // data-text + ::before reserves the width without text nodes, so the h1's textContent stays the visible headline
        <span
          key={w}
          aria-hidden="true"
          data-text={w}
          className="invisible col-start-1 row-start-1 before:content-[attr(data-text)]"
        />
      ))}
      <AnimatePresence>
        {/* centred: when the box wraps to two lines (narrow screens) a one-line
            word sits in the middle instead of leaving a hole on one side */}
        <motion.span
          key={turn}
          className="col-start-1 row-start-1 self-center"
          variants={reduced ? instantVariants : variants}
          custom={turn === 0 ? delay : 0}
          initial="hidden"
          animate={play ? "show" : "hidden"}
          exit="exit"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
