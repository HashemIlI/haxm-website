import type { CollectionConfig } from 'payload'

import { loggedIn } from '../access'
import { orderField, publishedField } from '../fields/sectionHeader'
import { iconField } from '../fields/icon'

export const Sectors: CollectionConfig = {
  slug: 'sectors',
  labels: { singular: { en: 'Sector', ar: 'قطاع' }, plural: { en: 'Sectors', ar: 'القطاعات' } },
  admin: { useAsTitle: 'name', group: { en: 'Content', ar: 'المحتوى' }, defaultColumns: ['name', 'order', 'published'] },
  access: { read: loggedIn },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', localized: true, required: true },
    { name: 'description', type: 'textarea', localized: true },
    iconField,
    { name: 'image', type: 'upload', relationTo: 'media' },
    orderField,
    publishedField,
  ],
}
