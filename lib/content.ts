import { sanityFetch } from '@/sanity/client'
import { cmsEnabled } from '@/sanity/env'
import {
  capabilitiesQuery,
  experienceQuery,
  pricingQuery,
  projectsQuery,
  siteSettingsQuery,
  testimonialsQuery,
} from '@/sanity/queries'

import {
  fallbackCapabilities,
  fallbackExperience,
  fallbackPricing,
  fallbackProjects,
  fallbackSettings,
  fallbackTestimonials,
} from './fallback-content'
import type {
  Capability,
  Experience,
  PricingTier,
  Project,
  SiteContent,
  SiteSettings,
  Testimonial,
} from './types'

/** Prefer CMS data, fall back to seed content when a field or document is missing. */
function pick<T>(cms: T[] | null, fallback: T[]): T[] {
  return cms && cms.length > 0 ? cms : fallback
}

export async function getSiteContent(): Promise<SiteContent> {
  const [settings, capabilities, projects, experience, testimonials, pricing] = await Promise.all([
    sanityFetch<Partial<SiteSettings>>(siteSettingsQuery, {}, ['siteSettings']),
    sanityFetch<Capability[]>(capabilitiesQuery, {}, ['capability']),
    sanityFetch<Project[]>(projectsQuery, {}, ['project']),
    sanityFetch<Experience[]>(experienceQuery, {}, ['experience']),
    sanityFetch<Testimonial[]>(testimonialsQuery, {}, ['testimonial']),
    sanityFetch<PricingTier[]>(pricingQuery, {}, ['pricingTier']),
  ])

  // Merge field by field so a half-filled CMS document never blanks the page.
  const mergedSettings = { ...fallbackSettings } as unknown as Record<string, unknown>
  if (settings) {
    for (const [key, value] of Object.entries(settings)) {
      const empty = value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0)
      if (!empty) {
        mergedSettings[key] = value
      }
    }
  }

  return {
    settings: mergedSettings as unknown as SiteSettings,
    capabilities: pick(capabilities, fallbackCapabilities),
    projects: pick(projects, fallbackProjects),
    experience: pick(experience, fallbackExperience),
    testimonials: pick(testimonials, fallbackTestimonials),
    pricing: pick(pricing, fallbackPricing),
    source: cmsEnabled && settings ? 'cms' : 'fallback',
  }
}
