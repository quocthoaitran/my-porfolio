import type { Experience as ExperienceItem } from '@/lib/types'

import { Reveal } from './motion'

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
              Six years, five teams<span className="text-ember">.</span>
            </h2>
            <p className="muted mt-6 max-w-[40ch] leading-relaxed">
              From automation scripts to owning the frontend architecture of a national credit platform.
            </p>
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
          </div>
        </Reveal>

        {/* before: draws the rail the dots sit on */}
        <ol className="relative before:absolute before:bottom-2 before:left-1.25 before:top-2 before:w-px before:bg-(--line-strong) md:col-span-7 md:col-start-6">
          {items.map((item, i) => {
            const { title, org } = splitRole(item.role)
            return (
              <Reveal key={item._id} as="li" delay={i * 0.05} className="relative pb-12 pl-10 last:pb-0">
                <span
                  className={`absolute left-0 top-1.5 h-2.75 w-2.75 rounded-full border-2 ${
                    item.current ? 'border-ember bg-ember shadow-[0_0_0_5px_var(--ember-soft)]' : 'border-(--line-strong) bg-(--bg)'
                  }`}
                  aria-hidden="true"
                />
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
      </div>
    </section>
  )
}
