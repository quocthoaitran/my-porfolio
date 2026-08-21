import type { Project } from '@/lib/types'

import { ArrowRightIcon } from './icons'
import { ProjectMedia } from './project-media'
import { HoverLift, Reveal } from './motion'

function TechList({ tech, small = false }: { tech: string[]; small?: boolean }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${small ? 'mt-5' : 'mt-6'}`}>
      {tech.map((t) => (
        <li key={t} className={`glass muted ${small ? 'px-2.5 py-1 text-[0.7rem]' : 'px-3 py-1.5 text-xs'} font-mono`}>
          {t}
        </li>
      ))}
    </ul>
  )
}

export function Work({ projects }: { projects: Project[] }) {
  const features = projects.filter((p) => p.layout !== 'compact')
  const compact = projects.filter((p) => p.layout === 'compact')

  return (
    <section id="work" className="section-gap mx-auto max-w-[1280px] px-6">
      <Reveal className="max-w-[62ch]">
        <p className="label-caps faint">Selected work</p>
        <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight">
          Platforms I&apos;ve <span className="text-aurora">shipped</span>
        </h2>
        <p className="muted mt-4 leading-[1.65]">
          A slice of the last four years — commercial products, real users, real constraints.
        </p>
      </Reveal>

      <div className="mt-14 flex flex-col gap-[clamp(3rem,6vw,5rem)]">
        {/* zig-zag feature rows */}
        {features.map((project, i) => {
          const reversed = i % 2 === 1
          return (
            <Reveal key={project._id} as="article" className="grid items-center gap-8 md:grid-cols-2">
              <div className={reversed ? 'md:order-1' : ''}>
                <ProjectMedia project={project} index={i} />
              </div>
              <div className={reversed ? '' : 'md:order-1'}>
                <p className="label-caps faint">{project.meta}</p>
                <h3 className="mt-3 text-2xl font-bold tracking-tight">{project.title}</h3>
                <p className="muted mt-4 leading-[1.65]">{project.description}</p>
                <TechList tech={project.tech} />
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
                    style={{ color: 'var(--ink-a)' }}
                  >
                    Visit site
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Reveal>
          )
        })}

        {/* compact trio */}
        {compact.length > 0 && (
          <Reveal className="grid gap-5 lg:grid-cols-3">
            {compact.map((project) => (
              <HoverLift key={project._id} as="article" className="glass iris-edge p-7">
                <p className="label-caps faint">{project.meta}</p>
                <h3 className="mt-2 text-lg font-bold tracking-tight">{project.title}</h3>
                <p className="muted mt-3 text-sm leading-[1.65]">{project.description}</p>
                <TechList tech={project.tech} small />
              </HoverLift>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  )
}
