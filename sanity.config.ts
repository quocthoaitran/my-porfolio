'use client'

import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { apiVersion, dataset, projectId } from './sanity/env'
import { schemaTypes } from './sanity/schemas'

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Site settings')
              .id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            S.documentTypeListItem('project').title('Projects'),
            S.documentTypeListItem('capability').title('Capabilities'),
            S.documentTypeListItem('experience').title('Experience'),
            S.documentTypeListItem('testimonial').title('Testimonials'),
            S.documentTypeListItem('pricingTier').title('Engagement tiers'),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
})
