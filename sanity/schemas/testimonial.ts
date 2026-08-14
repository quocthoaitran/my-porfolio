import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'quote', title: 'Quote', type: 'text', rows: 5, validation: (r) => r.required() }),
    defineField({ name: 'author', title: 'Author / role', type: 'string' }),
    defineField({ name: 'context', title: 'Context line', type: 'string' }),
    defineField({ name: 'initials', title: 'Avatar initials', type: 'string' }),
    defineField({
      name: 'avatar',
      title: 'Avatar image',
      description: 'Optional. Gradient initials are used when empty.',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    defineField({
      name: 'accent',
      title: 'Accent color',
      type: 'string',
      initialValue: 'blue',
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
  preview: { select: { title: 'author', subtitle: 'context' } },
})
