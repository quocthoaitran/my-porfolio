'use client'

import { CaretLeft, CaretRight, Quotes } from '@phosphor-icons/react'
import { animate, motion, useMotionValue, useTransform, type AnimationPlaybackControls } from 'motion/react'
import Image from 'next/image'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import type { MotionValue } from 'motion/react'

import { cardTilt, snapIndex } from '@/lib/motion/carousel'
import { usePrefersReducedMotion } from '@/lib/motion/reduced'
import { urlForImage } from '@/sanity/image'
import type { Testimonial } from '@/lib/types'

import { SNAPPY } from './motion'

const GAP = 20

export function Monogram({ item, size }: { item: Testimonial; size: number }) {
  const avatar = urlForImage(item.avatar, size * 2)
  if (avatar) {
    return <Image src={avatar} alt="" width={size} height={size} className="rounded-full object-cover" style={{ width: size, height: size }} />
  }
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full border border-white/10 bg-linear-to-br from-zinc-700 to-zinc-900 font-mono text-xs font-medium text-zinc-50 shadow-inner"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {item.initials}
    </span>
  )
}

function Card({
  item,
  index,
  count,
  x,
  step,
  flat,
}: {
  item: Testimonial
  index: number
  count: number
  x: MotionValue<number>
  step: number
  flat: boolean
}) {
  // distance = card index minus the (fractional) current index. Before the
  // first measurement `step` is 0, so assume the track sits at card 0.
  const tilt = (v: number) => cardTilt(index + (step > 0 ? v / step : 0))
  const rotateY = useTransform(x, (v) => (flat ? 0 : tilt(v).rotateY))
  const scale = useTransform(x, (v) => (flat ? 1 : tilt(v).scale))
  const opacity = useTransform(x, (v) => (flat ? 1 : tilt(v).opacity))

  return (
    <motion.figure
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${count}`}
      className="panel flex w-(--card) shrink-0 select-none flex-col justify-between p-7 md:p-9"
      style={{ rotateY, scale, opacity }}
    >
      <Quotes className="h-7 w-7 text-ember" weight="fill" aria-hidden="true" />
      <blockquote className="strong mt-8 text-xl font-medium leading-[1.4] tracking-tight md:text-2xl">{item.quote}</blockquote>
      <figcaption className="mt-10 flex items-center gap-3 border-t border-(--line) pt-5">
        <Monogram item={item} size={40} />
        <span>
          <span className="strong block text-sm font-semibold">{item.author}</span>
          <span className="meta">{item.context}</span>
        </span>
      </figcaption>
    </motion.figure>
  )
}

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const reduced = usePrefersReducedMotion()
  const count = items.length
  const x = useMotionValue(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [step, setStep] = useState(0)
  // the snap in flight, so a new target, a resize or unmount can stop it
  const snapRef = useRef<AnimationPlaybackControls | null>(null)

  const stopSnap = useCallback(() => {
    snapRef.current?.stop()
    snapRef.current = null
  }, [])

  useEffect(() => stopSnap, [stopSnap])

  // Card width is CSS-driven; measure it so snapping follows responsive resizes.
  useLayoutEffect(() => {
    const first = trackRef.current?.firstElementChild as HTMLElement | null
    if (!first) return
    const measure = () => setStep(first.offsetWidth + GAP)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(first)
    return () => ro.disconnect()
  }, [])

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.min(count - 1, Math.max(0, next))
      setIndex(clamped)
      stopSnap()
      if (step <= 0) return
      if (reduced) x.set(-clamped * step)
      else snapRef.current = animate(x, -clamped * step, SNAPPY)
    },
    [count, step, reduced, x, stopSnap],
  )

  // Keep the track on the current card when the card width changes.
  useEffect(() => {
    if (step <= 0) return
    stopSnap()
    x.set(-index * step)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(index + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(index - 1)
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="mt-14 rounded-2xl outline-offset-4 md:mt-20"
    >
      <div className="overflow-x-clip py-6" style={{ perspective: 1200 }}>
        <motion.div
          ref={trackRef}
          data-cursor="Drag"
          drag="x"
          dragMomentum={false}
          dragElastic={0.12}
          dragConstraints={{ left: -(count - 1) * step, right: 0 }}
          onDragStart={stopSnap}
          onDragEnd={(_, info) => goTo(snapIndex(x.get(), info.velocity.x, step, count))}
          className="flex w-max cursor-grab [--card:min(82vw,520px)] px-[calc(50%-var(--card)/2)] touch-pan-y active:cursor-grabbing"
          style={{ x, gap: GAP, touchAction: 'pan-y', transformStyle: 'preserve-3d' }}
        >
          {items.map((item, i) => (
            <Card key={item._id} item={item} index={i} count={count} x={x} step={step} flat={reduced} />
          ))}
        </motion.div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous testimonial"
          // aria-disabled, not disabled: a disabled button drops keyboard focus at the end of the track
          aria-disabled={index === 0}
          onClick={() => {
            if (index === 0) return
            goTo(index - 1)
          }}
          className="grid h-11 w-11 place-items-center rounded-full border border-(--line) text-(--text) transition-opacity aria-disabled:cursor-default aria-disabled:opacity-30"
        >
          <CaretLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="meta tabular-nums" aria-live="polite">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          aria-label="Next testimonial"
          // aria-disabled, not disabled: a disabled button drops keyboard focus at the end of the track
          aria-disabled={index === count - 1}
          onClick={() => {
            if (index === count - 1) return
            goTo(index + 1)
          }}
          className="grid h-11 w-11 place-items-center rounded-full border border-(--line) text-(--text) transition-opacity aria-disabled:cursor-default aria-disabled:opacity-30"
        >
          <CaretRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
