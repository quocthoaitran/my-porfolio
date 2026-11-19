"use client"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithoutRef,
} from "react"
import {
  useInView,
  useMotionValue,
  useSpring,
} from "motion/react"

import { cn } from "@/lib/utils"
import { usePrefersReducedMotion } from "@/lib/motion/reduced"

interface NumberTickerProps extends ComponentPropsWithoutRef<"span"> {
  /** Counts up from 0 to this. */
  value: number
  delay?: number
  decimalPlaces?: number
  /** False holds the start value even in view (e.g. behind a preloader). */
  play?: boolean
}

export function formatTicker(value: number, decimalPlaces: number) {
  return Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(Number(value.toFixed(decimalPlaces)))
}

export function NumberTicker({
  value,
  delay = 0,
  className,
  decimalPlaces = 0,
  play = true,
  ...props
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = usePrefersReducedMotion()
  const from = 0
  const to = value
  const motionValue = useMotionValue(from)
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  })
  const isInView = useInView(ref, { once: true, margin: "0px" })

  // The server renders the final value, so crawlers and no-JS readers get the
  // real number. Before the first client paint the ticker rewinds to its start
  // (it sits inside a hidden entrance at that point, so nothing flashes).
  // Reduced motion keeps the final value and never ticks. Hydration always
  // runs with reduced = false (the server cannot know it), so the rewind has
  // already happened when the real preference arrives: write the final value
  // back, since React leaves text it did not change alone.
  useLayoutEffect(() => {
    if (!ref.current) return
    ref.current.textContent = formatTicker(reduced ? to : from, decimalPlaces)
  }, [reduced, to, decimalPlaces])

  useEffect(() => {
    if (reduced || !play || !isInView) return
    const timer = setTimeout(() => motionValue.set(to), delay * 1000)
    return () => clearTimeout(timer)
  }, [motionValue, reduced, play, isInView, delay, to])

  useEffect(
    () =>
      springValue.on("change", (latest) => {
        if (ref.current) {
          ref.current.textContent = formatTicker(latest, decimalPlaces)
        }
      }),
    [springValue, decimalPlaces]
  )

  return (
    <span
      ref={ref}
      className={cn("inline-block tabular-nums", className)}
      {...props}
    >
      {formatTicker(to, decimalPlaces)}
    </span>
  )
}
