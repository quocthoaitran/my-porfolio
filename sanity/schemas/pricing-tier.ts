import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'pricingTier',
  title: 'Engagement tier',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'price', title: 'Price', type: 'string' }),
    defineField({ name: 'unit', title: 'Unit (e.g. / month)', type: 'string' }),
    defineField({ name: 'features', title: 'Features', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'ctaLabel', title: 'Button label', type: 'string', initialValue: 'Get in touch' }),
    defineField({
      name: 'highlighted',
      title: 'Highlight this tier',
      description: 'The highlighted tier gets the iridescent border and lifted position.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({ name: 'badge', title: 'Badge text', type: 'string' }),
    defineField({
      name: 'accent',
      title: 'Accent color',
      type: 'string',
      initialValue: 'cyan',
      options: {
        list: [
          { title: 'Electric blue', value: 'blue' },
          { title: 'Magenta', value: 'magenta' },
          { title: 'Cyan', value: 'cyan' },
          { title: 'Amber', value: 'amber' },
        ],
      },
    }),
    defineField({ name: 'order', title: 'Sort order', type: 'number', initialValue: 0 }),
  ],
  orderings: [{ title: 'Manual order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'price' } },
})
