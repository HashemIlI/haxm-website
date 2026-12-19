import type { CollectionConfig } from 'payload'

import { anyone } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: { en: 'Picture', ar: 'صورة' }, plural: { en: 'Pictures', ar: 'الصور' } },
  admin: { group: { en: 'Content', ar: 'المحتوى' }, defaultColumns: ['filename', 'alt', 'isPlaceholder'] },
  access: { read: anyone },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      localized: true,
      admin: {
        description: {
          en: 'Describe the image for screen readers, in both languages.',
          ar: 'صف الصورة لقارئات الشاشة، باللغتين.',
        },
      },
    },
    {
      name: 'isPlaceholder',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: {
          en: 'Ticked for the temporary images. Replace them with real ones.',
          ar: 'محددة للصور المؤقتة. استبدلها بصور حقيقية.',
        },
      },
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
