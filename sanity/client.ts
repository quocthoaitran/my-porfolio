import { createClient, type SanityClient } from 'next-sanity'

import { apiVersion, cmsEnabled, dataset, projectId } from './env'

export const client: SanityClient | null = cmsEnabled
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: 'published',
    })
  : null

/**
 * Runs a GROQ query when the CMS is configured, otherwise resolves to null so
 * callers can fall back to the local seed content.
 */
export async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
  tags: string[] = [],
): Promise<T | null> {
  if (!client) return null
  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate: 60, tags },
    })
  } catch (error) {
    console.error('[sanity] query failed, falling back to local content:', error)
    return null
  }
}
