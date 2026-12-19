import type { GlobalConfig } from 'payload'

import { anyone } from '../access'
import { homepageBlocks } from '../blocks'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: { en: 'Homepage', ar: 'الصفحة الرئيسية' },
  admin: {
    group: { en: 'Site', ar: 'الموقع' },
    description: {
      en: 'Drag sections to reorder them, tick "Hide this section" to hide one, and edit every text in Arabic and English (switch language at the top).',
      ar: 'اسحب الأقسام لتغيير ترتيبها، وضع علامة على «إخفاء هذا القسم» لإخفاء أحدها، وعدّل كل نص بالعربية والإنجليزية (بدّل اللغة من الأعلى).',
    },
  },
  access: { read: anyone },
  fields: [
    {
      name: 'sections',
      type: 'blocks',
      blocks: homepageBlocks,
      admin: { initCollapsed: true },
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text', localized: true },
        { name: 'metaDescription', type: 'textarea', localized: true },
        { name: 'ogImage', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
