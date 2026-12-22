import type { CollectionBeforeChangeHook, CollectionBeforeOperationHook, CollectionConfig } from 'payload'

import { loggedInOrFile } from '../access'
import { pictureFileName } from '../lib/fileNames'
import { pictureFile } from '../lib/pictureFile'

/**
 * Every file an editor uploads or crops gets a name no picture had before. Browsers and Vercel keep a picture
 * for up to a year under its address, so when an address gets a second picture, visitors go on seeing the first.
 * Payload alone does that: a cropped picture keeps its name, and a name is free again once its file is replaced.
 */
const newNameForEachFile: CollectionBeforeOperationHook = async ({ args, operation, req }) => {
  if (!req.user || (operation !== 'create' && operation !== 'update')) return args

  // A stored picture that is cropped, or gets another focal point. Payload would save the result over the old
  // file; when it receives that file like an upload, it saves a new one and deletes the old one.
  if (!req.file && operation === 'update' && 'id' in args && req.query?.uploadEdits) {
    const id = args.id as number
    const { filename, mimeType } = await req.payload.findByID({ collection: 'media', id, depth: 0, req })
    const stored = filename ? await pictureFile(req.payload.config, filename) : null
    if (filename && stored?.status === 200) {
      const data = Buffer.from(await stored.arrayBuffer())
      req.file = { data, mimetype: mimeType ?? '', name: filename, size: data.length }
      req.context.placeholder = true // Not a new picture: a cropped placeholder is still a placeholder.
    }
  }

  if (req.file) req.file.name = pictureFileName(req.file.name)
  return args
}

/**
 * Uploading a new file into a temporary picture replaces it: the picture is no longer a
 * placeholder, so the badge goes and the content upgrade never redraws it. `context.placeholder`
 * keeps the box ticked: the seed and the upgrade set it, because they draw the placeholders
 * themselves, and so does a crop.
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
  hooks: { beforeOperation: [newNameForEachFile], beforeChange: [realFileReplacesPlaceholder] },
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
