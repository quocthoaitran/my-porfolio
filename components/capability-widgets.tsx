'use client'

import { Check } from '@phosphor-icons/react/ssr'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { memo, useEffect, useRef, useState } from 'react'

import type { IconName } from '@/lib/types'

import { SPRING } from './motion'
import { usePrefersReducedMotion } from '@/lib/motion/reduced'

/**
 * Small "alive" illustrations for the capability bento. Each one is memoized
 * and owns its own timer, so its ticks never re-render the section around it.
 * Timers only run while the widget is on screen and motion is allowed.
 */

function useLooping(ref: React.RefObject<Element | null>) {
  const inView = useInView(ref, { margin: '-10% 0px' })
  const reduced = usePrefersReducedMotion()
  return inView && !reduced
}

/* ---------- 1. Tenant switcher: one codebase, many brands ---------- */

const TENANTS = [
  // radius is the tenant's theme token, so the preview visibly re-skins on switch
  { id: 'audi', name: 'Audi UK', host: 'audi-uk.compare.local', tone: '#18181b', radius: 4 },
  { id: 'volvo', name: 'Volvo Cars', host: 'volvo-uk.compare.local', tone: '#3f3f46', radius: 10 },
  { id: 'motability', name: 'Motability', host: 'motability.compare.local', tone: '#71717a', radius: 16 },
  { id: 'lyon', name: 'Garage Bellecour', host: 'bellecour.mytry.local', tone: '#a1a1aa', radius: 999 },
]

