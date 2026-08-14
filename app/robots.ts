import type { MetadataRoute } from 'next'

import { getSiteContent } from '@/lib/content'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { settings } = await getSiteContent()
  const base = settings.siteUrl.replace(/\/$/, '')

  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/studio' }],
    sitemap: `${base}/sitemap.xml`,
  }
}
