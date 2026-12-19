import type { CollectionConfig } from 'payload'

import { anyone } from '../access'
import { publishedField } from '../fields/sectionHeader'
import { formatSlug, validateSlug } from '../fields/validate'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: { en: 'Page', ar: 'صفحة' }, plural: { en: 'Pages', ar: 'الصفحات' } },
  admin: {
    useAsTitle: 'title',
    group: { en: 'Content', ar: 'المحتوى' },
    defaultColumns: ['title', 'slug', 'published'],
    description: 'Extra pages such as About and Privacy. Each page lives at /ar/<slug> and /en/<slug>.',
  },
  access: { read: anyone },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: validateSlug,
      hooks: { beforeValidate: [formatSlug] },
      admin: {
        position: 'sidebar',
        description: { en: 'English, lowercase, dashes. e.g. about, privacy', ar: 'بالإنجليزية وحروف صغيرة وشرطات، مثل about أو privacy' },
      },
    },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText', localized: true },
    {
      name: 'showInFooter',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text', localized: true },
        { name: 'metaDescription', type: 'textarea', localized: true },
      ],
    },
    publishedField,
  ],
}
