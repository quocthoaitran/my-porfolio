'use client'

import { ReactLenis, useLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import { usePathname } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'
import { ContextCursor } from '@/components/context-cursor'
import { Preloader } from '@/components/preloader'
import { isSiteRoute, NAV_OFFSET } from '@/lib/motion/site'
import { usePrefersReducedMotion } from '@/lib/motion/reduced'

const SMOOTH = { lerp: 0.1, smoothWheel: true, anchors: { offset: -NAV_OFFSET } }
// Reduced motion: Lenis stays mounted but inert (native wheel, native anchors
// via CSS scroll-padding). Keeping the tree identical to the server render
// avoids a hydration mismatch, since the server cannot know the preference.
const INERT = { smoothWheel: false, syncTouch: false, anchors: false, autoRaf: false }

/**
 * Site-only motion shell: Lenis smooth scroll, context cursor and the intro
 * preloader. Skipped on /studio.
 */
export function SiteMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const reduced = usePrefersReducedMotion()

  if (!isSiteRoute(pathname)) return <>{children}</>
  return (
    <ReactLenis root options={reduced ? INERT : SMOOTH}>
      {!reduced && <HashOnArrival />}
      <ContextCursor />
      <Preloader />
      {children}
    </ReactLenis>
  )
}

/**
 * Lenis `anchors` only covers same-page clicks. Arriving from another route
 * (`/privacy` -> `/#stack`) the browser jumps to the hash with no offset and
 * lands under the fixed navbar, so re-place it once here.
 */
function HashOnArrival() {
  const lenis = useLenis()
  const pathname = usePathname()

  useEffect(() => {
    if (!lenis) return
    const id = decodeURIComponent(window.location.hash.slice(1))
    const target = id ? document.getElementById(id) : null
    if (!target) return
    // On a client navigation (next/link) the router has just jumped to the hash
    // natively and Lenis has not seen that scroll yet, nor the new page height.
    // So: re-measure, and pass an absolute position from the real scrollY
    // instead of the element (Lenis would add its stale scroll to the rect).
    lenis.resize()
    const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
    lenis.scrollTo(top, { immediate: true, force: true })
  }, [lenis, pathname])

  return null
}
