import Image from 'next/image'

import { urlForImage } from '@/sanity/image'
import type { Project } from '@/lib/types'

/** Domain of a live project, used as the address-bar caption. */
function hostOf(url?: string): string | null {
  if (!url) return null
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}

/**
 * Project cover as a browser window resting in a sunken tray. Falls back to a
 * shimmering skeleton of a page when there is no image yet, so the layout
 * never looks broken.
 */
export function ProjectMedia({ project }: { project: Project }) {
  // CMS image wins; the captured screenshot in public/ is the fallback.
  const src = urlForImage(project.cover, 1400) ?? project.coverUrl ?? null
  const host = hostOf(project.url)

  return (
    <div className="group rounded-4xl border border-(--line) bg-(--sunken) p-2 sm:p-3">
      <div className="overflow-hidden rounded-3xl border border-(--line) bg-(--surface) shadow-(--shadow)">
        <div className="flex items-center gap-3 border-b border-(--line) px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-ember" />
            <span className="h-2.5 w-2.5 rounded-full bg-(--line-strong)" />
            <span className="h-2.5 w-2.5 rounded-full bg-(--line-strong)" />
          </span>
          <span className="meta mx-auto truncate rounded-full bg-(--sunken) px-3 py-1">{host ?? project.title}</span>
          <span className="w-10" aria-hidden="true" />
        </div>

        <div className="relative aspect-16/10 overflow-hidden">
          {src ? (
            <Image
              src={src}
              alt={project.coverAlt || project.title}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
            />
          ) : (
            <div className="relative grid h-full place-items-center overflow-hidden p-8" aria-hidden="true">
              <div className="w-full max-w-72 space-y-3">
                <div className="h-3 w-2/3 rounded-full bg-(--line-strong)" />
                <div className="h-2 w-full rounded-full bg-(--line)" />
                <div className="h-2 w-5/6 rounded-full bg-(--line)" />
                <div className="mt-6 h-8 w-28 rounded-full bg-(--ember-soft)" />
              </div>
              <div className="absolute inset-0 animate-shimmer bg-linear-to-r from-transparent via-white/30 to-transparent dark:via-white/5" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
