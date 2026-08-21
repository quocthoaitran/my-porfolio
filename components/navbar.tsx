'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import type { SiteSettings } from '@/lib/types'

import { ArrowRightIcon, CloseIcon, MenuIcon } from './icons'
import { EASE_OUT, SPRING } from './motion'
import { ThemeToggle } from './theme-toggle'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#experience', label: 'Experience' },
  { href: '#feedback', label: 'Feedback' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      className="glass-nav fixed inset-x-0 top-0 z-[100]"
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ...EASE_OUT, delay: 0.05 }}
    >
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

          <motion.button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={SPRING}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-[0.75rem] border lg:hidden"
            style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="grid place-items-center"
              >
                {open ? <CloseIcon className="h-[18px] w-[18px]" /> : <MenuIcon className="h-[18px] w-[18px]" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>

      {/* AnimatePresence keeps the panel mounted long enough to animate closed */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t lg:hidden"
            // solid, not the nav's 96% wash: an open menu is read against
            // whatever is scrolled behind it
            style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
          >
            <motion.ul
              className="flex flex-col gap-1 px-6 pb-5 pt-4"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {links.map((link) => (
                <motion.li
                  key={link.href}
                  variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block cursor-pointer rounded-[0.75rem] px-3 py-2.5 text-sm font-medium transition-all hover:bg-white/10"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                className="pt-2"
                variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }}
              >
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn-primary flex cursor-pointer items-center justify-center px-5 py-3 text-sm transition-all"
                >
                  Hire me
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
