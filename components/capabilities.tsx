import type { Capability, IconName } from '@/lib/types'

import { CapabilityWidget } from './capability-widgets'
import { CapabilityIcon } from './icons'
import { Reveal } from './motion'
import { SectionHeader } from './section-header'

const ANIMATED: IconName[] = ['grid', 'code', 'bolt']

export function Capabilities({ items }: { items: Capability[] }) {
  return (
    <section id="capabilities" className="section shell">
      <SectionHeader
        index="02"
        eyebrow="Capabilities"
        title={
          <>
            Three things I get called in for<span className="text-ember">.</span>
          </>
        }
        aside="Most of my work sits where the frontend meets messy business rules — tenants, billing, scheduling, permissions — and where an existing codebase has to keep running while it changes."
      />

      {/* Asymmetric bento: the lead capability holds the tall left column. */}
      <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-12 md:gap-5">
        {items.map((item, i) => {
          const lead = i === 0
          return (
            <Reveal
              key={item._id}
              as="article"
              delay={i * 0.08}
              className={`panel flex flex-col p-3 ${lead ? 'md:col-span-7 md:row-span-2' : 'md:col-span-5'}`}
            >
              {ANIMATED.includes(item.icon) && (
                <div className={lead ? 'min-h-80 flex-1' : 'h-60'}>
                  <CapabilityWidget icon={item.icon} />
                </div>
              )}

              <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-5 sm:pb-5">
                <div className="flex items-center gap-3">
                  <CapabilityIcon name={item.icon} className="h-5 w-5 text-ember" />
                  <span className="meta">0{i + 1}</span>
                </div>
                <h3 className={`strong mt-4 font-semibold tracking-tight ${lead ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
                  {item.title}
                </h3>
                <p className="muted mt-3 max-w-[60ch] flex-1 text-[15px] leading-relaxed">{item.description}</p>

                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
