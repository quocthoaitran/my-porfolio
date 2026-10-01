'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

/** The same three slabs as the WebGL scene, drawn flat in CSS 3D. Shown while
 *  three.js loads and on devices without WebGL, so the hero never has a hole. */
function StaticStack() {
  return (
    <div className="stage-fallback" aria-hidden="true">
      <div
        className="slab"
        style={{ background: 'var(--ember)', transform: 'rotateX(22deg) rotateY(-28deg) translate3d(8%, 22%, -60px)' }}
      />
      <div
        className="slab"
        style={{ background: '#18181b', transform: 'rotateX(22deg) rotateY(-28deg) translate3d(0, 0, 0)' }}
      />
      <div
        className="slab"
        style={{
          background: '#fafafa',
          border: '1px solid var(--line)',
          transform: 'rotateX(22deg) rotateY(-28deg) translate3d(-10%, -22%, 60px)',
        }}
      />
    </div>
  )
}

// three.js is ~150KB gzipped: keep it out of the server render and the main bundle.
const HeroScene = dynamic(() => import('./hero-scene'), { ssr: false, loading: () => <StaticStack /> })

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Hosts the WebGL scene. Deliberately free of Motion: the canvas owns its own
 * render loop, and the entrance is a CSS keyframe on `.stage`.
 */
export function HeroStage() {
  const ref = useRef<HTMLDivElement>(null)
  const [webgl, setWebgl] = useState<boolean | null>(null)
  const [visible, setVisible] = useState(true)
  const [reduced, setReduced] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    setWebgl(hasWebGL())

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setReduced(motionQuery.matches)
    syncMotion()
    motionQuery.addEventListener('change', syncMotion)

    const root = document.documentElement
    const syncTheme = () => setDark(root.classList.contains('dark'))
    syncTheme()
    const themeObserver = new MutationObserver(syncTheme)
    themeObserver.observe(root, { attributes: true, attributeFilter: ['class'] })

    // stop rendering frames once the hero scrolls away
    const el = ref.current
    const io = el ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting)) : null
    if (el && io) io.observe(el)

    return () => {
      motionQuery.removeEventListener('change', syncMotion)
      themeObserver.disconnect()
      io?.disconnect()
    }
  }, [])

  return (
    <div ref={ref} className="stage">
      {webgl ? <HeroScene animate={!reduced && visible} dark={dark} /> : <StaticStack />}
    </div>
  )
}
