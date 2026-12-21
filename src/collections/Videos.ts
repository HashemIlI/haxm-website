import type { CollectionConfig } from 'payload'

import { anyone } from '../access'

/**
 * The videos of the service pages: each service takes one in English and one in Arabic (its Video tab).
 * On Vercel the dashboard sends them straight from the browser to Vercel Blob and the site plays them from
 * there (see payload.config.ts), so their size is not held to the 4.5 MB a request to the site may carry.
 * Locally they stay in ./media/videos.
 */
export const Videos: CollectionConfig = {
  slug: 'videos',
  labels: { singular: { en: 'Video', ar: 'فيديو' }, plural: { en: 'Videos', ar: 'الفيديوهات' } },
  admin: {
    group: { en: 'Content', ar: 'المحتوى' },
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'filesize', 'updatedAt'],
    description: {
      en: 'The videos of the service pages, added from the Video tab of each service. To replace a video everywhere it is used, open it in Content › Videos, press × beside the file, choose the new one and save.',
      ar: 'فيديوهات صفحات الخدمات، وتُضاف من تبويب «الفيديو» في كل خدمة. ولاستبدال فيديو في كل مكان يُستخدم فيه: افتحه من «المحتوى › الفيديوهات»، واضغط × بجانب الملف، واختر الملف الجديد، ثم احفظ.',
    },
  },
  access: { read: anyone },
  fields: [],
  upload: {
    staticDir: 'media/videos',
    // Formats every browser plays. MP4 is checked inside as well, not only by its name.
    mimeTypes: ['video/mp4', 'video/webm', 'video/x-m4v'],
  },
}
