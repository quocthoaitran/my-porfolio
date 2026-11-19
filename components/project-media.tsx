import Image from 'next/image'

import { projectAddress } from '@/lib/motion/stack'
import { urlForImage } from '@/sanity/image'
import type { Project } from '@/lib/types'

import { ParallaxLayer } from './scroll-motion'
import { Safari } from './ui/safari'

/**
 * Project cover in a Safari window: the address bar names the live site and
 * the screenshot drifts inside the screen, easing in on hover.
 * Falls back to a shimmering skeleton of a page when there is no image yet, so
 * the layout never looks broken.
 *
 * With a live url the whole window links to it and shows the "View" cursor.
 * The link is a pointer shortcut only (out of the tab order, hidden from
 * assistive tech): the "Visit live site" button beside it is the accessible one.
 */
export function ProjectMedia({ project }: { project: Project }) {
  // CMS image wins; the captured screenshot in public/ is the fallback.
  const src = urlForImage(project.cover, 1400) ?? project.coverUrl ?? null

  const frame = (
    <Safari url={projectAddress(project)} screenClassName="media-ring bg-(--sunken)">
      {src ? (
        // 8% overhang below the frame covers the upward drift
        <ParallaxLayer className="absolute inset-x-0 top-0 h-[108%]">
          <Image
            src={src}
            alt={project.coverAlt || project.title}
            fill
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-cover object-top transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        </ParallaxLayer>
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
    </Safari>
  )

  if (!project.url) return <div className="group">{frame}</div>

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      data-cursor="View"
      className="group block"
    >
      {frame}
    </a>
  )
}