const TenantSwitcher = memo(function TenantSwitcher() {
  const ref = useRef<HTMLDivElement>(null)
  const running = useLooping(ref)
  const [order, setOrder] = useState(TENANTS)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setOrder((o) => [...o.slice(1), o[0]]), 2400)
    return () => clearInterval(id)
  }, [running])

  const active = order[0]

  return (
    <div ref={ref} className="well flex h-full flex-col gap-4 p-4 sm:p-5" aria-hidden="true">
      <div className="flex items-center justify-between">
        <span className="meta">tenant.resolve(host)</span>
        <span className="meta flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-breathe rounded-full bg-ember" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-ember" />
          </span>
          live
        </span>
      </div>

      <ul className="flex flex-col gap-1.5">
        {order.map((t, i) => (
          <motion.li
            key={t.id}
            layout
            transition={SPRING}
            className={`flex items-center gap-3 rounded-2xl border px-3 py-2.5 ${
              i === 0 ? 'glass glass-strong' : 'border-transparent'
            }`}
          >
            <span
              className="h-6 w-6 shrink-0 rounded-md transition-colors duration-500"
              style={{ background: i === 0 ? 'var(--ember)' : t.tone }}
            />
            <span className="min-w-0 flex-1">
              <span className="strong block truncate text-sm font-medium">{t.name}</span>
              <span className="meta block truncate">{t.host}</span>
            </span>
            {i === 0 && (
              <motion.span
                layoutId="tenant-active"
                transition={SPRING}
                className="chip border-transparent! bg-(--ember-soft)! text-ember!"
              >
                active
              </motion.span>
            )}
          </motion.li>
        ))}
      </ul>

      <TenantPreview tenant={active} />

      <div className="mt-auto grid grid-cols-3 gap-1.5">
        {['theme', 'rbac', 'routes'].map((k) => (
          <motion.div
            key={`${active.id}-${k}`}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="glass rounded-xl px-2.5 py-2"
          >
            <span className="meta block">{k}</span>
            <span className="strong block font-mono text-xs">{active.id}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
})

/** The resolved tenant's storefront, drawn in blocks. Soaks up the lead card's
 *  spare height on desktop; collapses away where there is no room. */
function TenantPreview({ tenant }: { tenant: (typeof TENANTS)[number] }) {
  const r = tenant.radius
  return (
    <div className="glass hidden min-h-0 flex-1 flex-col overflow-hidden rounded-2xl md:flex">
      <div className="flex items-center gap-2 border-b border-(--glass-line) px-3 py-2">
        <span className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-(--line-strong)" />
          <span className="h-1.5 w-1.5 rounded-full bg-(--line-strong)" />
          <span className="h-1.5 w-1.5 rounded-full bg-(--line-strong)" />
        </span>
        <span className="meta truncate">{tenant.host}</span>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tenant.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35 }}
          className="flex flex-1 flex-col gap-3 p-4"
        >
          <div className="flex items-center justify-between">
            <span className="strong text-sm font-semibold tracking-tight">{tenant.name}</span>
            <span className="h-5 w-14 bg-ember" style={{ borderRadius: r }} />
          </div>
          <div className="flex flex-1 flex-col justify-end gap-2 bg-(--sunken) p-4" style={{ borderRadius: Math.min(r, 24) }}>
            <span className="h-3 w-3/5 rounded-full bg-(--line-strong)" />
            <span className="h-3 w-2/5 rounded-full bg-(--line-strong)" />
            <span className="mt-2 h-6 w-24 bg-(--text)" style={{ borderRadius: r }} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-12 border border-(--glass-line) bg-(--surface)" style={{ borderRadius: Math.min(r, 16) }} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ---------- 2. Migration terminal: typewriter over real-shaped commands ---------- */

const COMMANDS = [
  { cmd: 'nx g @nx/next:app portal-shell', out: 'apps/portal-shell created' },
  { cmd: 'git mv legacy/score apps/score-mfe', out: '214 files moved, history kept' },
  { cmd: 'nx affected -t test --base=main', out: '38 suites passed' },
]

const MigrationTerminal = memo(function MigrationTerminal() {
  const ref = useRef<HTMLDivElement>(null)
  const running = useLooping(ref)
  const [step, setStep] = useState(0)
  const [chars, setChars] = useState(0)

  const { cmd, out } = COMMANDS[step]
  const typed = chars >= cmd.length

  useEffect(() => {
    if (!running) return
    // type, then hold the output, then move to the next command
    const id = typed
      ? setTimeout(() => {
          setStep((s) => (s + 1) % COMMANDS.length)
          setChars(0)
        }, 2200)
      : setTimeout(() => setChars((c) => c + 1), 38 + ((chars * 7) % 30))
    return () => clearTimeout(id)
  }, [running, typed, chars])

  return (
    <div ref={ref} className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-[#18181b] text-[#e4e4e7] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-ember" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-2 font-mono text-[11px] text-white/45">~/ctos-monorepo</span>
      </div>
      <div className="flex-1 px-4 py-4 font-mono text-[12.5px] leading-6">
        {COMMANDS.slice(0, step).map((c) => (
          <p key={c.cmd} className="truncate text-white/35">
            $ {c.cmd}
          </p>
        ))}
        <p className="truncate">
          <span className="text-ember">$</span> {running ? cmd.slice(0, chars) : cmd}
          {!typed && running && <span className="ml-px inline-block h-3.5 w-1.75 translate-y-0.5 animate-caret bg-white/80" />}
        </p>
        <AnimatePresence>
          {(typed || !running) && (
            <motion.p
              key={out}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={SPRING}
              className="flex items-center gap-1.5 text-white/55"
            >
              <Check className="h-3 w-3 text-ember" weight="bold" />
              {out}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
})

/* ---------- 3. Web Vitals budget: bars breathe inside their thresholds ---------- */

// Thresholds are Google's "good" limits; readings drift within them to show a
// budget being held, not a specific measured report.
const VITALS = [
  { key: 'LCP', limit: 2.5, unit: 's', readings: [1.8, 2.1, 1.6, 1.9] },
  { key: 'INP', limit: 200, unit: 'ms', readings: [142, 168, 121, 155] },
  { key: 'CLS', limit: 0.1, unit: '', readings: [0.04, 0.06, 0.02, 0.05] },
]

function formatReading(v: number, unit: string) {
  if (unit === 's') return `${v.toFixed(1)}s`
  if (unit === 'ms') return `${Math.round(v)}ms`
  return v.toFixed(2)
}

const VitalsBudget = memo(function VitalsBudget() {
  const ref = useRef<HTMLDivElement>(null)
  const running = useLooping(ref)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setTick((t) => t + 1), 2600)
    return () => clearInterval(id)
  }, [running])

  return (
    <div ref={ref} className="well flex h-full flex-col justify-center gap-4 p-4 sm:p-5" aria-hidden="true">
      {VITALS.map((v) => {
        const value = v.readings[tick % v.readings.length]
        const ratio = value / v.limit
        return (
          <div key={v.key}>
            <div className="flex items-baseline justify-between">
              <span className="strong font-mono text-xs font-medium">{v.key}</span>
              <span className="meta">
                <span className="strong">{formatReading(value, v.unit)}</span> / {formatReading(v.limit, v.unit)}
              </span>
            </div>
            <div className="relative mt-2 h-1.5 overflow-hidden rounded-full bg-(--line)">
              <motion.div
                className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-(--strong)"
                initial={false}
                animate={{ scaleX: ratio }}
                transition={SPRING}
              />
            </div>
          </div>
        )
      })}
      <p className="meta flex items-center gap-1.5">
        <Check className="h-3 w-3 text-ember" weight="bold" />
        within budget on every build
      </p>
    </div>
  )
})

const widgets: Partial<Record<IconName, React.ComponentType>> = {
  grid: TenantSwitcher,
  code: MigrationTerminal,
  bolt: VitalsBudget,
}

export function CapabilityWidget({ icon }: { icon: IconName }) {
  const Widget = widgets[icon]
  return Widget ? <Widget /> : null
}
