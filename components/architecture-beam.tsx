'use client'

import { useInView } from 'motion/react'
import { useRef, type RefObject } from 'react'

import { cn } from '@/lib/utils'

import { AnimatedBeam } from './ui/animated-beam'
import { usePrefersReducedMotion } from '@/lib/motion/reduced'

const GRADIENT_STOP = 'color-mix(in srgb, var(--ember) 25%, transparent)'

/** Grid cell per node: 2 columns stacked on phones, a left-to-right flow from md up. */
const POS = {
  next: 'col-start-1 row-start-1 md:col-start-1 md:row-start-2',
  nest: 'col-start-1 row-start-2 md:col-start-2 md:row-start-2',
  stripe: 'col-start-2 row-start-2 md:col-start-2 md:row-start-1',
  kafka: 'col-start-1 row-start-3 md:col-start-3 md:row-start-2',
  postgres: 'col-start-2 row-start-3 md:col-start-4 md:row-start-1',
  redis: 'col-start-2 row-start-4 md:col-start-4 md:row-start-3',
}

function Node({
  label,
  className,
  nodeRef,
  accent,
}: {
  label: string
  className: string
  nodeRef: RefObject<HTMLDivElement | null>
  accent?: boolean
}) {
  return (
    <div className={cn('flex justify-center', className)}>
      <div
        ref={nodeRef}
        className={cn(
          'glass-pill relative z-10 justify-center px-4 py-2.5 font-mono text-xs tracking-tight strong sm:text-[13px]',
          accent && 'border-ember/60',
        )}
      >
        {label}
      </div>
    </div>
  )
}

/**
 * The typical request path as a node diagram. Beams only animate while the tile
 * is on screen and motion is allowed; otherwise the static lines remain.
 */
export function ArchitectureBeam() {
  const container = useRef<HTMLDivElement>(null)
  const next = useRef<HTMLDivElement>(null)
  const nest = useRef<HTMLDivElement>(null)
  const kafka = useRef<HTMLDivElement>(null)
  const postgres = useRef<HTMLDivElement>(null)
  const redis = useRef<HTMLDivElement>(null)
  const stripe = useRef<HTMLDivElement>(null)

  const inView = useInView(container, { margin: '-10% 0px' })
  const reduced = usePrefersReducedMotion()
  const animated = inView && !reduced

  const shared = {
    containerRef: container,
    animated,
    pathColor: 'currentColor',
    pathOpacity: 0.28,
    gradientStartColor: 'var(--ember)',
    gradientStopColor: GRADIENT_STOP,
    duration: 2.6,
  }

  return (
    <div className="flex flex-col p-6 sm:p-8">
      <span className="meta">Typical request path</span>

      <div
        ref={container}
        className="muted relative mt-6 grid grid-cols-2 gap-x-6 gap-y-12 pb-2 md:mt-8 md:grid-cols-4 md:grid-rows-3 md:gap-x-8 md:gap-y-6"
        aria-hidden="true"
      >
        <Node label="Next.js" nodeRef={next} className={POS.next} />
        <Node label="Nest.js API" nodeRef={nest} className={POS.nest} accent />
        <Node label="Stripe" nodeRef={stripe} className={POS.stripe} />
        <Node label="Kafka" nodeRef={kafka} className={POS.kafka} />
        <Node label="PostgreSQL" nodeRef={postgres} className={POS.postgres} />
        <Node label="Redis" nodeRef={redis} className={POS.redis} />

        <AnimatedBeam {...shared} fromRef={next} toRef={nest} />
        <AnimatedBeam {...shared} fromRef={nest} toRef={kafka} delay={0.5} />
        <AnimatedBeam {...shared} fromRef={kafka} toRef={postgres} curvature={36} delay={1} />
        <AnimatedBeam {...shared} fromRef={kafka} toRef={redis} curvature={-36} delay={1.3} />
        <AnimatedBeam {...shared} fromRef={stripe} toRef={nest} reverse delay={0.8} />
      </div>
    </div>
  )
}
