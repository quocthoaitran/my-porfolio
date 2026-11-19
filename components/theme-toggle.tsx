'use client'

import { Moon, Sun } from '@phosphor-icons/react/ssr'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

import { PENDING_CLASS, SEEN_KEY } from '@/lib/motion/intro'
import { revealRadius } from '@/lib/motion/theme'

import { SNAPPY } from './motion'

// Module scope: there is one document, so one in-flight theme transition at a time.
let latestTransition: ViewTransition | null = null

export function ThemeToggle() {
  const [dark, setDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
    setMounted(true)
  }, [])

  function applyTheme(next: boolean) {
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('aurora-theme', next ? 'dark' : 'light')
    } catch {}
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute('content', next ? '#09090b' : '#fafafa'))
  }

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    // Read the DOM rather than state so the button can never desync from the
    // class the init script applied.
    const next = !document.documentElement.classList.contains('dark')
    const root = document.documentElement

    // Keyboard activation reports 0,0 coordinates; fall back to the button centre.
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX || rect.left + rect.width / 2
    const y = event.clientY || rect.top + rect.height / 2

    // Checked at click time so server and client render the same tree.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof document.startViewTransition !== 'function') {
      applyTheme(next)
      return
    }

    // Scoped class keeps the root view-transition rules away from route transitions.
    root.classList.add('theme-transition')
    const transition = document.startViewTransition(() => {
      flushSync(() => applyTheme(next))
    })
    transition.ready
      .then(() => {
        const radius = revealRadius(x, y, window.innerWidth, window.innerHeight)
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 500,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {})
    latestTransition = transition
    // A second click starts a new transition before this one finishes; only the
    // latest may drop the class, or the newer reveal would lose its rules mid-way.
    const cleanup = () => {
      if (latestTransition !== transition) return
      latestTransition = null
      root.classList.remove('theme-transition')
    }
    transition.finished.then(cleanup, cleanup)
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
