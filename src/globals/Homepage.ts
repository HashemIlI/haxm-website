import type { GlobalConfig } from 'payload'

import { loggedIn } from '../access'
import { homepageBlocks } from '../blocks'
import { searchTexts } from '../fields/seo'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: { en: 'Homepage', ar: 'الصفحة الرئيسية' },
  admin: {
    group: { en: 'Site', ar: 'الموقع' },
    description: {
      en: 'Each row is one section of the homepage, in the order of the page. Click a row to open it, drag it to move it, and tick "Hide this section" to take it off the site. Texts are in English and Arabic: switch the language at the top.',
      ar: 'كل صف قسم من أقسام الصفحة الرئيسية بترتيب ظهوره. اضغط على الصف لفتحه، واسحبه لتغيير مكانه، وضع علامة على «إخفاء هذا القسم» لإزالته من الموقع. النصوص بالإنجليزية والعربية: بدّل اللغة من الأعلى.',
    },
  },
  access: { read: loggedIn },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Sections', ar: 'الأقسام' },
          fields: [{ name: 'sections', type: 'blocks', blocks: homepageBlocks, admin: { initCollapsed: true } }],
        },
        {
          label: { en: 'Search engines', ar: 'محركات البحث' },
          fields: [
            {
              name: 'seo',
              type: 'group',
              admin: {
                description: {
                  en: 'Empty fields use the ones in Site settings › Search engines.',
                  ar: 'الحقول الفارغة تستخدم ما في إعدادات الموقع › محركات البحث.',
                },
              },
              fields: [
                ...searchTexts({ nameAdded: false }),
                { name: 'ogImage', type: 'upload', relationTo: 'media' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
