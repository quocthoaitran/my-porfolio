import { ArrowLeft } from '@phosphor-icons/react/ssr'
import type { ReactNode } from 'react'

import type { SiteSettings } from '@/lib/types'

import { Footer } from './footer'
import { ThemeToggle } from './theme-toggle'

interface LegalPageProps {
  settings: SiteSettings
  title: string
  updated: string
  children: ReactNode
}

/** Shared shell for /privacy and /terms — same tokens, quieter chrome. */
export function LegalPage({ settings, title, updated, children }: LegalPageProps) {
  return (
    <>
      <header className="shell flex h-20 items-center justify-between">
        <a href="/" className="btn btn-outline py-2! text-sm!">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to portfolio
        </a>
        <ThemeToggle />
      </header>

      <main className="shell grid gap-10 pb-28 pt-12 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-4">
          <p className="eyebrow">Legal</p>
          <h1 className="title mt-5">{title}</h1>
          <p className="meta mt-4">{updated}</p>
        </div>

        <div className="flex max-w-[68ch] flex-col gap-5 leading-relaxed md:col-span-7 md:col-start-6 [&_a]:underline [&_a]:decoration-(--line-strong) [&_a]:underline-offset-4 [&_h2]:text-(--strong) [&_h2]:mt-6 [&_h2]:border-t [&_h2]:border-(--line) [&_h2]:pt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2:first-child]:mt-0 [&_h2:first-child]:border-t-0 [&_h2:first-child]:pt-0 [&_p]:text-(--muted)">
          {children}
        </div>
      </main>

      <Footer settings={settings} />
    </>
  )
}
