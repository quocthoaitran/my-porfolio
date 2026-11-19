"use client"

import { useEffect, useRef } from "react"
import createGlobe, { type COBEOptions } from "cobe"
import { useMotionValue, useSpring } from "motion/react"

import { clsx } from 'clsx'

const MOVEMENT_DAMPING = 1400

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 16000,
  mapBrightness: 1.2,
  baseColor: [1, 1, 1],
  markerColor: [251 / 255, 100 / 255, 21 / 255],
  glowColor: [1, 1, 1],
  markers: [
    { location: [14.5995, 120.9842], size: 0.03 },
    { location: [19.076, 72.8777], size: 0.1 },
    { location: [23.8103, 90.4125], size: 0.05 },
    { location: [30.0444, 31.2357], size: 0.07 },
    { location: [39.9042, 116.4074], size: 0.08 },
    { location: [-23.5505, -46.6333], size: 0.1 },
    { location: [19.4326, -99.1332], size: 0.1 },
    { location: [40.7128, -74.006], size: 0.1 },
    { location: [34.6937, 135.5022], size: 0.05 },
    { location: [41.0082, 28.9784], size: 0.06 },
  ],
}

export function Globe({
  className,
  config = GLOBE_CONFIG,
  rotate = true,
  paused = false,
}: {
  className?: string
  config?: COBEOptions
  /** False holds the globe at `config.phi` (reduced motion); dragging still turns it. */
  rotate?: boolean
  /** Stops the WebGL render loop (off-screen) without tearing the globe down. */
  paused?: boolean
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const globeRef = useRef<ReturnType<typeof createGlobe> | null>(null)
  const pausedRef = useRef(paused)
  pausedRef.current = paused
  const phiRef = useRef(config.phi)
  const widthRef = useRef(0)
  const pointerInteracting = useRef<number | null>(null)

  const r = useMotionValue(0)
  const rs = useSpring(r, {
    mass: 1,
    damping: 30,
    stiffness: 100,
  })

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    // A fresh canvas per run (theme change, Strict Mode re-run): the old one is
    // removed with its globe and its context is garbage-collected. Never call
    // loseContext here — cobe compiles its program after the map texture loads
    // asynchronously, and a lost context makes that late compile throw.
    const canvas = document.createElement("canvas")
    canvas.className =
      "size-full opacity-0 transition-opacity duration-500 contain-[layout_paint_size] cursor-grab"
    host.appendChild(canvas)

    const setGrab = (value: number | null) => {
      pointerInteracting.current = value
      canvas.style.cursor = value !== null ? "grabbing" : "grab"
    }
    const move = (clientX: number) => {
      if (pointerInteracting.current === null) return
      r.set(r.get() + (clientX - pointerInteracting.current) / MOVEMENT_DAMPING)
    }
    const onPointerDown = (e: PointerEvent) => setGrab(e.clientX)
    const onPointerUp = () => setGrab(null)
    const onMouseMove = (e: MouseEvent) => move(e.clientX)
    const onTouchMove = (e: TouchEvent) => e.touches[0] && move(e.touches[0].clientX)
    canvas.addEventListener("pointerdown", onPointerDown)
    canvas.addEventListener("pointerup", onPointerUp)
    canvas.addEventListener("pointerout", onPointerUp)
    canvas.addEventListener("mousemove", onMouseMove)
    canvas.addEventListener("touchmove", onTouchMove, { passive: true })

    const onResize = () => {
      widthRef.current = canvas.offsetWidth
    }

    window.addEventListener("resize", onResize)
    onResize()

    const globe = createGlobe(canvas, {
      ...config,
      width: widthRef.current * 2,
      height: widthRef.current * 2,
      onRender: (state) => {
        if (rotate && !pointerInteracting.current) phiRef.current += 0.005
        state.phi = phiRef.current + rs.get()
        state.width = widthRef.current * 2
        state.height = widthRef.current * 2
      },
    })

    globeRef.current = globe
    if (pausedRef.current) globe.toggle(false)

    const fade = setTimeout(() => (canvas.style.opacity = "1"), 0)
    return () => {
      clearTimeout(fade)
      globe.destroy()
      globeRef.current = null
      window.removeEventListener("resize", onResize)
      pointerInteracting.current = null
      canvas.remove()
    }
  }, [r, rs, config, rotate])

  useEffect(() => {
    globeRef.current?.toggle(!paused)
  }, [paused])

  return (
    <div
      ref={hostRef}
      className={clsx(
        "absolute inset-0 mx-auto aspect-square w-full max-w-150",
        className
      )}
    />
  )
}
