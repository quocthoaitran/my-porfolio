import { ArrowDown, DownloadSimple } from '@phosphor-icons/react/ssr'
import Image from 'next/image'

import { portraitSrc } from '@/sanity/image'
import type { SiteSettings } from '@/lib/types'

import { BorderBeam } from './ui/border-beam'
import { HeroHeadline } from './hero-headline'
import { HeroStage } from './hero-stage'
import { LocalTime } from './local-time'
import { MagneticLink } from './magnetic'
import { Stagger, StaggerItem } from './motion'
import { HeroExit } from './scroll-motion'
import { StatTicker } from './stat-ticker'

export function Hero({ settings }: { settings: SiteSettings }) {
  const portrait = portraitSrc(settings, 900)

  return (
    // grid-cols-1 pins the single mobile track to the viewport; an implicit auto
    // track would grow to the widest child's min-content and scroll sideways
    <section className="shell grid min-h-dvh grid-cols-1 items-center gap-12 pb-16 pt-28 md:pt-32 lg:grid-cols-12 lg:gap-6 lg:pb-12">
      <HeroExit layer="text" className="lg:col-span-7">
        <Stagger immediate waitForIntro>
          <StaggerItem>
            <p className="chip gap-2.5 py-2! pl-2.5! pr-3!">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inset-0 animate-breathe rounded-full bg-ember" />
                <span className="relative h-2 w-2 rounded-full bg-ember" />
              </span>
              <span className="text-(--text)">{settings.availability}</span>
              <span className="hidden h-3 w-px bg-(--line-strong) sm:block" aria-hidden="true" />
              <span className="hidden sm:inline">
                Da Nang <LocalTime />
              </span>
            </p>
          </StaggerItem>

          {/* not a StaggerItem: the headline runs its own per-character entrance */}
          <HeroHeadline
            lead={settings.headlineLead}
            accent={settings.headlineAccent}
            alternates={settings.headlineAccentAlternates}
            tail={settings.headlineTail}
          />

          {/* the mobile LCP element: never faded, so it counts from first paint */}
          <StaggerItem opaque>
            <p className="muted mt-7 max-w-[58ch] text-base leading-relaxed md:text-lg">{settings.intro}</p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MagneticLink href="#work" className="btn btn-primary">
                View selected work
                <ArrowDown className="h-4 w-4" />
              </MagneticLink>
              <a href={settings.resumeUrl} download className="btn btn-glass">
                <DownloadSimple className="h-4 w-4" />
                Download résumé
              </a>
            </div>
          </StaggerItem>

          <StaggerItem>
            <dl className="glass mt-14 grid max-w-xl grid-cols-2 gap-y-6 rounded-[1.75rem] px-6 py-5 sm:grid-cols-4">
              {settings.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  // justify-end is the top in column-reverse: values share a baseline even when a label wraps
                  className={`flex flex-col-reverse justify-end gap-1.5 ${i % 2 === 1 ? 'border-l border-(--line) pl-5' : ''} ${i > 0 ? 'sm:border-l sm:border-(--line) sm:pl-5' : ''}`}
                >
                  <dt className="meta">{stat.label}</dt>
                  <dd className="strong font-mono text-2xl font-medium tracking-tight">
                    <StatTicker value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </StaggerItem>
        </Stagger>
      </HeroExit>

      <HeroExit layer="stage" className="mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:mr-0 lg:max-w-[27rem]">
        <figure className="relative">
          {portrait && (
            <div className="portrait-frame">
              <Image
                src={portrait}
                alt={`Portrait of ${settings.name}`}
                fill
                priority
                sizes="(max-width: 640px) 384px, 448px"
                // multiply drops the photo's white backdrop into the frame's warm wash
                className="origin-[50%_30%] scale-[1.1] object-cover object-[50%_22%] mix-blend-multiply contrast-[1.06] saturate-[1.06]"
              />
              {/* ember light circling the frame; paused off-screen, absent under reduced motion */}
              <BorderBeam size={120} duration={8} colorFrom="var(--ember)" colorTo="transparent" />
              <div className="portrait-caption">
                <p className="truncate font-semibold tracking-tight">
                  {settings.name}
                  {settings.nickname && <span className="ml-1.5 font-medium text-ember">({settings.nickname})</span>}
                </p>
                <p className="mt-1 truncate font-mono text-xs opacity-70">{settings.role}</p>
              </div>
            </div>
          )}

          {/* no portrait yet: the 3D layer stack holds the column instead */}
          {!portrait && <HeroStage />}
        </figure>
      </HeroExit>
    </section>
  )
}
