import { ArrowUpRight } from '@phosphor-icons/react/ssr'

import type { Project } from '@/lib/types'

import { FrameReveal, Reveal } from './motion'
import { ProjectMedia } from './project-media'
import { SectionHeader } from './section-header'

function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="meta flex flex-wrap gap-x-2 gap-y-1">
      {tech.map((t, i) => (
        <li key={t} className="flex items-center gap-2">
          {i > 0 && <span className="text-(--line-strong)">/</span>}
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
    <section id="work" className="section shell">
      <SectionHeader
        index="01"
        eyebrow="Selected work"
        title="Platforms I've shipped, and still answer for."
        aside="A slice of the last four years: commercial products with real users, real money moving through them and real constraints."
      />

      {features.length === 0 ? (
        <p className="glass meta mt-16 rounded-[2.5rem] p-10 text-center">Case studies are being written up. The résumé has the full list for now.</p>
      ) : (
        <div className="mt-16 flex flex-col gap-[clamp(4.5rem,9vw,8rem)] md:mt-24">
          {features.map((project, i) => {
            const reversed = i % 2 === 1
            return (
              <article key={project._id} className="grid items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-14">
                {/* the frame grows toward its copy */}
                <FrameReveal anchor={reversed ? 'right' : 'left'} className={`md:col-span-7 ${reversed ? 'md:order-2' : ''}`}>
                  <ProjectMedia project={project} />
                </FrameReveal>

                <Reveal delay={0.12} className={`md:col-span-5 ${reversed ? 'md:order-1' : ''}`}>
                  <div className="flex items-baseline gap-4 border-b border-(--line) pb-4">
                    <span className="font-mono text-sm text-ember">{String(i + 1).padStart(2, '0')}</span>
                    <p className="meta">{project.meta}</p>
                  </div>
                  <h3 className="strong mt-6 text-3xl font-semibold leading-[1.1] tracking-tighter md:text-4xl">
                    {project.title}
                  </h3>
                  <p className="muted mt-5 text-[15px] leading-relaxed">{project.description}</p>
                  <div className="mt-6">
                    <TechList tech={project.tech} />
                  </div>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-glass group/link mt-8 py-2.5! text-sm!"
                    >
                      Visit live site
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </a>
                  )}
                </Reveal>
              </article>
            )
          })}
        </div>
      )}

      {compact.length > 0 && (
        <div className="mt-28 md:mt-36">
          <Reveal className="flex items-baseline justify-between border-b border-(--line) pb-4">
            <h3 className="eyebrow">Also shipped</h3>
            <span className="meta">{String(compact.length).padStart(2, '0')} projects</span>
          </Reveal>
          <ul className="divide-y divide-(--line)">
            {compact.map((project, i) => (
              <Reveal
                key={project._id}
                as="li"
                delay={i * 0.06}
                className="grid gap-3 py-8 transition-colors duration-300 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <div className="md:col-span-4">
                  <h4 className="strong text-xl font-semibold tracking-tight md:text-2xl">{project.title}</h4>
                  <p className="meta mt-2">{project.meta}</p>
                </div>
                <div className="md:col-span-8">
                  <p className="muted max-w-[68ch] text-[15px] leading-relaxed">{project.description}</p>
                  <div className="mt-4">
                    <TechList tech={project.tech} />
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
