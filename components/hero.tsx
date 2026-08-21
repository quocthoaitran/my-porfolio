import Image from 'next/image'

import { urlForImage } from '@/sanity/image'
import type { SiteSettings } from '@/lib/types'

import { ArrowRightIcon, DownloadIcon } from './icons'
import { Reveal, Stagger, StaggerItem } from './motion'

const chips = [
  { label: 'next.js', value: '15', className: 'left-[-6%] top-[14%]', warm: false },
  { label: 'nest.js', value: 'micro', className: 'right-[-8%] top-[36%] d1', warm: true },
  { label: 'kafka', value: '+ redis', className: 'bottom-[16%] left-[-10%] d2', warm: false },
  { label: 'ts', value: 'strict', className: 'bottom-[2%] right-[6%] d3', warm: true },
]

export function Hero({ settings }: { settings: SiteSettings }) {
  const avatar = urlForImage(settings.avatar, 900)

  return (
    <section className="mx-auto grid min-h-[100dvh] max-w-[1280px] items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1.05fr_.95fr] lg:pt-36">
      {/* the hero copy cascades in, 100ms between blocks */}
      <Stagger>
        <StaggerItem>
        <span className="glass label-caps inline-flex items-center gap-2 px-3.5 py-1.5" style={{ borderRadius: 999 }}>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: 'var(--grad-c)' }} />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: 'var(--grad-c)' }} />
          </span>
          {settings.availability}
        </span>
        </StaggerItem>

        <StaggerItem>
        <h1 className="mt-6 text-[clamp(2.5rem,5.4vw,4rem)] font-bold leading-[1.06] tracking-tight">
          {settings.headlineLead} <span className="text-aurora">{settings.headlineAccent}</span>
          <br className="hidden sm:block" /> {settings.headlineTail}
        </h1>
        </StaggerItem>

        <StaggerItem>
          <p className="muted mt-6 max-w-[60ch] text-[1.05rem] leading-[1.65]">{settings.intro}</p>
        </StaggerItem>

        <StaggerItem>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#work"
            className="btn-primary inline-flex cursor-pointer items-center justify-center gap-2 px-7 py-3.5 text-[0.95rem] transition-all"
          >
            View selected work
            <ArrowRightIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={settings.resumeUrl}
            download
            className="btn-ghost inline-flex cursor-pointer items-center justify-center gap-2 px-7 py-3.5 text-[0.95rem] transition-all"
          >
            <DownloadIcon className="h-[18px] w-[18px]" />
            Download résumé
          </a>
        </div>
        </StaggerItem>

        <StaggerItem>
        <dl className="mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
          {settings.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              {/* fixed label box keeps the values on one baseline when a label wraps */}
              <dt className="label-caps faint min-h-[2.8em] leading-[1.35]">{stat.label}</dt>
              <dd className="text-aurora mt-1 text-2xl font-bold">{stat.value}</dd>
            </div>
          ))}
        </dl>
        </StaggerItem>
      </Stagger>

      <Reveal delay={0.15} className="stage relative mx-auto flex w-full max-w-[440px] items-center justify-center">
        <div className="orb-wrap relative aspect-square w-full">
          <div className="aurora-ring" aria-hidden="true" />
          <div className="aurora-ring aurora-ring-2" aria-hidden="true" />
          <div className="aurora-ring aurora-ring-3" aria-hidden="true" />

          {avatar ? (
            <div className="absolute inset-[16%] overflow-hidden rounded-full" style={{ boxShadow: '0 0 90px -10px rgba(0,128,255,.65)' }}>
              <Image src={avatar} alt={settings.name} fill sizes="(max-width: 1024px) 60vw, 320px" className="object-cover" priority />
            </div>
          ) : (
            <div className="orb-core absolute inset-[16%] rounded-full" aria-hidden="true" />
          )}

          {chips.map((chip) => (
            <div
              key={chip.label}
              className={`chip-float glass absolute px-3.5 py-2 font-mono text-[0.7rem] ${chip.className}`}
              style={{ borderRadius: '0.75rem' }}
            >
              <span className={`font-semibold ${chip.warm ? 'text-aurora-warm' : 'text-aurora'}`}>{chip.label}</span> {chip.value}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
