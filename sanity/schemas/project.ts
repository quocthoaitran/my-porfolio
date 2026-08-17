import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'meta', title: 'Meta line (company · dates · team)', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 6 }),
    defineField({
      name: 'tech',
      title: 'Technologies',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'cover',
      title: 'Cover media',
      description: 'Optional. An animated aurora placeholder is rendered until an image is uploaded.',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    defineField({
      name: 'coverUrl',
      title: 'Cover image path (fallback)',
      description: 'Optional path to an image in /public, used only when no cover is uploaded above.',
      type: 'string',
    }),
    defineField({ name: 'url', title: 'Live url', type: 'url' }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      initialValue: 'feature',
      options: {
        list: [
          { title: 'Feature row (zig-zag, large)', value: 'feature' },
          { title: 'Compact card', value: 'compact' },
        ],
        layout: 'radio',
      },
    }),
    defineField({ name: 'order', title: 'Sort order', type: 'number', initialValue: 0 }),
  ],
  orderings: [{ title: 'Manual order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'meta', media: 'cover' } },
})
