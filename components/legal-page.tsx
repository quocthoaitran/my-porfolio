import type { ReactNode } from 'react'

import type { SiteSettings } from '@/lib/types'

import { AuroraField } from './aurora-field'
import { Footer } from './footer'
import { ArrowRightIcon } from './icons'

interface LegalPageProps {
  settings: SiteSettings
  title: string
  updated: string
  children: ReactNode
}

/** Shared shell for /privacy and /terms — same aurora field, simplified chrome. */
export function LegalPage({ settings, title, updated, children }: LegalPageProps) {
  return (
    <>
      <AuroraField />

      <main className="relative z-10 mx-auto max-w-[820px] px-6 pb-24 pt-24">
        <a
          href="/"
          className="muted inline-flex cursor-pointer items-center gap-2 text-sm font-medium transition-all hover:gap-3 hover:text-[color:var(--text)]"
        >
          <ArrowRightIcon className="h-4 w-4 rotate-180" />
          Back to portfolio
        </a>

        <h1 className="mt-8 text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-tight">
          <span className="text-aurora">{title}</span>
        </h1>
        <p className="faint mt-3 font-mono text-xs">{updated}</p>

        <div className="glass mt-10 flex flex-col gap-6 p-8 leading-[1.7] [&_a]:underline [&_a]:decoration-dotted [&_h2]:text-lg [&_h2]:font-bold [&_h2]:tracking-tight [&_p]:text-[color:var(--muted)]">
          {children}
        </div>
      </main>

      <Footer settings={settings} />
    </>
  )
}
