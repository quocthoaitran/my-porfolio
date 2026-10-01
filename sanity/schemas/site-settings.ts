import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  groups: [
    { name: 'identity', title: 'Identity', default: true },
    { name: 'hero', title: 'Hero' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'name', title: 'Full name', type: 'string', group: 'identity', validation: (r) => r.required() }),
    defineField({ name: 'nickname', title: 'English name', type: 'string', group: 'identity' }),
    defineField({ name: 'role', title: 'Role', type: 'string', group: 'identity' }),
    defineField({ name: 'initials', title: 'Logo initials', type: 'string', group: 'identity' }),
    defineField({ name: 'location', title: 'Location', type: 'string', group: 'identity' }),
    defineField({ name: 'timezone', title: 'Timezone note', type: 'string', group: 'identity' }),
    defineField({ name: 'email', title: 'Email', type: 'string', group: 'identity' }),
    defineField({ name: 'phone', title: 'Phone', type: 'string', group: 'identity' }),
    defineField({ name: 'phoneHref', title: 'Phone link (tel:)', type: 'string', group: 'identity' }),
    defineField({ name: 'github', title: 'GitHub url', type: 'url', group: 'identity' }),
    defineField({ name: 'linkedin', title: 'LinkedIn url', type: 'url', group: 'identity' }),
    defineField({
      name: 'resume',
      title: 'Résumé (PDF)',
      type: 'file',
      group: 'identity',
      options: { accept: '.pdf' },
    }),
    defineField({
      name: 'avatar',
      title: 'Portrait / avatar',
      type: 'image',
      group: 'identity',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),

    defineField({ name: 'availability', title: 'Availability badge', type: 'string', group: 'hero' }),
    defineField({ name: 'headlineLead', title: 'Headline — lead', type: 'string', group: 'hero' }),
    defineField({ name: 'headlineAccent', title: 'Headline — gradient words', type: 'string', group: 'hero' }),
    defineField({ name: 'headlineTail', title: 'Headline — tail', type: 'string', group: 'hero' }),
    defineField({ name: 'intro', title: 'Intro paragraph', type: 'text', rows: 5, group: 'hero' }),
    defineField({
      name: 'stats',
      title: 'Hero stats',
      type: 'array',
      group: 'hero',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', type: 'string' }),
            defineField({ name: 'value', type: 'string' }),
          ],
          preview: { select: { title: 'value', subtitle: 'label' } },
        },
      ],
    }),
    defineField({
      name: 'stack',
      title: 'Tech marquee items',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'hero',
      options: { layout: 'tags' },
    }),

    defineField({ name: 'seoTitle', title: 'SEO title', type: 'string', group: 'seo' }),
    defineField({ name: 'seoDescription', title: 'SEO description', type: 'text', rows: 3, group: 'seo' }),
    defineField({ name: 'seoKeywords', title: 'Keywords', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' }, group: 'seo' }),
    defineField({ name: 'siteUrl', title: 'Canonical site url', type: 'url', group: 'seo' }),
    defineField({
      name: 'ogImage',
      title: 'Open Graph image (1200×630)',
      type: 'image',
      group: 'seo',
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    defineField({
      name: 'seoLinks',
      title: 'Footer SEO keyword links',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'seo',
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'role' },
  },
})
