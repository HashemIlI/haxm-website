import type { CollectionConfig } from 'payload'

import { anyone } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: { en: 'Image', ar: 'صورة' }, plural: { en: 'Media', ar: 'الصور' } },
  admin: { group: { en: 'Content', ar: 'المحتوى' }, defaultColumns: ['filename', 'alt', 'isPlaceholder'] },
  access: { read: anyone },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      localized: true,
      admin: { description: 'Describe the image for screen readers, in both languages.' },
    },
    {
      name: 'isPlaceholder',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Ticked for the temporary images. Replace them with real ones.' },
    },
  ],
  upload: {
    mimeTypes: ['image/*'],
    imageSizes: [
      { name: 'card', width: 800, height: 500, position: 'centre' },
      { name: 'wide', width: 1600 },
    ],
    adminThumbnail: 'card',
  },
}
