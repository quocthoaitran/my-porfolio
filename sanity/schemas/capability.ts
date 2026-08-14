import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'capability',
  title: 'Capability',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 5 }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      initialValue: 'grid',
      options: {
        list: [
          { title: 'Grid — architecture', value: 'grid' },
          { title: 'Code — migration', value: 'code' },
          { title: 'Bolt — performance', value: 'bolt' },
          { title: 'Shield — security', value: 'shield' },
          { title: 'Layers — design system', value: 'layers' },
        ],
      },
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
        layout: 'radio',
      },
    }),
    defineField({ name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({
      name: 'featured',
      title: 'Featured (tall card)',
      description: 'One capability spans two rows in the asymmetric grid.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({ name: 'order', title: 'Sort order', type: 'number', initialValue: 0 }),
  ],
  orderings: [{ title: 'Manual order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'icon' } },
})
