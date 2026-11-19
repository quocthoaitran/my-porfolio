import Image from 'next/image'

import type { Testimonial } from '@/lib/types'
import { urlForImage } from '@/sanity/image'

/** Author avatar, or their initials on a zinc disc when there is no photo. */
export function Monogram({ item, size }: { item: Testimonial; size: number }) {
  const avatar = urlForImage(item.avatar, size * 2)
  if (avatar) {
    return <Image src={avatar} alt="" width={size} height={size} className="rounded-full object-cover" style={{ width: size, height: size }} />
  }
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full border border-white/10 bg-linear-to-br from-zinc-700 to-zinc-900 font-mono text-xs font-medium text-zinc-50 shadow-inner"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {item.initials}
    </span>
  )
}
