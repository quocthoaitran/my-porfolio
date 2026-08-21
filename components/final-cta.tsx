import type { SiteSettings } from '@/lib/types'

import { MailIcon, PhoneIcon } from './icons'
import { Reveal } from './motion'

export function FinalCta({ settings }: { settings: SiteSettings }) {
  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-6 pb-[clamp(4rem,8vw,7rem)]">
      <Reveal className="glass iris-edge relative overflow-hidden px-6 py-16 text-center sm:px-14">
        <div
          className="absolute inset-0 -z-10 opacity-80"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(90% 120% at 12% 0%, rgba(0,128,255,.45), transparent 58%), radial-gradient(80% 110% at 88% 100%, rgba(255,20,147,.42), transparent 58%), radial-gradient(70% 90% at 50% 50%, rgba(0,255,255,.22), transparent 62%)',
          }}
        />

        <p className="label-caps faint">Next step</p>
        <h2 className="mx-auto mt-4 max-w-[20ch] text-[clamp(1.9rem,4.2vw,3.1rem)] font-bold leading-[1.1] tracking-tight">
          Have a platform that needs <span className="text-aurora">building or rescuing?</span>
        </h2>
        <p className="muted mx-auto mt-5 max-w-[58ch] leading-[1.65]">
          Send me the problem — the messy version. I&apos;ll come back with how I&apos;d approach it, what
          I&apos;d need, and an honest read on whether I&apos;m the right person for it.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={`mailto:${settings.email}`}
            className="btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2 px-8 py-4 text-[0.95rem] transition-all sm:w-auto"
          >
            <MailIcon className="h-[18px] w-[18px]" />
            {settings.email}
          </a>
          <a
            href={settings.phoneHref}
            className="btn-ghost inline-flex w-full cursor-pointer items-center justify-center gap-2 px-8 py-4 text-[0.95rem] transition-all sm:w-auto"
          >
            <PhoneIcon className="h-[18px] w-[18px]" />
            {settings.phone}
          </a>
        </div>

        <p className="faint mt-8 font-mono text-xs">
          {settings.location} · {settings.timezone}
        </p>
      </Reveal>
    </section>
  )
}
