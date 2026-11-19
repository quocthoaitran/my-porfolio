'use client'

import { useEffect, useId, useRef, useState } from 'react'

import { cellAt, type Cell } from '@/lib/motion/grid'
import { usePrefersReducedMotion } from '@/lib/motion/reduced'
import { cn } from '@/lib/utils'

interface Lit extends Cell {
  key: number
}

// Enough for a fast sweep across the slab; older squares have faded anyway.
const MAX_TRAIL = 24

/**
 * Magic UI Interactive Grid Pattern, rebuilt for a large surface: the lines
 * are one SVG pattern instead of a rect per square, and only the lit squares
 * are elements. The square under the pointer holds its fill; squares it has
 * left fade out (`animate-grid-fade`), leaving a short trail.
 *
 * It listens on its parent, so squares light under the pointer even where
 * content sits on top of the grid. Mouse and pen only; static under reduced motion.
 */
export function InteractiveGridPattern({
  size = 48,
  className,
  lineClassName,
  cellClassName,
}: {
  /** Square edge in CSS pixels. */
  size?: number
  className?: string
  lineClassName?: string
  cellClassName?: string
}) {
  const patternId = useId()
  const ref = useRef<SVGSVGElement>(null)
  const reduced = usePrefersReducedMotion()
  const [current, setCurrent] = useState<Lit | null>(null)
  const [trail, setTrail] = useState<Lit[]>([])

  useEffect(() => {
    const svg = ref.current
    const host = svg?.parentElement
    if (!svg || !host || reduced) return

    let lit: Lit | null = null
    let nextKey = 0
    const release = () => {
      const left = lit
      if (left) setTrail((t) => [...t.slice(1 - MAX_TRAIL), left])
      lit = null
      setCurrent(null)
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const cell = cellAt(event.clientX, event.clientY, svg.getBoundingClientRect(), svg.clientWidth, size)
      if (!cell) return release()
      if (lit && lit.col === cell.col && lit.row === cell.row) return
      release()
      lit = { ...cell, key: nextKey++ }
      setCurrent(lit)
    }

    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', release)
    return () => {
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', release)
      setCurrent(null)
      setTrail([])
    }
  }, [reduced, size])

  const square = (cell: Lit) => ({ x: cell.col * size, y: cell.row * size, width: size, height: size })

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    >
      <defs>
        <pattern id={patternId} width={size} height={size} patternUnits="userSpaceOnUse">
          <path d={`M ${size} 0 L 0 0 0 ${size}`} fill="none" className={lineClassName} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      {trail.map((cell) => (
        <rect
          key={cell.key}
          {...square(cell)}
          className={cn('animate-grid-fade', cellClassName)}
          onAnimationEnd={() => setTrail((t) => t.filter((c) => c.key !== cell.key))}
        />
      ))}
      {current && <rect key={current.key} {...square(current)} className={cellClassName} />}
    </svg>
  )
}
