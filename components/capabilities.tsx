import { accentVar, accentWash } from '@/lib/accent'
import type { Capability } from '@/lib/types'

import { CapabilityIcon } from './icons'
import { Reveal } from './motion'

export function Capabilities({ items }: { items: Capability[] }) {
  return (
    <section id="capabilities" className="section-gap mx-auto max-w-[1280px] px-6">
      <Reveal className="max-w-[62ch]">
        <p className="label-caps faint">What I do</p>
        <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight">
          Three things I get called in for
        </h2>
        <p className="muted mt-4 leading-[1.65]">
          Most of my work sits where the frontend meets messy business rules — tenants, billing, scheduling,
          permissions — and where an existing codebase needs to keep running while it changes.
        </p>
      </Reveal>

      {/* asymmetric grid: one tall featured card + wide cards (never 3 equal columns) */}
      <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
        {items.map((item, i) => (
          <Reveal
            key={item._id}
            as="article"
            delay={i * 0.1}
            hover
            className={`glass iris-edge p-8 ${
              item.featured ? 'flex flex-col justify-between lg:row-span-2' : 'lg:col-span-2'
            }`}
          >
            <div className={item.featured ? '' : 'flex flex-col gap-6 sm:flex-row sm:items-start'}>
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-[0.75rem]"
                style={{ background: accentWash[item.accent], border: '1px solid var(--border)' }}
              >
                <CapabilityIcon name={item.icon} className="h-6 w-6" style={{ color: accentVar[item.accent] }} />
              </span>

              <div>
                <h3 className={`${item.featured ? 'mt-6' : ''} text-xl font-bold tracking-tight`}>{item.title}</h3>
                <p className="muted mt-3 leading-[1.65]">{item.description}</p>

                {!item.featured && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li key={tag} className="glass muted px-3 py-1.5 font-mono text-xs">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {item.featured && (
              <ul className="mt-8 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li key={tag} className="glass muted px-3 py-1.5 font-mono text-xs">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
