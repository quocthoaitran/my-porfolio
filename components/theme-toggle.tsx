'use client'

import { useEffect, useState } from 'react'

import { MoonIcon, SunIcon } from './icons'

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
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="grid h-10 w-10 cursor-pointer place-items-center rounded-[0.75rem] border transition-all hover:scale-105"
      style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
    >
      {mounted && dark ? <SunIcon className="h-[18px] w-[18px]" /> : <MoonIcon className="h-[18px] w-[18px]" />}
    </button>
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
