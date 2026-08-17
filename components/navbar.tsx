'use client'

import { useState } from 'react'

import type { SiteSettings } from '@/lib/types'

import { ArrowRightIcon, CloseIcon, MenuIcon } from './icons'
import { ThemeToggle } from './theme-toggle'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#experience', label: 'Experience' },
  { href: '#feedback', label: 'Feedback' },
  { href: '#engage', label: 'Engagements' },
]

export function Navbar({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="glass-nav fixed inset-x-0 top-0 z-[100]">
      <nav className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 py-3.5" aria-label="Primary">
        <a href="#top" className="flex cursor-pointer items-center gap-3 transition-all">
          <span className="orb-core grid h-10 w-10 place-items-center rounded-[0.75rem] text-sm font-bold text-white">
            {settings.initials}
          </span>
          <span className="leading-tight">
            <span className="block text-[0.95rem] font-bold tracking-tight">{settings.name}</span>
            <span className="label-caps faint">{settings.role}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="muted inline-block cursor-pointer rounded-[0.75rem] px-3.5 py-2 text-sm font-medium transition-all hover:bg-white/10 hover:text-[color:var(--text)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href="#contact"
            className="btn-primary hidden cursor-pointer items-center gap-2 px-5 py-2.5 text-sm transition-all sm:inline-flex"
          >
            Hire me
            <ArrowRightIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-[0.75rem] border transition-all lg:hidden"
            style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
          >
            {open ? <CloseIcon className="h-[18px] w-[18px]" /> : <MenuIcon className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t px-6 pb-5 pt-4 lg:hidden" style={{ borderColor: 'var(--border)' }}>
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block cursor-pointer rounded-[0.75rem] px-3 py-2.5 text-sm font-medium transition-all hover:bg-white/10"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-primary flex cursor-pointer items-center justify-center px-5 py-3 text-sm transition-all"
              >
                Hire me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
