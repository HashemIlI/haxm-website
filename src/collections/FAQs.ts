import type { CollectionConfig } from 'payload'

import { loggedIn } from '../access'
import { orderField, publishedField } from '../fields/sectionHeader'

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: { en: 'FAQ', ar: 'سؤال' }, plural: { en: 'FAQs', ar: 'الأسئلة الشائعة' } },
  admin: { useAsTitle: 'question', group: { en: 'Content', ar: 'المحتوى' }, defaultColumns: ['question', 'order', 'published'] },
  access: { read: loggedIn },
  defaultSort: 'order',
  fields: [
    { name: 'question', type: 'text', localized: true, required: true },
    { name: 'answer', type: 'textarea', localized: true, required: true },
    orderField,
    publishedField,
  ],
}
