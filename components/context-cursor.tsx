'use client'

import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cursorLabelFor, type CursorLabel } from '@/lib/motion/cursor'
import { usePrefersReducedMotion } from '@/lib/motion/reduced'

const DOT = { stiffness: 1000, damping: 50 }
const RING = { stiffness: 300, damping: 30 }
/** Resting ring is 36px: half of the 72px labelled pill. */
const RING_REST_SCALE = 0.5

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
    // pointerleave on <html> does not fire reliably when the pointer exits the window; mouseleave does
    root.addEventListener('mouseleave', onLeave)
    return () => {
      root.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      root.removeEventListener('mouseleave', onLeave)
    }
  }, [active, x, y])

  if (!active) return null

  // The ring is laid out at its labelled size and scaled down at rest, so a
  // state change only springs transform and opacity, never width or colour.
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[120]" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s' }}>
      <motion.div
        className="absolute top-0 left-0 grid size-[72px] place-items-center"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        initial={false}
        animate={{ scale: label ? 1 : RING_REST_SCALE }}
        transition={{ type: 'spring', ...RING }}
      >
        {/* 2px outline renders as 1px at rest scale */}
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-(--strong)"
          initial={false}
          animate={{ opacity: label ? 0 : 1 }}
          transition={{ duration: 0.15 }}
        />
        <motion.span
          className="absolute inset-0 rounded-full bg-ember"
          initial={false}
          animate={{ opacity: label ? 1 : 0 }}
          transition={{ duration: 0.15 }}
        />
        <span
          className="relative font-mono text-[11px] font-medium tracking-wider text-white uppercase"
          style={{ opacity: label ? 1 : 0, transition: 'opacity 0.15s' }}
        >
          {label}
        </span>
      </motion.div>
      <motion.div
        className="absolute top-0 left-0 size-2 rounded-full bg-ember"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%', opacity: label ? 0 : 1 }}
      />
    </div>
  )
}
