import { Quotes } from '@phosphor-icons/react/ssr'

import type { Testimonial } from '@/lib/types'

import { Reveal } from './motion'
import { SectionHeader } from './section-header'
import { Monogram } from './monogram'
import { TestimonialCarousel } from './testimonial-carousel-lazy'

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

      {rest.length > 0 ? (
        <TestimonialCarousel items={items} />
      ) : (
        <div className="mt-14 md:mt-20">
          <Reveal as="figure" className="panel mx-auto flex max-w-3xl flex-col justify-between p-8 md:p-12">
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
        </div>
      )}

      <p className="meta mt-6">Quotes are summaries of project feedback; named references available on request.</p>
    </section>
  )
}
