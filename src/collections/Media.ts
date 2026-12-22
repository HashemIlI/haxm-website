import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'

import { loggedInOrFile } from '../access'

/**
 * Uploading a new file into a temporary picture replaces it: the picture is no longer a
 * placeholder, so the badge goes and the content upgrade never redraws it. Only the seed
 * and the upgrade, which draw the placeholders themselves, keep the box ticked.
 */
const realFileReplacesPlaceholder: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation === 'update' && req.file && !req.context?.placeholder) return { ...data, isPlaceholder: false }
  return data
}

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: { en: 'Picture', ar: 'صورة' }, plural: { en: 'Pictures', ar: 'الصور' } },
  admin: {
    group: { en: 'Content', ar: 'المحتوى' },
    defaultColumns: ['filename', 'slot', 'alt', 'isPlaceholder'],
    description: {
      en: 'To replace a temporary picture, open it, upload the new file in its place and save: every section that uses it shows the new one.',
      ar: 'لاستبدال صورة مؤقتة: افتحها، وارفع الملف الجديد مكانها، ثم احفظ. ستظهر الصورة الجديدة في كل الأقسام التي تستخدمها.',
    },
  },
  access: { read: loggedInOrFile },
  hooks: { beforeChange: [realFileReplacesPlaceholder] },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      localized: true,
      admin: {
        description: {
          en: 'Describe the image for screen readers, in both languages. When you replace a temporary picture, rewrite this for the new one.',
          ar: 'صف الصورة لقارئات الشاشة، باللغتين. عندما تستبدل صورة مؤقتة، اكتب هذا الوصف من جديد للصورة الجديدة.',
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
          en: 'Ticked for the temporary images. It is unticked by itself when you upload a new file here.',
          ar: 'محددة للصور المؤقتة، وتُلغى وحدها عندما ترفع ملفًا جديدًا مكانها.',
        },
      },
    },
    {
      name: 'slot',
      type: 'text',
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: {
          en: 'The code shown on the temporary picture’s badge on the site, and next to its prompt in the list of image prompts.',
          ar: 'الرمز الظاهر على شارة الصورة المؤقتة في الموقع، وبجانب وصفها في قائمة أوصاف الصور.',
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
