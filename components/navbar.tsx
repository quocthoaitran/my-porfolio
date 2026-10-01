'use client'

import { ArrowUpRight, List, X } from '@phosphor-icons/react/ssr'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'

import type { SiteSettings } from '@/lib/types'

import { LIQUID, SNAPPY } from './motion'
import { MagneticLink } from './magnetic'
import { ThemeToggle } from './theme-toggle'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'contact', label: 'Contact' },
]

/** Id of the section currently crossing the upper third of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null)

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    sections.forEach((s) => io.observe(s))

    // back at the hero: nothing is active
    const top = document.getElementById('top')?.firstElementChild
    const heroIo = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setActive(null)
    }, { rootMargin: '-30% 0px -60% 0px' })
    if (top) heroIo.observe(top)

    return () => {
      io.disconnect()
      heroIo.disconnect()
    }
  }, [])

  return active
}

export function Navbar({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection()
  const { scrollY } = useScroll()

  // flips once at 24px, so this re-renders twice per page, not per frame
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-100 px-3 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:px-6 ${
        scrolled ? 'pt-3' : 'pt-3 md:pt-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      {/* At the top the bar sits flush with the page; once scrolled it gathers
          into a narrower floating glass pill. */}
      <div
        className={`mx-auto rounded-[1.75rem] transition-[max-width,background-color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled || open ? 'glass glass-strong max-w-260' : 'max-w-330 border border-transparent'
        }`}
      >
        <nav className="flex h-14 items-center justify-between gap-4 pl-4 pr-2 md:pl-5" aria-label="Primary">
          <a href="#top" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-(--strong) font-mono text-[12px] font-semibold text-(--bg) transition-colors duration-300 group-hover:bg-ember group-hover:text-white">
              {settings.initials}
            </span>
            <span className="strong text-[15px] font-semibold tracking-[-0.02em]">{settings.name}</span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {links.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="glass-pill absolute inset-0"
                      transition={LIQUID}
                      aria-hidden="true"
                    />
                  )}
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative inline-block rounded-full px-3.5 py-2 text-sm transition-colors duration-300 ${
                      isActive ? 'strong' : 'muted hover:text-(--strong)'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <MagneticLink href="#contact" className="btn btn-primary hidden px-4! py-2! text-sm! sm:inline-flex">
              Hire me
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="icon-btn cursor-pointer lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <List className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-menu"
              key="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden"
            >
              <ul className="flex flex-col px-2 pb-3 pt-1">
                {links.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...SNAPPY, delay: 0.03 * i }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-3 py-3 text-[15px] font-medium transition-colors hover:bg-(--glass)"
                    >
                      {link.label}
                      <ArrowUpRight className="faint h-3.5 w-3.5" />
                    </a>
                  </motion.li>
                ))}
                <li className="px-1 pt-2">
                  <a href="#contact" onClick={() => setOpen(false)} className="btn btn-ember w-full">
                    Hire me
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
