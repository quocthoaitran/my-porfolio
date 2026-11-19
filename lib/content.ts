import { sanityFetch } from '@/sanity/client'
import { cmsEnabled } from '@/sanity/env'
import {
  capabilitiesQuery,
  experienceQuery,
  projectsQuery,
  siteSettingsQuery,
  testimonialsQuery,
} from '@/sanity/queries'

import {
  fallbackCapabilities,
  fallbackExperience,
  fallbackProjects,
  fallbackSettings,
  fallbackTestimonials,
} from './fallback-content'
import type {
  Capability,
  Experience,
  Project,
  SiteContent,
  SiteSettings,
  Testimonial,
} from './types'

/** Prefer CMS data, fall back to seed content when a field or document is missing. */
function pick<T>(cms: T[] | null, fallback: T[]): T[] {
  return cms && cms.length > 0 ? cms : fallback
}

/**
 * Merges CMS site settings over the seed field by field, so a half-filled CMS
 * document never blanks the page: null, empty strings and empty arrays keep
 * the seed value.
 */
export function mergeSettings(cms: Partial<SiteSettings> | null, fallback: SiteSettings): SiteSettings {
  const merged = { ...fallback } as unknown as Record<string, unknown>
  if (!cms) return merged as unknown as SiteSettings

  for (const [key, value] of Object.entries(cms)) {
    const empty = value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0)
    if (!empty) {
      merged[key] = value
    }
  }
  // Alternates rotate with the accent they were written for: a CMS accent
  // with no alternates stays static rather than borrowing the seed list.
  if (cms.headlineAccent && !cms.headlineAccentAlternates?.length) {
    merged.headlineAccentAlternates = []
  }
  return merged as unknown as SiteSettings
}

export async function getSiteContent(): Promise<SiteContent> {
  const [settings, capabilities, projects, experience, testimonials] = await Promise.all([
    sanityFetch<Partial<SiteSettings>>(siteSettingsQuery, {}, ['siteSettings']),
    sanityFetch<Capability[]>(capabilitiesQuery, {}, ['capability']),
    sanityFetch<Project[]>(projectsQuery, {}, ['project']),
    sanityFetch<Experience[]>(experienceQuery, {}, ['experience']),
    sanityFetch<Testimonial[]>(testimonialsQuery, {}, ['testimonial']),
  ])

  return {
    settings: mergeSettings(settings, fallbackSettings),
    capabilities: pick(capabilities, fallbackCapabilities),
    projects: pick(projects, fallbackProjects),
    experience: pick(experience, fallbackExperience),
    testimonials: pick(testimonials, fallbackTestimonials),
    source: cmsEnabled && settings ? 'cms' : 'fallback',
  }
}
