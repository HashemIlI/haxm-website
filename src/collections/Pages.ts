import type { CollectionConfig } from 'payload'

import { loggedIn } from '../access'
import { homepageBlocks } from '../blocks'
import { publishedField } from '../fields/sectionHeader'
import { searchTexts } from '../fields/seo'
import { formatSlug, validateSlug } from '../fields/validate'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: { en: 'Page', ar: 'صفحة' }, plural: { en: 'Pages', ar: 'الصفحات' } },
  admin: {
    useAsTitle: 'title',
    group: { en: 'Site', ar: 'الموقع' },
    defaultColumns: ['title', 'slug', 'published'],
    description: {
      en: 'Extra pages such as About and Privacy. A page with the address "about" opens at /ar/about and /en/about.',
      ar: 'صفحات إضافية مثل «من نحن» و«سياسة الخصوصية». الصفحة ذات العنوان about تفتح على \u200E/ar/about\u200F و\u200E/en/about\u200F.',
    },
  },
  access: { read: loggedIn },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Text', ar: 'النص' },
          fields: [
            { name: 'title', type: 'text', localized: true, required: true },
            {
              name: 'intro',
              type: 'textarea',
              localized: true,
              admin: { description: { en: 'Optional line under the page title.', ar: 'سطر اختياري تحت عنوان الصفحة.' } },
            },
            { name: 'heroImage', type: 'upload', relationTo: 'media' },
            { name: 'content', type: 'richText', localized: true },
          ],
        },
        {
          label: { en: 'Sections', ar: 'الأقسام' },
          fields: [
            {
              name: 'sections',
              type: 'blocks',
              blocks: homepageBlocks,
              admin: {
                initCollapsed: true,
                description: {
                  en: 'Optional: add any homepage section to this page, after the text above. Drag to reorder.',
                  ar: 'اختياري: أضف أي قسم من أقسام الصفحة الرئيسية إلى هذه الصفحة بعد النص أعلاه. اسحب لتغيير الترتيب.',
                },
              },
            },
          ],
        },
        {
          label: { en: 'Search engines', ar: 'محركات البحث' },
          fields: [
            {
              name: 'seo',
              type: 'group',
              admin: {
                description: {
                  en: 'Empty fields use the page title and its intro.',
                  ar: 'الحقول الفارغة تستخدم عنوان الصفحة ومقدمتها.',
                },
              },
              fields: [
                ...searchTexts(),
                { name: 'ogImage', type: 'upload', relationTo: 'media' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: validateSlug,
      hooks: { beforeValidate: [formatSlug] },
      admin: {
        position: 'sidebar',
        description: { en: 'English, lowercase, dashes. e.g. about, privacy', ar: 'بالإنجليزية وحروف صغيرة وشرطات، مثل about أو privacy' },
      },
    },
    {
      name: 'hideTitle',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: {
          en: 'Hide the page title, e.g. when the page starts with a Hero section.',
          ar: 'إخفاء عنوان الصفحة، مثلًا عندما تبدأ الصفحة بقسم الواجهة.',
        },
      },
    },
    {
      name: 'showInFooter',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: {
          en: 'Listed in the footer when "List pages in the footer" is on in Site settings.',
          ar: 'تظهر في التذييل عند تفعيل «عرض الصفحات في التذييل» في إعدادات الموقع.',
        },
      },
    },
    publishedField,
  ],
}
