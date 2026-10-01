import { Quotes } from '@phosphor-icons/react/ssr'
import Image from 'next/image'

import { urlForImage } from '@/sanity/image'
import type { Testimonial } from '@/lib/types'

import { Reveal } from './motion'
import { SectionHeader } from './section-header'

function Monogram({ item, size }: { item: Testimonial; size: number }) {
  const avatar = urlForImage(item.avatar, size * 2)
  if (avatar) {
    return <Image src={avatar} alt="" width={size} height={size} className="rounded-full object-cover" style={{ width: size, height: size }} />
  }
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full border border-white/10 bg-linear-to-br from-zinc-700 to-zinc-900 font-mono text-xs font-medium text-zinc-50 shadow-inner"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {item.initials}
    </span>
  )
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [lead, ...rest] = items
  if (!lead) return null

  return (
    <section id="feedback" className="section shell">
      <SectionHeader
        index="04"
        eyebrow="Working with me"
        title="What teams say after the handover."
        aside="Recurring feedback from product owners, leads and QA across distributed teams in the UK and Malaysia."
      />

      <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-12 md:gap-5">
        <Reveal as="figure" className="panel flex flex-col justify-between p-8 md:col-span-7 md:row-span-2 md:p-12">
          <Quotes className="h-8 w-8 text-ember" weight="fill" />
          <blockquote className="strong mt-10 text-2xl font-medium leading-[1.3] tracking-tight md:text-[2rem]">
            {lead.quote}
          </blockquote>
          <figcaption className="mt-12 flex items-center gap-4 border-t border-(--line) pt-6">
            <Monogram item={lead} size={44} />
            <span>
              <span className="strong block text-sm font-semibold">{lead.author}</span>
              <span className="meta">{lead.context}</span>
            </span>
          </figcaption>
        </Reveal>

        {rest.map((item, i) => (
          <Reveal
            key={item._id}
            as="figure"
            delay={(i + 1) * 0.08}
            className="panel flex flex-col justify-between p-7 md:col-span-5 md:p-8"
          >
            <blockquote className="text-[17px] leading-relaxed text-(--text)">{item.quote}</blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <Monogram item={item} size={36} />
              <span>
                <span className="strong block text-sm font-semibold">{item.author}</span>
                <span className="meta">{item.context}</span>
              </span>
            </figcaption>
          </Reveal>
        ))}
      </div>

      <p className="meta mt-6">Quotes are summaries of project feedback; named references available on request.</p>
    </section>
  )
}
