import { ArrowUpRight, GithubLogo, LinkedinLogo, Phone } from '@phosphor-icons/react/ssr'

import type { SiteSettings } from '@/lib/types'

import { CopyEmail } from './copy-email'
import { LocalTime } from './local-time'
import { MagneticLink } from './magnetic'
import { ScrollScaleText, SlabEnter } from './scroll-motion'
import { InteractiveGridPattern } from './ui/interactive-grid-pattern'

export function FinalCta({ settings }: { settings: SiteSettings }) {
  return (
    <section id="contact" className="section shell">
      {/* Always the dark slab, in both themes: the page's one inverted surface. */}
      <SlabEnter className="media-ring relative isolate overflow-hidden rounded-[2.5rem] bg-[#18181b] p-8 text-white md:p-14 lg:p-20 dark:border dark:border-white/10 dark:bg-[#111113]">
        {/* light pools inside the slab, so its glass tiles have something to frost */}
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <span className="absolute -bottom-1/3 -right-1/4 h-[44rem] w-[44rem] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgba(236,106,60,0.28),transparent)]" />
          <span className="absolute -left-1/4 -top-1/2 h-[36rem] w-[36rem] animate-drift-a rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.06),transparent)]" />
        </div>
        {/* hairline grid over the pools; the square under the pointer warms to ember */}
        <InteractiveGridPattern
          size={48}
          className="-z-10"
          lineClassName="stroke-white/[0.04]"
          cellClassName="fill-ember/20"
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow text-white/50!">
              <span className="text-white/80">05</span>
              Next step
            </p>
            <ScrollScaleText className="mt-6">
              <h2 className="max-w-[16ch] text-4xl font-semibold leading-none tracking-tighter md:text-6xl">
                Have a platform that needs building <span className="text-white/45">or rescuing?</span>
              </h2>
            </ScrollScaleText>
            <p className="mt-8 max-w-[52ch] leading-relaxed text-white/65">
              Send me the problem, messy version and all. I&apos;ll come back with how I&apos;d approach it, what I&apos;d
              need, and an honest read on whether I&apos;m the right person for it.
            </p>
          </div>

          <div className="flex flex-col justify-end gap-8 lg:col-span-5">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs text-white/45">Fastest: email</span>
              <MagneticLink
                href={`mailto:${settings.email}`}
                className="btn btn-ember w-full py-4! text-base! sm:w-fit"
              >
                <span className="truncate">{settings.email}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </MagneticLink>
              <div>
                <CopyEmail email={settings.email} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a href={settings.phoneHref} className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md p-4 transition-colors hover:bg-white/10">
                <Phone className="h-4 w-4 text-white/50" />
                <span className="font-mono text-sm">{settings.phone}</span>
              </a>
              <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md p-4">
                <span className="font-mono text-xs text-white/50">Da Nang · UTC+7</span>
                <LocalTime className="font-mono text-sm" />
              </div>
              <a
                href={settings.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md p-4 text-sm transition-colors hover:bg-white/10"
              >
                <GithubLogo className="h-4 w-4 text-white/50" />
                GitHub
              </a>
              <a
                href={settings.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md p-4 text-sm transition-colors hover:bg-white/10"
              >
                <LinkedinLogo className="h-4 w-4 text-white/50" />
                LinkedIn
              </a>
            </div>

            <p className="font-mono text-xs text-white/45">{settings.timezone}</p>
          </div>
        </div>
      </SlabEnter>
    </section>
  )
}
