import type { CollectionConfig } from 'payload'

import { anyone } from '../access'
import { homepageBlocks } from '../blocks'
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
    { name: 'intro', type: 'textarea', localized: true, admin: { description: 'Optional line under the page title.' } },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText', localized: true },
    {
      name: 'sections',
      type: 'blocks',
      blocks: homepageBlocks,
      admin: {
        initCollapsed: true,
        description: 'Optional: add any homepage section to this page, after the text above. Drag to reorder.',
      },
    },
    {
      name: 'hideTitle',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Hide the page title, e.g. when the page starts with a Hero section.' },
    },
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
        { name: 'ogImage', type: 'upload', relationTo: 'media' },
      ],
    },
    publishedField,
  ],
}
