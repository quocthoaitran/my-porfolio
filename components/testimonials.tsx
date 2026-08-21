import Image from 'next/image'

import { accentVar } from '@/lib/accent'
import { urlForImage } from '@/sanity/image'
import type { Testimonial } from '@/lib/types'

import { QuoteIcon } from './icons'
import { Reveal } from './motion'

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section id="feedback" className="section-gap mx-auto max-w-[1280px] px-6">
      <Reveal className="max-w-[62ch]">
        <p className="label-caps faint">Working with me</p>
        <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight">
          What <span className="text-aurora-warm">teams</span> say
        </h2>
        <p className="muted mt-4 leading-[1.65]">
          Recurring feedback from product owners, leads and QA across distributed teams.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map((item, i) => {
          const avatar = urlForImage(item.avatar, 160)
          return (
            <Reveal key={item._id} as="figure" delay={i * 0.1} hover className="glass iris-edge flex flex-col p-8">
              <QuoteIcon className="h-7 w-7" style={{ color: accentVar[item.accent] }} />
              <blockquote className="muted mt-5 flex-1 leading-[1.65]">{item.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t pt-5" style={{ borderColor: 'var(--border)' }}>
                {avatar ? (
                  <Image src={avatar} alt={item.author} width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
                ) : (
                  <span className="orb-core grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white">
                    {item.initials}
                  </span>
                )}
                <span>
                  <span className="block text-sm font-semibold">{item.author}</span>
                  <span className="label-caps faint">{item.context}</span>
                </span>
              </figcaption>
            </Reveal>
          )
        })}
      </div>

      <Reveal as="p" className="faint mt-6 text-center text-xs">
        Quotes are illustrative summaries of project feedback; named references available on request.
      </Reveal>
    </section>
  )
}
