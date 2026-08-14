import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    defineField({ name: 'role', title: 'Role / heading', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'period', title: 'Period', type: 'string' }),
    defineField({ name: 'current', title: 'Current position', type: 'boolean', initialValue: false }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 5 }),
    defineField({
      name: 'accent',
      title: 'Timeline dot color',
      type: 'string',
      initialValue: 'blue',
      options: {
        list: [
          { title: 'Electric blue', value: 'blue' },
          { title: 'Magenta', value: 'magenta' },
          { title: 'Cyan', value: 'cyan' },
          { title: 'Amber', value: 'amber' },
          { title: 'Violet', value: 'violet' },
        ],
      },
    }),
    defineField({ name: 'order', title: 'Sort order', type: 'number', initialValue: 0 }),
  ],
  orderings: [{ title: 'Manual order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'role', subtitle: 'period' } },
})
