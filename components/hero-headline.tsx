'use client'

import { useIntroDone } from '@/lib/motion/intro'

import { TextAnimate } from './ui/text-animate'
import { WordRotate } from './ui/word-rotate'

/** Seconds between characters; the whole headline lands in about a second. */
const CHAR_STAGGER = 0.018
const ROTATE_MS = 2600

/**
 * The hero h1. Lead and tail blur in character by character once the intro
 * preloader has gone; the accent then cycles through its alternates. The h1
 * carries the full sentence as its accessible name and the animated pieces
 * are hidden from assistive tech, so screen readers hear it once, unbroken.
 */
export function HeroHeadline({
  lead,
  accent,
  alternates,
  tail,
}: {
  lead: string
  accent: string
  alternates?: string[]
  tail: string
}) {
  const ready = useIntroDone()
  // the accent always leads; blanks and repeats would show as empty or duplicate turns
  const words = [...new Set([accent, ...(alternates ?? [])].map((w) => w.trim()).filter(Boolean))]
  const rotates = words.length > 1
  const leadSeconds = lead.length * CHAR_STAGGER
  // a static accent sweeps in with the lead and tail; a rotating one enters as a unit
  const tailDelay = rotates ? leadSeconds + 0.2 : (lead.length + 1 + accent.length) * CHAR_STAGGER

  return (
    <h1
      aria-label={`${lead} ${accent} ${tail}`}
      className="strong mt-8 max-w-[15ch] text-4xl font-semibold leading-none tracking-tighter sm:text-5xl md:text-6xl"
    >
      <span aria-hidden="true">
        <TextAnimate
          as="span"
          by="character"
          animation="blurInUp"
          accessible={false}
          startOnView={false}
          animate={ready ? 'show' : 'hidden'}
          duration={leadSeconds}
        >
          {lead}
        </TextAnimate>{' '}
        {/* the rotator's grid box reserves the longest word but cannot flow across
            lines; a lone accent stays plain inline text so the headline keeps its wrap */}
        {rotates ? (
          <WordRotate words={words} duration={ROTATE_MS} play={ready} delay={leadSeconds} className="text-ember" />
        ) : (
          <TextAnimate
            as="span"
            by="character"
            animation="blurInUp"
            accessible={false}
            startOnView={false}
            animate={ready ? 'show' : 'hidden'}
            delay={leadSeconds}
            duration={accent.length * CHAR_STAGGER}
            className="text-ember"
          >
            {accent}
          </TextAnimate>
        )}{' '}
        <TextAnimate
          as="span"
          by="character"
          animation="blurInUp"
          accessible={false}
          startOnView={false}
          animate={ready ? 'show' : 'hidden'}
          delay={tailDelay}
          duration={tail.length * CHAR_STAGGER}
          className="faint"
        >
          {tail}
        </TextAnimate>
      </span>
    </h1>
  )
}
