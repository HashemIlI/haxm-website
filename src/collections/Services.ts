import type { CollectionConfig } from 'payload'

import { anyone } from '../access'
import { orderField, publishedField } from '../fields/sectionHeader'
import { iconField } from '../fields/icon'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: { en: 'Service', ar: 'خدمة' }, plural: { en: 'Services', ar: 'الخدمات' } },
  admin: { useAsTitle: 'title', group: { en: 'Content', ar: 'المحتوى' }, defaultColumns: ['title', 'order', 'published'] },
  access: { read: anyone },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    { name: 'summary', type: 'textarea', localized: true, required: true, admin: { description: 'One sentence: what it does.' } },
    { name: 'outcome', type: 'text', localized: true, admin: { description: 'The result for the client.' } },
    {
      name: 'proof',
      type: 'text',
      localized: true,
      admin: { description: 'A project that shows you have built this, e.g. SupportFlow AI.' },
    },
    iconField,
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'size',
      type: 'select',
      defaultValue: 'normal',
      options: [
        { label: 'Normal card', value: 'normal' },
        { label: 'Wide card', value: 'wide' },
      ],
      admin: { position: 'sidebar' },
    },
    orderField,
    publishedField,
  ],
}
