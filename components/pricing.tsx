import { accentVar } from '@/lib/accent'
import type { PricingTier } from '@/lib/types'

import { ArrowRightIcon, CheckIcon } from './icons'
import { Reveal } from './reveal'

export function Pricing({ tiers }: { tiers: PricingTier[] }) {
  return (
    <section id="engage" className="section-gap mx-auto max-w-[1280px] px-6">
      <Reveal className="max-w-[62ch]">
        <p className="label-caps faint">Engagements</p>
        <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight">
          Ways to <span className="text-aurora">work together</span>
        </h2>
        <p className="muted mt-4 leading-[1.65]">
          Three formats, one standard of work. Rates are indicative for remote collaboration from Da Nang
          (UTC+7) and adapt to scope and contract length.
        </p>
      </Reveal>

      <div className="mt-12 grid items-start gap-5 lg:grid-cols-3">
        {tiers.map((tier, i) => (
          <Reveal
            key={tier._id}
            as="article"
            delay={i * 100}
            className={
              tier.highlighted
                ? 'tier-pop iris-edge lift relative flex flex-col p-8 lg:-mt-6 lg:pb-10'
                : 'glass iris-edge lift flex flex-col p-8'
            }
          >
            {tier.highlighted && tier.badge && (
              <span className="btn-primary absolute -top-3 left-8 w-fit self-start px-3 py-1 text-[0.7rem] font-semibold tracking-wide">
                {tier.badge}
              </span>
            )}

            <h3 className="text-lg font-bold tracking-tight">{tier.title}</h3>
            <p className="muted mt-2 text-sm">{tier.tagline}</p>

            <p className="mt-6 flex items-baseline gap-1">
              <span className={`text-4xl font-bold tracking-tight ${tier.highlighted ? 'text-aurora' : ''}`}>
                {tier.price}
              </span>
              <span className="faint text-sm">{tier.unit}</span>
            </p>

            <ul className="mt-7 flex flex-1 flex-col gap-3 text-sm">
              {tier.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accentVar[tier.accent] }} />
                  <span className="muted">{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={
                tier.highlighted
                  ? 'btn-primary mt-8 inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-3.5 text-sm transition-all'
                  : 'btn-ghost mt-8 inline-flex cursor-pointer items-center justify-center px-6 py-3 text-sm transition-all'
              }
            >
              {tier.ctaLabel}
              {tier.highlighted && <ArrowRightIcon className="h-4 w-4" />}
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
