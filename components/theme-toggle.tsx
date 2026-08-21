'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { MoonIcon, SunIcon } from './icons'
import { SPRING } from './motion'

export function ThemeToggle() {
  const [dark, setDark] = useState(true)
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
    localStorage.setItem('aurora-theme', next ? 'dark' : 'light')
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next ? '#080910' : '#f4f6fb')
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      transition={SPRING}
      className="grid h-10 w-10 cursor-pointer place-items-center overflow-hidden rounded-[0.75rem] border"
      style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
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
          {mounted && dark ? <SunIcon className="h-[18px] w-[18px]" /> : <MoonIcon className="h-[18px] w-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

/**
 * Applies the stored theme before paint so there is no light/dark flash.
 * Injected in <head> via dangerouslySetInnerHTML in the root layout.
 */
export const themeInitScript = `
(function(){
  document.documentElement.classList.add('js');
  try {
    var stored = localStorage.getItem('aurora-theme');
    var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    var dark = stored ? stored === 'dark' : !prefersLight;
    document.documentElement.classList.toggle('dark', dark);
  } catch (e) {}
})();
`
