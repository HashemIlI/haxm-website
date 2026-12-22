import type { CollectionAfterChangeHook, CollectionConfig } from 'payload'

import type { Video } from '../payload-types'

import { loggedInOrFile } from '../access'
import { validateVideoLanguage, validateVideoService } from '../fields/validate'

const idOf = (value: unknown) =>
  value && typeof value === 'object' ? (value as { id?: number | string }).id : (value as number | string | null | undefined)

/**
 * A service shows one video per language. When a video is given a service and a language, any other video
 * of that service in that language lets go of it: it stays in the list, without a service. This writes to
 * the database directly, because a Local API update here would take the file being uploaded with this video
 * as a new file for the other ones too.
 */
const oneVideoPerLanguage: CollectionAfterChangeHook<Video> = async ({ doc, operation, previousDoc, req }) => {
  const service = idOf(doc.service)
  if (!service || !doc.language) return doc
  if (operation === 'update' && idOf(previousDoc?.service) === service && previousDoc?.language === doc.language) return doc
  await req.payload.db.updateMany({
    collection: 'videos',
    where: { and: [{ service: { equals: service } }, { language: { equals: doc.language } }, { id: { not_equals: doc.id } }] },
    data: { service: null },
    req,
    returning: false,
  })
  return doc
}

/**
 * The videos of the service pages. Each one names its service and its language, so the list shows where
 * every video appears; a service's Video tab lists its own videos and adds new ones with the service filled
 * in. On Vercel the dashboard sends them straight from the browser to Vercel Blob and the site plays them
 * from there (see payload.config.ts), so their size is not held to the 4.5 MB a request to the site may
 * carry. Locally they stay in ./media/videos.
 */
export const Videos: CollectionConfig = {
  slug: 'videos',
  labels: { singular: { en: 'Video', ar: 'فيديو' }, plural: { en: 'Videos', ar: 'الفيديوهات' } },
  admin: {
    group: { en: 'Content', ar: 'المحتوى' },
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'service', 'language', 'updatedAt'],
    components: { edit: { SaveButton: '/components/admin/VideoSaveButton#VideoSaveButton' } },
    description: {
      en: 'Each video is shown on the page of one service, in its language. The easiest way to add one is from the service itself: open it, go to its Video tab and press Add new. A video without a service is not shown on the site.',
      ar: 'يظهر كل فيديو في صفحة خدمة واحدة، بلغته. وأسهل طريقة لإضافته من الخدمة نفسها: افتحها، واذهب إلى تبويب «الفيديو»، واضغط «أضف جديد». أما الفيديو الذي لا خدمة له فلا يظهر في الموقع.',
    },
  },
  access: { read: loggedInOrFile },
  hooks: { afterChange: [oneVideoPerLanguage] },
  fields: [
    {
      name: 'service',
      type: 'relationship',
      relationTo: 'services',
      label: { en: 'Service', ar: 'الخدمة' },
      validate: validateVideoService,
      admin: {
        components: { Cell: '/components/admin/VideoServiceCell#VideoServiceCell' },
        description: {
          en: 'The service whose page shows this video. Left empty, the video is not shown anywhere.',
          ar: 'الخدمة التي تعرض صفحتُها هذا الفيديو. وإن تُركت فارغة فلن يظهر الفيديو في أي مكان.',
        },
      },
    },
    {
      name: 'language',
      type: 'radio',
      label: { en: 'Language of the video', ar: 'لغة الفيديو' },
      options: [
        { value: 'en', label: { en: 'English', ar: 'الإنجليزية' } },
        { value: 'ar', label: { en: 'Arabic', ar: 'العربية' } },
      ],
      validate: validateVideoLanguage,
      admin: {
        layout: 'horizontal',
        description: {
          en: 'The language spoken in the video: English pages show the English video and Arabic pages the Arabic one. If the service already has a video in this language, this one takes its place.',
          ar: 'لغة الكلام في الفيديو: تعرض الصفحات الإنجليزية الفيديو الإنجليزي، والصفحات العربية الفيديو العربي. وإن كان للخدمة فيديو بهذه اللغة من قبل، يحلّ هذا الفيديو محله.',
        },
      },
    },
  ],
  upload: {
    staticDir: 'media/videos',
    // Each video needs its own service and language, so they are added one at a time.
    bulkUpload: false,
    // Formats every browser plays. MP4 is checked inside as well, not only by its name.
    mimeTypes: ['video/mp4', 'video/webm', 'video/x-m4v'],
  },
}
