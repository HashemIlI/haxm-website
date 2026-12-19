import type { CollectionConfig } from 'payload'

import { anyone } from '../access'
import { orderField, publishedField } from '../fields/sectionHeader'

export const UseCases: CollectionConfig = {
  slug: 'use-cases',
  labels: { singular: { en: 'Use case', ar: 'حالة استخدام' }, plural: { en: 'Use cases', ar: 'حالات الاستخدام' } },
  admin: { useAsTitle: 'title', group: { en: 'Content', ar: 'المحتوى' }, defaultColumns: ['title', 'order', 'published'] },
  access: { read: anyone },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    { name: 'tag', type: 'text', localized: true, admin: { description: 'Short label, e.g. a sector or product name.' } },
    { name: 'problem', type: 'textarea', localized: true, required: true },
    { name: 'solution', type: 'textarea', localized: true, required: true },
    {
      name: 'result',
      type: 'textarea',
      localized: true,
      admin: { description: 'Keep it honest: no invented numbers until a real client confirms them.' },
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    orderField,
    publishedField,
  ],
}
