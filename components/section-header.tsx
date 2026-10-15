import type { ReactNode } from 'react'

import { MaskText, Reveal } from './motion'

interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: ReactNode
  /** Sits in the right column on desktop, under the title on mobile. */
  aside?: ReactNode
}

/** Left-heavy section opener: index + title on the left, context on the right. */
export function SectionHeader({ index, eyebrow, title, aside }: SectionHeaderProps) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
      <div className="md:col-span-7">
        <Reveal as="p" className="eyebrow">
          <span className="text-(--text)">{index}</span>
          {eyebrow}
        </Reveal>
        <h2 className="title mt-5 max-w-[18ch]">
          <MaskText>{title}</MaskText>
        </h2>
      </div>
      {aside && (
        <Reveal delay={0.15} className="muted max-w-[46ch] text-base leading-relaxed md:col-span-5 md:justify-self-end">
          {aside}
        </Reveal>
      )}
    </div>
  )
}
