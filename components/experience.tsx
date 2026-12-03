import type { Experience as ExperienceItem } from '@/lib/types'

import { ClientGlobe } from './client-globe'
import { MaskText, Reveal } from './motion'
import { RailDot, TimelineRail } from './scroll-motion'
import { ScrollWords } from './scroll-words'

/** "Role · Company" in the CMS; split so the company can carry the weight. */
function splitRole(role: string) {
  const [title, ...rest] = role.split(' · ')
  return { title, org: rest.join(' · ') }
}

export function Experience({ items }: { items: ExperienceItem[] }) {
  const current = items.find((i) => i.current)

  return (
    <section id="experience" className="section border-y border-(--glass-line) bg-(--sunken)/50">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
        {/* Sticky intro: stays beside the timeline while it scrolls. */}
        <Reveal className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <p className="eyebrow">
              <span className="text-(--text)">03</span>
              Career
            </p>
            <h2 className="title mt-5">
              <MaskText>
                Seven years, five teams<span className="text-ember">.</span>
              </MaskText>
            </h2>
            <ScrollWords
              className="muted mt-6 max-w-[40ch] leading-relaxed"
              text="From automation scripts to owning the frontend architecture of a national credit platform."
            />
            {current && (
              <div className="panel mt-10 max-w-sm rounded-3xl! p-5">
                <p className="meta flex items-center gap-2">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inset-0 animate-breathe rounded-full bg-ember" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-ember" />
                  </span>
                  Now
                </p>
                <p className="strong mt-3 font-medium">{splitRole(current.role).org || current.role}</p>
                <p className="meta mt-1">{current.period}</p>
              </div>
            )}
            <ClientGlobe className="mt-6 hidden max-w-56 md:block" />
          </div>
        </Reveal>

        {/* the rail fills with ember as it scrolls past the reading line */}
        <TimelineRail className="md:col-span-7 md:col-start-6">
          <ol>
            {items.map((item, i) => {
              const { title, org } = splitRole(item.role)
              return (
                <Reveal key={item._id} as="li" delay={i * 0.05} className="relative pb-12 pl-10 last:pb-0">
                  <RailDot current={item.current} />
                  <p className="meta tabular-nums">
                    {item.period}
                    {item.current && <span className="ml-2 text-ember">current</span>}
                  </p>
                  <h3 className="strong mt-2 text-xl font-semibold tracking-tight md:text-2xl">{org || title}</h3>
                  {org && <p className="mt-1 text-sm font-medium text-(--text)">{title}</p>}
                  <p className="muted mt-4 max-w-[62ch] text-[15px] leading-relaxed">{item.description}</p>
                </Reveal>
              )
            })}
          </ol>
        </TimelineRail>
      </div>
    </section>
  )
}
