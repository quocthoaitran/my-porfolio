import { ArrowDown, DownloadSimple } from '@phosphor-icons/react/ssr'
import Image from 'next/image'

import { urlForImage } from '@/sanity/image'
import type { SiteSettings } from '@/lib/types'

import { HeroStage } from './hero-stage'
import { LocalTime } from './local-time'
import { MagneticLink } from './magnetic'
import { Stagger, StaggerItem } from './motion'

export function Hero({ settings }: { settings: SiteSettings }) {
  const avatar = urlForImage(settings.avatar, 96)

  return (
    <section className="shell grid min-h-dvh items-center gap-8 pb-16 pt-28 md:pt-32 lg:grid-cols-12 lg:gap-6 lg:pb-12">
      <Stagger immediate className="lg:col-span-7">
        <StaggerItem>
          <p className="chip gap-2.5 py-2! pl-2.5! pr-3!">
            {avatar ? (
              <Image src={avatar} alt="" width={20} height={20} className="h-5 w-5 rounded-full object-cover" priority />
            ) : (
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inset-0 animate-breathe rounded-full bg-ember" />
                <span className="relative h-2 w-2 rounded-full bg-ember" />
              </span>
            )}
            <span className="text-(--text)">{settings.availability}</span>
            <span className="hidden h-3 w-px bg-(--line-strong) sm:block" aria-hidden="true" />
            <span className="hidden sm:inline">
              Da Nang <LocalTime />
            </span>
          </p>
        </StaggerItem>

        <StaggerItem>
          <h1 className="strong mt-8 max-w-[15ch] text-4xl font-semibold leading-none tracking-tighter sm:text-5xl md:text-6xl">
            {settings.headlineLead} <span className="text-ember">{settings.headlineAccent}</span>{' '}
            <span className="faint">{settings.headlineTail}</span>
          </h1>
        </StaggerItem>

        <StaggerItem>
          <p className="muted mt-7 max-w-[58ch] text-base leading-relaxed md:text-lg">{settings.intro}</p>
        </StaggerItem>

        <StaggerItem>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <MagneticLink href="#work" className="btn btn-primary">
              View selected work
              <ArrowDown className="h-4 w-4" />
            </MagneticLink>
            <a href={settings.resumeUrl} download className="btn btn-outline">
              <DownloadSimple className="h-4 w-4" />
              Download résumé
            </a>
          </div>
        </StaggerItem>

        <StaggerItem>
          <dl className="mt-14 grid max-w-xl grid-cols-2 gap-y-6 border-t border-(--line) pt-6 sm:grid-cols-4">
            {settings.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col-reverse gap-1.5 ${i % 2 === 1 ? 'border-l border-(--line) pl-5' : ''} ${i > 0 ? 'sm:border-l sm:border-(--line) sm:pl-5' : ''}`}
              >
                <dt className="meta">{stat.label}</dt>
                <dd className="strong font-mono text-2xl font-medium tracking-tight">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </StaggerItem>
      </Stagger>

      <figure className="relative mx-auto w-full max-w-130 lg:col-span-5 lg:max-w-none">
        <HeroStage />
        <figcaption className="meta mt-2 flex items-center justify-between border-t border-(--line) pt-3">
          <span>fig. 01 — interface / service / data</span>
          <span className="hidden sm:inline">one engineer, whole stack</span>
        </figcaption>
      </figure>
    </section>
  )
}
