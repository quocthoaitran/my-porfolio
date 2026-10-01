import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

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

/** The owner's portrait: CMS avatar first, then the local file in public/. */
export function portraitSrc(settings: { avatar?: SanityImageSource | null; portraitUrl?: string }, width: number) {
  return urlForImage(settings.avatar, width) ?? settings.portraitUrl ?? null
}
