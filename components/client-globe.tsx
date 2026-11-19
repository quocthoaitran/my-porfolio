'use client'

import { useInView } from 'motion/react'
import dynamic from 'next/dynamic'
import { useMemo, useRef, useSyncExternalStore } from 'react'

import { CLIENT_LOCATIONS, toCobeMarkers } from '@/lib/motion/geo'
import { usePrefersReducedMotion } from '@/lib/motion/reduced'

// cobe + WebGL stay out of the main bundle until the section is near the viewport.
const Globe = dynamic(() => import('./ui/globe').then((m) => m.Globe), { ssr: false })

/** Dark mode is the `.dark` class on <html>; observe it rather than adding a theme context. */
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}
const isDark = () => document.documentElement.classList.contains('dark')

// cobe's documented location -> angles mapping, for the home marker.
const HOME = CLIENT_LOCATIONS.find((l) => l.home) ?? CLIENT_LOCATIONS[0]
const HOME_PHI = Math.PI - ((HOME.lng * Math.PI) / 180 - Math.PI / 2)
const HOME_THETA = (HOME.lat * Math.PI) / 180

type RGB = [number, number, number]

function tokenColor(name: string, scale = 1): RGB {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const hex = raw.replace('#', '')
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex
  const n = parseInt(full, 16)
  if (full.length !== 6 || Number.isNaN(n)) return [scale, scale, scale]
  return [((n >> 16) & 255) / 255 * scale, ((n >> 8) & 255) / 255 * scale, (n & 255) / 255 * scale]
}

/**
 * Client locations on a slowly turning globe. Installed cobe has no arcs, so
 * Da Nang is the larger marker. Mounted the first time it comes near the
 * viewport and kept mounted after that; the WebGL loop is paused off-screen
 * instead of tearing the context down and rebuilding it on every re-entry.
 */
export function ClientGlobe({ className }: { className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const near = useInView(boxRef, { margin: '200px' })
  const reached = useInView(boxRef, { margin: '200px', once: true })
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false)
  const active = reached

  // New config object on theme change makes the Globe re-init with new colours.
  const config = useMemo(() => {
    if (!active) return undefined
    return {
      width: 800,
      height: 800,
      onRender: () => {},
      devicePixelRatio: 2,
      // Reduced motion holds still, so start with Da Nang facing the viewer.
      phi: reduced ? HOME_PHI : 0,
      theta: reduced ? HOME_THETA : 0.3,
      dark: dark ? 1 : 0,
      diffuse: dark ? 1.2 : 0.6,
      mapSamples: 16000,
      mapBrightness: dark ? 4 : 1.2,
      baseColor: tokenColor(dark ? '--faint' : '--line-strong', dark ? 0.6 : 1),
      markerColor: tokenColor('--ember'),
      glowColor: tokenColor(dark ? '--sunken' : '--bg'),
      markers: toCobeMarkers(CLIENT_LOCATIONS),
    }
  }, [active, dark, reduced])

  return (
    <figure className={className}>
      {/* Fixed square: the box is identical on server and client, so nothing shifts when the canvas arrives. */}
      <div ref={boxRef} className="relative aspect-square w-full" aria-hidden="true">
        {active && config && <Globe config={config} rotate={!reduced} paused={!near} />}
      </div>
      <figcaption className="meta mt-3 text-center">UK · France · Malaysia · Australia · Hong Kong</figcaption>
    </figure>
  )
}
