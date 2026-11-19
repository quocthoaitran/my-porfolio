'use client'

import { Moon, Sun } from '@phosphor-icons/react/ssr'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { PENDING_CLASS, SEEN_KEY } from '@/lib/motion/intro'

import { SNAPPY } from './motion'

export function ThemeToggle() {
  const [dark, setDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
    setMounted(true)
  }, [])

  function toggle() {
    // Read the DOM rather than state so the button can never desync from the
    // class the init script applied.
    const next = !document.documentElement.classList.contains('dark')
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('aurora-theme', next ? 'dark' : 'light')
    } catch {}
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute('content', next ? '#09090b' : '#fafafa'))
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      whileTap={{ scale: 0.92 }}
      transition={SNAPPY}
      className="icon-btn cursor-pointer overflow-hidden"
    >
      {/* sun and moon trade places on an arc rather than snapping */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mounted && dark ? 'sun' : 'moon'}
          initial={{ y: 14, opacity: 0, rotate: -35 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 35 }}
          transition={{ duration: 0.2 }}
          className="grid place-items-center"
        >
          {mounted && dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

/**
 * Applies the stored theme before paint so there is no light/dark flash.
 * Injected inline at the top of <body> by the root layout.
 *
 * Also marks a first home-page visit as intro-pending, so a CSS cover hides
 * the hero until the preloader panel mounts (no hero flash before hydration).
 * Same conditions as `shouldShowPreloader`; storage that throws skips the intro.
 */
export const themeInitScript = `
(function(){
  document.documentElement.classList.add('js');
  try {
    var stored = localStorage.getItem('aurora-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var dark = stored ? stored === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', dark);
  } catch (e) {}
  try {
    if (location.pathname === '/' && !sessionStorage.getItem('${SEEN_KEY}') &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('${PENDING_CLASS}');
    }
  } catch (e) {}
})();
`
