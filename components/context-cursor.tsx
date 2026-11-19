'use client'

import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cursorLabelFor, type CursorLabel } from '@/lib/motion/cursor'
import { usePrefersReducedMotion } from '@/lib/motion/reduced'

const DOT = { stiffness: 1000, damping: 50 }
const RING = { stiffness: 300, damping: 30 }

/**
 * Dot + trailing ring that follows a fine pointer and grows into a labelled
 * pill over `[data-cursor]` targets. Renders nothing on touch or reduced motion.
 * Pointer position goes straight into motion values: no React state per move.
 */
export function ContextCursor() {
  const reduced = usePrefersReducedMotion()
  // matchMedia is client-only; start false so the server and first client render agree
  const [fine, setFine] = useState(false)
  const [label, setLabel] = useState<CursorLabel | null>(null)
  const [visible, setVisible] = useState(false)
  const labelRef = useRef<CursorLabel | null>(null)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const dotX = useSpring(x, DOT)
  const dotY = useSpring(y, DOT)
  const ringX = useSpring(x, RING)
  const ringY = useSpring(y, RING)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const sync = () => setFine(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const active = fine && !reduced

  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    root.classList.add('has-cursor')

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible((v) => (v ? v : true))
    }
    const onOver = (e: PointerEvent) => {
      const next = cursorLabelFor(e.target instanceof Element ? e.target : null)
      if (next !== labelRef.current) {
        labelRef.current = next
        setLabel(next)
      }
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      root.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [active, x, y])

  if (!active) return null

  const size = label ? 72 : 36
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s' }}>
      <motion.div
        className="absolute top-0 left-0 flex items-center justify-center rounded-full border"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: size,
          height: size,
          backgroundColor: label ? 'var(--ember)' : 'rgba(224, 89, 42, 0)',
          borderColor: label ? 'var(--ember)' : 'var(--strong)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <span
          className="font-mono text-[11px] font-medium tracking-wider text-white uppercase"
          style={{ opacity: label ? 1 : 0, transition: 'opacity 0.15s' }}
        >
          {label}
        </span>
      </motion.div>
      <motion.div
        className="absolute top-0 left-0 size-2 rounded-full bg-[var(--ember)]"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%', opacity: label ? 0 : 1 }}
      />
    </div>
  )
}
