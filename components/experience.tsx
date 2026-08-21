import { accentGlow, accentVar } from '@/lib/accent'
import type { Experience as ExperienceItem } from '@/lib/types'

import { HoverLift, Reveal } from './motion'

export function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <section id="experience" className="section-gap mx-auto max-w-[1280px] px-6">
      <Reveal className="max-w-[62ch]">
        <p className="label-caps faint">Career</p>
        <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight">
          Six years, five teams
        </h2>
        <p className="muted mt-4 leading-[1.65]">
          From automation scripts to owning the frontend architecture of a national credit platform.
        </p>
      </Reveal>

      <ol className="relative mt-12 grid gap-5 border-l pl-6 md:pl-10" style={{ borderColor: 'var(--border)' }}>
        {items.map((item, i) => (
          <Reveal key={item._id} as="li" delay={i * 0.08} className="relative">
            <span
              className="absolute -left-[1.85rem] top-6 h-3 w-3 rounded-full md:-left-[2.85rem]"
              style={{
                background: accentGlow[item.accent],
                boxShadow: `0 0 0 4px color-mix(in srgb, ${accentGlow[item.accent]} 22%, transparent)`,
              }}
              aria-hidden="true"
            />
            <HoverLift className="glass iris-edge p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold tracking-tight">{item.role}</h3>
                <span
                  className={`font-mono text-xs ${item.current ? '' : 'muted'}`}
                  style={item.current ? { color: 'var(--ink-c)' } : undefined}
                >
                  {item.period}
                </span>
              </div>
              <p className="muted mt-3 text-sm leading-[1.65]">{item.description}</p>
            </HoverLift>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
