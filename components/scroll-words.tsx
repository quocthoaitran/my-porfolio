'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'

import { wordOpacity } from '@/lib/motion/geo'
import { usePrefersReducedMotion } from '@/lib/motion/reduced'

function Word({
  word,
  index,
  count,
  progress,
  reduced,
}: {
  word: string
  index: number
  count: number
  progress: MotionValue<number>
  reduced: boolean
}) {
  const opacity = useTransform(progress, (p) => wordOpacity(p, index, count))
  // Same element either way: under reduced motion the value is just pinned to 1.
  return <motion.span style={{ opacity: reduced ? 1 : opacity }}>{word}</motion.span>
}

/** Paragraph that lights up word by word as it scrolls through the viewport. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'start 66%'] })
  const words = text.split(/\s+/).filter(Boolean)

  // Spaces stay as real text nodes between the spans, so it reads as one sentence.
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i}>
          <Word word={word} index={i} count={words.length} progress={scrollYProgress} reduced={reduced} />
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </p>
  )
}
