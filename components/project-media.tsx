import Image from 'next/image'

import { placeholderWash } from '@/lib/accent'
import { urlForImage } from '@/sanity/image'
import type { Project } from '@/lib/types'

import { HoverLift } from './motion'

/**
 * Renders the project cover once media exists in the CMS; until then it draws an
 * aurora gradient panel so the layout is already final and nothing looks broken.
 */
/** Domain of a live project, used as the placeholder caption. */
function hostOf(url?: string): string | null {
  if (!url) return null
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}

export function ProjectMedia({ project, index }: { project: Project; index: number }) {
  // CMS image wins; the captured screenshot in public/ is the fallback.
  const src = urlForImage(project.cover, 1200) ?? project.coverUrl ?? null
  const wash = placeholderWash[index % placeholderWash.length]
  const host = hostOf(project.url)

  if (src) {
    return (
      <HoverLift className="glass iris-edge group relative aspect-[4/3] overflow-hidden">
        <Image
          src={src}
          alt={project.coverAlt || project.title}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </HoverLift>
    )
  }

  return (
    <HoverLift className="glass iris-edge relative aspect-[4/3] overflow-hidden p-6">
      <div className="absolute inset-0 opacity-70" style={{ background: wash }} aria-hidden="true" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full" style={{ background: 'var(--grad-b)' }} />
          <span className="h-3 w-3 rounded-full" style={{ background: 'var(--grad-d)' }} />
          <span className="h-3 w-3 rounded-full" style={{ background: 'var(--grad-c)' }} />
        </div>

        <p className="text-aurora text-center font-mono text-sm font-semibold">{project.title}</p>

        <div className="glass flex items-center justify-between px-4 py-3">
          <span className="muted font-mono text-xs">{project.tech.slice(0, 2).join(' · ')}</span>
          <span className="font-mono text-xs" style={{ color: 'var(--ink-c)' }}>
            {host ?? 'media soon'}
          </span>
        </div>
      </div>
    </HoverLift>
  )
}
