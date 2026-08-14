import type { SchemaTypeDefinition } from 'sanity'

import capability from './capability'
import experience from './experience'
import pricingTier from './pricing-tier'
import project from './project'
import siteSettings from './site-settings'
import testimonial from './testimonial'

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  project,
  capability,
  experience,
  testimonial,
  pricingTier,
]
