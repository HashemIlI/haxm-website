import type { CollectionConfig } from 'payload'

import { loggedIn } from '../access'
import { orderField, publishedField } from '../fields/sectionHeader'

export const UseCases: CollectionConfig = {
  slug: 'use-cases',
  labels: { singular: { en: 'Use case', ar: 'حالة استخدام' }, plural: { en: 'Use cases', ar: 'حالات الاستخدام' } },
  admin: { useAsTitle: 'title', group: { en: 'Content', ar: 'المحتوى' }, defaultColumns: ['title', 'order', 'published'] },
  access: { read: loggedIn },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    {
      name: 'tag',
      type: 'text',
      localized: true,
      admin: { description: { en: 'Short label, e.g. a sector or product name.', ar: 'وسم قصير، مثل اسم قطاع أو منتج.' } },
    },
    { name: 'problem', type: 'textarea', localized: true, required: true },
    { name: 'solution', type: 'textarea', localized: true, required: true },
    {
      name: 'result',
      type: 'textarea',
      localized: true,
      admin: {
        description: {
          en: 'Keep it honest: no invented numbers until a real client confirms them.',
          ar: 'كن صادقًا: لا أرقام مختلقة حتى يؤكدها عميل حقيقي.',
        },
      },
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    orderField,
    publishedField,
  ],
}
