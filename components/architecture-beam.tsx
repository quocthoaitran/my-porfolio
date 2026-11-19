'use client'

import { useInView } from 'motion/react'
import dynamic from 'next/dynamic'
import { useRef } from 'react'

// The diagram (nodes, SVG beams, their Motion gradients) stays out of the page
// bundle and loads only when the tile comes near the viewport. It is decorative
// (aria-hidden), so nothing is lost from the server HTML.
const ArchitectureDiagram = dynamic(() => import('./architecture-diagram').then((m) => m.ArchitectureDiagram), {
  ssr: false,
})

/**
 * Full-width capabilities tile: caption plus the request-path diagram. The box
 * has the diagram's height at each breakpoint (four rows on phones, three from
 * md) and is identical on server and client, so the diagram's arrival never
 * shifts layout.
 */
export function ArchitectureBeam() {
  const box = useRef<HTMLDivElement>(null)
  // once: after loading, the diagram pauses its own beams off-screen
  const near = useInView(box, { once: true, margin: '200px' })

  return (
    <div className="flex flex-col p-6 sm:p-8">
      <span className="meta">Typical request path</span>
      <div ref={box} className="relative mt-6 h-76 md:mt-8 md:h-44" aria-hidden="true">
        {near && <ArchitectureDiagram />}
      </div>
    </div>
  )
}
