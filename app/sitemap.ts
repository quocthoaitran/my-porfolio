import type { MetadataRoute } from 'next'

import { getSiteContent } from '@/lib/content'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { settings } = await getSiteContent()
  const base = settings.siteUrl.replace(/\/$/, '')

  return [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
