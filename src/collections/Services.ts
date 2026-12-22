import type { CollectionConfig, Field } from 'payload'

import { loggedIn } from '../access'
import { iconField } from '../fields/icon'
import { highlightHelp, orderField, publishedField } from '../fields/sectionHeader'
import { formatSlug, validateSlugPresent } from '../fields/validate'

/** A list on the service page whose rows have a title and a short text. */
const titledList = (name: string, maxRows: number, description: { en: string; ar: string }, titleLabel?: { en: string; ar: string }): Field => ({
  name,
  type: 'array',
  maxRows,
  admin: { description, initCollapsed: true },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true, ...(titleLabel ? { label: titleLabel } : {}) },
    { name: 'description', type: 'textarea', localized: true },
  ],
})

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: { en: 'Service', ar: 'خدمة' }, plural: { en: 'Services', ar: 'الخدمات' } },
  admin: {
    useAsTitle: 'title',
    group: { en: 'Content', ar: 'المحتوى' },
    defaultColumns: ['title', 'slug', 'order', 'published'],
    description: {
      en: 'Each service has a card (on the homepage and the services page) and its own page, e.g. /ar/services/document-automation.',
      ar: 'لكل خدمة بطاقة (في الصفحة الرئيسية وصفحة الخدمات) وصفحة خاصة بها، مثل \u200E/ar/services/document-automation\u200F.',
    },
  },
  access: { read: loggedIn },
  defaultSort: 'order',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Card', ar: 'البطاقة' },
          description: {
            en: 'What the service card shows on the homepage and the services page.',
            ar: 'ما تعرضه بطاقة الخدمة في الصفحة الرئيسية وصفحة الخدمات.',
          },
          fields: [
            { name: 'title', type: 'text', localized: true, required: true },
            {
              name: 'summary',
              type: 'textarea',
              localized: true,
              required: true,
              admin: { description: { en: 'One or two sentences: what it does.', ar: 'جملة أو جملتان: ماذا تفعل الخدمة.' } },
            },
            {
              name: 'outcome',
              type: 'text',
              localized: true,
              admin: {
                description: {
                  en: 'The result for the client. Also shown as a large line on the service page.',
                  ar: 'النتيجة التي يحصل عليها العميل. تظهر أيضًا بخط كبير في صفحة الخدمة.',
                },
              },
            },
            {
              name: 'proof',
              type: 'text',
              localized: true,
              admin: {
                description: {
                  en: 'Only if true: a project that shows you have built this, e.g. "Built on our experience developing SupportFlow AI".',
                  ar: 'فقط إن كان صحيحًا: مشروع يثبت أنك نفذت هذا، مثل: تستند إلى خبرتنا في تطوير SupportFlow AI.',
                },
              },
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: { en: 'Main picture', ar: 'الصورة الرئيسية' },
              admin: {
                description: {
                  en: 'On the card and at the top of the service page. A wide picture (16:10) without people or text works best.',
                  ar: 'تظهر في البطاقة وأعلى صفحة الخدمة. الأفضل صورة عريضة (16:10) بدون أشخاص أو كتابة.',
                },
              },
            },
          ],
        },
        {
          label: { en: 'Service page', ar: 'صفحة الخدمة' },
          description: {
            en: 'The page that opens when a visitor clicks the service. Empty parts are left out of the page.',
            ar: 'الصفحة التي تفتح عندما يضغط الزائر على الخدمة. الأجزاء الفارغة لا تظهر.',
          },
          fields: [
            {
              name: 'headline',
              type: 'text',
              localized: true,
              admin: {
                description: {
                  en: `Big title at the top of the page. Empty uses the service name. ${highlightHelp.en}`,
                  ar: `العنوان الكبير أعلى الصفحة. إذا تُرك فارغًا يُستخدم اسم الخدمة. ${highlightHelp.ar}`,
                },
              },
            },
            {
              name: 'intro',
              type: 'textarea',
              localized: true,
              admin: { description: { en: 'The paragraph under the title.', ar: 'الفقرة تحت العنوان.' } },
            },
            {
              name: 'highlights',
              type: 'array',
              maxRows: 5,
              admin: {
                description: { en: 'Short tags floating around the main picture, e.g. "Saudi dialect".', ar: 'وسوم قصيرة تطفو حول الصورة الرئيسية، مثل: اللهجة السعودية.' },
              },
              fields: [{ name: 'text', type: 'text', localized: true, required: true }],
            },
            titledList('deliverables', 6, { en: 'What the client receives, one item per row.', ar: 'ما يحصل عليه العميل، عنصر في كل صف.' }),
            titledList('steps', 6, { en: 'How you deliver it, in order.', ar: 'كيف تنفذ الخدمة، بالترتيب.' }),
            titledList(
              'examples',
              6,
              { en: 'Where it helps: a sector or situation, and what the service does there.', ar: 'أين تفيد: قطاع أو حالة، وماذا تفعل الخدمة فيها.' },
              { en: 'Sector or situation', ar: 'القطاع أو الحالة' },
            ),
            {
              name: 'gallery',
              type: 'array',
              maxRows: 4,
              admin: {
                initCollapsed: true,
                description: {
                  en: 'The first picture shows after “What the service includes”, the others after the examples; a picture on its own runs the full width. AI pictures (people at work or 3D art in the brand colours, with no text in them), or real screenshots with sample data.',
                  ar: 'الصورة الأولى تظهر بعد «ما تشمله الخدمة»، والباقي بعد الأمثلة، والصورة المنفردة بعرض الصفحة كاملًا. صور مولّدة بالذكاء الاصطناعي (أشخاص في العمل أو تصميم ثلاثي الأبعاد بألوان الهوية، دون كتابة فيها)، أو لقطات شاشة حقيقية ببيانات تجريبية.',
                },
              },
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', required: true },
                { name: 'caption', type: 'text', localized: true },
              ],
            },
            {
              name: 'faqs',
              type: 'array',
              maxRows: 8,
              admin: { initCollapsed: true, description: { en: 'Questions clients ask about this service.', ar: 'أسئلة يسألها العملاء عن هذه الخدمة.' } },
              fields: [
                { name: 'question', type: 'text', localized: true, required: true },
                { name: 'answer', type: 'textarea', localized: true, required: true },
              ],
            },
          ],
        },
        {
          // A named tab keeps its fields together, like a group: service.video.files, .cover, .text.
          name: 'video',
          label: { en: 'Video', ar: 'الفيديو' },
          description: {
            en: 'One video in English and one in Arabic: each visitor sees the one in the language of the page. If there is only one, both languages show it, with a short note on its language. Use MP4, which plays in every browser, and keep each video short and light: about two minutes at 720p, under 30 MB. It starts sooner, and all the pictures and videos of the site share one storage space with a monthly limit.',
            ar: 'فيديو بالإنجليزية وآخر بالعربية: يرى كل زائر الفيديو بلغة الصفحة. وإن وُجد فيديو واحد فقط ظهر في اللغتين، مع ملاحظة قصيرة توضح لغته. استخدم صيغة MP4 لأنها تعمل في كل المتصفحات، واجعل كل فيديو قصيرًا وخفيفًا: نحو دقيقتين بدقة 720p وبحجم أقل من 30 ميغابايت. فهو يبدأ أسرع، وصور الموقع وفيديوهاته كلها تتقاسم مساحة تخزين واحدة لها حد شهري.',
          },
          fields: [
            {
              // Each video names its service and language (Content › Videos); this lists the ones of this service.
              name: 'files',
              type: 'join',
              collection: 'videos',
              on: 'service',
              label: { en: 'Videos of this service', ar: 'فيديوهات هذه الخدمة' },
              admin: {
                defaultColumns: ['filename', 'language', 'filesize'],
                description: {
                  en: 'Press Add new, choose the file and its language, then Save. A new video in a language takes the place of the old one, which stays in Content › Videos. A video that is already there is added from its own page: open it and choose this service.',
                  ar: 'اضغط «أضف جديد»، واختر الملف ولغته، ثم اضغط «حفظ». والفيديو الجديد بلغةٍ ما يحلّ محل القديم، ويبقى القديم في «المحتوى › الفيديوهات». أما الفيديو الموجود هناك من قبل فيُضاف من صفحته: افتحه واختر هذه الخدمة.',
                },
              },
            },
            {
              name: 'cover',
              type: 'upload',
              relationTo: 'media',
              label: { en: 'Cover picture', ar: 'صورة الغلاف' },
              admin: {
                description: {
                  en: 'Shown before the video plays. Empty uses the main picture of the service. A wide picture (16:9) without text works best.',
                  ar: 'تظهر قبل تشغيل الفيديو. إذا تُركت فارغة تُستخدم الصورة الرئيسية للخدمة. الأفضل صورة عريضة (16:9) بدون كتابة.',
                },
              },
            },
            {
              name: 'text',
              type: 'textarea',
              localized: true,
              label: { en: 'Text under the heading', ar: 'النص تحت العنوان' },
              admin: {
                description: {
                  en: 'Optional: a sentence or two on what the video shows. The heading itself is in Site settings, Interface texts.',
                  ar: 'اختياري: جملة أو جملتان عما يعرضه الفيديو. أما العنوان نفسه ففي إعدادات الموقع، نصوص الواجهة.',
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
                  en: 'Empty fields use the service name and summary.',
                  ar: 'الحقول الفارغة تستخدم اسم الخدمة وملخصها.',
                },
              },
              fields: [
                { name: 'metaTitle', type: 'text', localized: true },
                { name: 'metaDescription', type: 'textarea', localized: true },
                { name: 'ogImage', type: 'upload', relationTo: 'media' },
              ],
            },
          ],
        },
      ],
    },
    {
      // Not required in the database: services saved before service pages existed get theirs from the content upgrade.
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      validate: validateSlugPresent,
      hooks: { beforeValidate: [formatSlug] },
      admin: {
        position: 'sidebar',
        description: {
          en: 'The address of the service page: English, lowercase, dashes. e.g. document-automation opens at /ar/services/document-automation.',
          ar: 'عنوان صفحة الخدمة: بالإنجليزية وحروف صغيرة وشرطات. مثلًا document-automation تفتح على \u200E/ar/services/document-automation\u200F.',
        },
      },
    },
    iconField,
    {
      name: 'size',
      type: 'select',
      defaultValue: 'normal',
      options: [
        { label: { en: 'Normal card', ar: 'بطاقة عادية' }, value: 'normal' },
        { label: { en: 'Wide card', ar: 'بطاقة عريضة' }, value: 'wide' },
      ],
      admin: {
        position: 'sidebar',
        description: {
          en: 'In the card layouts of the Services section, a wide card takes more room. Use it for one or two main services.',
          ar: 'في طرق عرض البطاقات بقسم الخدمات، تأخذ البطاقة العريضة مساحة أكبر. استخدمها لخدمة أو خدمتين أساسيتين.',
        },
      },
    },
    orderField,
    publishedField,
  ],
}
