import createImageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

import { dataset, projectId } from './env'

const builder = createImageUrlBuilder({ projectId, dataset })

/** Build a CDN url for a Sanity image. Returns null when media is not uploaded yet. */
export function urlForImage(source?: SanityImageSource | null, width = 1200): string | null {
  if (!source || !projectId) return null
  try {
    return builder.image(source).width(width).fit('max').auto('format').url()
  } catch {
    return null
  }
}
