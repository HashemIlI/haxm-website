import type { Block, Field } from 'payload'

import type { AdminText } from '../fields/adminLabels'
import { adminTexts } from '../fields/adminTexts'
import { hideField, highlightHelp, sectionHeader, sectionSettings } from '../fields/sectionHeader'
import { iconField } from '../fields/icon'
import { validateHref } from '../fields/validate'

/** Groups in the "Add section" window. */
const groups = {
  main: { en: 'Main', ar: 'أساسية' },
  company: { en: 'About your company', ar: 'عن شركتك' },
  lists: { en: 'From your lists', ar: 'من القوائم' },
  general: { en: 'General', ar: 'عامة' },
} satisfies Record<string, AdminText>

type SectionConfig = Omit<Block, 'fields' | 'labels'> & {
  labels: { singular: AdminText; plural: AdminText }
  /** The default anchor, used in links like /ar#services. */
  anchor: string
  group: AdminText
  fields: Field[]
}

/**
 * Every section has the same frame in the dashboard: the switch to hide it on top, then its
 * content, then its background and anchor, folded away. Its row shows the section type and
 * the title as typed, so the list of sections reads like the page.
 */
const section = ({ anchor, group, fields, ...block }: SectionConfig): Block => ({
  ...block,
  admin: {
    ...block.admin,
    group,
    components: {
      ...block.admin?.components,
      Label: { path: '/components/admin/SectionRowLabel#SectionRowLabel', clientProps: { name: block.labels.singular } },
    },
  },
  fields: [hideField, ...fields, sectionSettings(anchor)],
})

/** In sections that list a collection: where its items are edited, with a link to the list. */
const listLink = (collection: string, text: AdminText): Field => ({
  name: 'editList',
  type: 'ui',
  admin: { components: { Field: { path: '/components/admin/ListLink#ListLink', clientProps: { collection, text } } } },
})

const button = (name: string, label: { en: string; ar: string }): Field => ({
  name,
  type: 'group',
  label,
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', localized: true, admin: { width: '50%' } },
        {
          name: 'href',
          type: 'text',
          validate: validateHref,
          admin: {
            width: '50%',
            description: {
              en: '#contact, #services, a page like /about, or a full https:// link',
              ar: '\u200E#contact\u200F أو \u200E#services\u200F، أو صفحة مثل \u200E/about\u200F، أو رابط كامل يبدأ بـ \u200Ehttps://',
            },
          },
        },
      ],
    },
  ],
})

const mainButton = { en: 'Main button', ar: 'الزر الرئيسي' }

const limitField: Field = {
  name: 'limit',
  type: 'number',
  defaultValue: 0,
  min: 0,
  admin: {
    description: {
      en: '0 shows all published items, sorted by their order.',
      ar: '0 يعرض كل العناصر المنشورة مرتبة حسب ترتيبها.',
    },
  },
}

export const HeroBlock = section({
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: { en: 'Hero', ar: 'الواجهة' }, plural: { en: 'Hero', ar: 'الواجهة' } },
  anchor: 'top',
  group: groups.main,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Text', ar: 'النص' },
          fields: [
            { name: 'eyebrow', type: 'text', localized: true },
            { name: 'headline', type: 'text', localized: true, required: true, admin: { description: highlightHelp } },
            { name: 'subheadline', type: 'textarea', localized: true },
            {
              name: 'highlights',
              type: 'array',
              maxRows: 4,
              admin: { description: { en: 'Short facts under the buttons, e.g. "Arabic-first".', ar: 'معلومات قصيرة تحت الأزرار، مثل: العربية أولًا.' } },
              fields: [{ name: 'text', type: 'text', localized: true, required: true }],
            },
          ],
        },
        {
          label: { en: 'Buttons', ar: 'الأزرار' },
          fields: [
            button('primary', mainButton),
            button('secondary', { en: 'Second button', ar: 'الزر الثاني' }),
            {
              name: 'showScrollCue',
              type: 'checkbox',
              defaultValue: true,
              admin: { description: { en: 'A small arrow at the bottom that invites visitors to scroll.', ar: 'سهم صغير في الأسفل يدعو الزائر للتمرير.' } },
            },
          ],
        },
        {
          label: { en: 'Beside the text', ar: 'بجانب النص' },
          fields: [
            {
              name: 'visual',
              type: 'select',
              defaultValue: 'orbit',
              label: { en: 'What shows beside the text', ar: 'ما يظهر بجانب النص' },
              options: [
                { label: { en: 'Abstract picture with floating tags', ar: 'صورة فنية تطفو حولها وسوم' }, value: 'orbit' },
                { label: { en: 'Assistant window, over a photo if you add one', ar: 'نافذة المساعد، فوق صورة إن أضفتها' }, value: 'console' },
                { label: { en: 'Photo only', ar: 'صورة فقط' }, value: 'image' },
                { label: { en: 'Animated logo', ar: 'الشعار المتحرك' }, value: 'logo' },
                { label: { en: 'Nothing (centred text)', ar: 'لا شيء (نص في المنتصف)' }, value: 'none' },
              ],
            },
            {
              name: 'art',
              type: 'upload',
              relationTo: 'media',
              admin: {
                condition: (_, sibling) => sibling?.visual === 'orbit',
                description: {
                  en: 'An abstract 3D picture on a dark background, without people or text; square works best. Its edges fade into the page.',
                  ar: 'صورة فنية ثلاثية الأبعاد على خلفية داكنة، بدون أشخاص أو كتابة، ويفضّل أن تكون مربعة. تذوب أطرافها في خلفية الصفحة.',
                },
              },
            },
            {
              name: 'orbitTags',
              type: 'array',
              maxRows: 6,
              admin: {
                condition: (_, sibling) => sibling?.visual === 'orbit',
                description: {
                  en: 'Tags floating around the picture. Add a link to open a page, e.g. /services/document-automation.',
                  ar: 'وسوم تطفو حول الصورة. أضف رابطًا لفتح صفحة، مثل ‎/services/document-automation‏.',
                },
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', localized: true, required: true, admin: { width: '50%' } },
                    {
                      name: 'href',
                      type: 'text',
                      validate: validateHref,
                      admin: { width: '50%', description: { en: 'Optional link', ar: 'رابط اختياري' } },
                    },
                  ],
                },
              ],
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: { en: 'Photo', ar: 'الصورة' },
              admin: {
                // An empty choice shows the assistant window, as on the site.
                condition: (_, sibling) => !sibling?.visual || sibling?.visual === 'console' || sibling?.visual === 'image',
                description: {
                  en: 'A photo of people at work, e.g. professionals in a Saudi office; a portrait photo works best. The assistant window sits over its lower part, so keep faces in the upper part. It can be made with AI or be one of your own photos, with no text in it.',
                  ar: 'صورة لأشخاص في العمل، مثل موظفين في مكتب سعودي، ويفضّل أن تكون طولية. تظهر نافذة المساعد فوق جزئها السفلي، فالأفضل أن تكون الوجوه في الجزء العلوي. يمكن أن تكون مولّدة بالذكاء الاصطناعي أو من صورك، دون أي كتابة فيها.',
                },
              },
            },
            {
              name: 'console',
              type: 'group',
              label: { en: 'Assistant window', ar: 'نافذة المساعد' },
              admin: {
                condition: (_, sibling) => !sibling?.visual || sibling?.visual === 'console',
                description: {
                  en: 'The illustrated chat beside the headline. Every word here is yours to change.',
                  ar: 'المحادثة المرسومة بجانب العنوان. كل كلمة فيها قابلة للتعديل.',
                },
              },
              fields: [
                { name: 'title', type: 'text', localized: true },
                {
                  name: 'status',
                  type: 'text',
                  localized: true,
                  admin: { description: { en: 'Small label in the top corner, e.g. "Online".', ar: 'نص صغير في أعلى النافذة، مثل: متصل.' } },
                },
                { name: 'question', type: 'text', localized: true },
                { name: 'answer', type: 'textarea', localized: true },
                { name: 'source', type: 'text', localized: true },
                {
                  name: 'tags',
                  type: 'array',
                  maxRows: 4,
                  fields: [{ name: 'text', type: 'text', localized: true, required: true }],
                },
                {
                  name: 'sideCards',
                  type: 'array',
                  maxRows: 2,
                  admin: { description: { en: 'Small cards floating around the window.', ar: 'بطاقات صغيرة تطفو حول النافذة.' } },
                  fields: [
                    { name: 'label', type: 'text', localized: true, required: true, label: { en: 'Small text', ar: 'النص الصغير' } },
                    { name: 'value', type: 'text', localized: true, required: true, label: { en: 'Main text', ar: 'النص الرئيسي' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    // Kept from the first design so the database column stays; "Beside the text" replaced it.
    { name: 'showAnimatedLogo', type: 'checkbox', admin: { hidden: true } },
  ],
})

export const ProblemBlock = section({
  slug: 'problem',
  interfaceName: 'ProblemBlock',
  labels: { singular: { en: 'Problem', ar: 'المشكلة' }, plural: { en: 'Problem', ar: 'المشكلة' } },
  anchor: 'problem',
  group: groups.company,
  fields: [
    ...sectionHeader(),
    {
      name: 'items',
      type: 'array',
      label: { en: 'Problems', ar: 'المشكلات' },
      labels: { singular: { en: 'Problem', ar: 'مشكلة' }, plural: { en: 'Problems', ar: 'المشكلات' } },
      minRows: 1,
      maxRows: 6,
      fields: [
        iconField,
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'description', type: 'textarea', localized: true },
      ],
    },
  ],
})

export const ServicesBlock = section({
  slug: 'services',
  interfaceName: 'ServicesBlock',
  labels: { singular: { en: 'Services', ar: 'الخدمات' }, plural: { en: 'Services', ar: 'الخدمات' } },
  anchor: 'services',
  group: groups.lists,
  fields: [
    ...sectionHeader(),
    listLink('services', adminTexts.editServices),
    limitField,
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'grid',
      options: [
        { label: { en: 'Picture cards that open each service page', ar: 'بطاقات بالصور تفتح صفحة كل خدمة' }, value: 'grid' },
        { label: { en: 'One at a time (tabs)', ar: 'واحدة في كل مرة (تبويبات)' }, value: 'tabs' },
        { label: { en: 'Large cards with all details', ar: 'بطاقات كبيرة بكل التفاصيل' }, value: 'cards' },
      ],
    },
    {
      name: 'outcomeLabel',
      type: 'text',
      localized: true,
      admin: {
        condition: (_, sibling) => sibling?.layout === 'tabs' || sibling?.layout === 'cards',
        description: { en: 'e.g. "Outcome". Empty uses the interface text.', ar: 'مثل: النتيجة. إذا تُرك فارغًا يُستخدم نص الواجهة.' },
      },
    },
  ],
})

export const LiveDemoBlock = section({
  slug: 'liveDemo',
  interfaceName: 'LiveDemoBlock',
  labels: { singular: { en: 'Live demo', ar: 'الديمو' }, plural: { en: 'Live demo', ar: 'الديمو' } },
  anchor: 'demo',
  group: groups.company,
  fields: [
    {
      type: 'tabs',
      tabs: [
        { label: { en: 'Heading', ar: 'العنوان' }, fields: sectionHeader() },
        {
          label: { en: 'Chat window', ar: 'نافذة المحادثة' },
          fields: [
            {
              name: 'companyName',
              type: 'text',
              localized: true,
              admin: { description: { en: 'The fictional company the demo answers for.', ar: 'الشركة الخيالية التي يجيب الديمو باسمها.' } },
            },
            { name: 'disclaimer', type: 'text', localized: true },
            { name: 'inputPlaceholder', type: 'text', localized: true },
            { name: 'greeting', type: 'textarea', localized: true },
            {
              name: 'fallbackAnswer',
              type: 'textarea',
              localized: true,
              admin: { description: { en: 'Used when no question matches.', ar: 'يظهر عندما لا يطابق السؤال أي إجابة.' } },
            },
          ],
        },
        {
          label: { en: 'Answers', ar: 'الإجابات' },
          fields: [
            {
              name: 'knowledge',
              type: 'array',
              admin: {
                description: {
                  en: 'Scripted answers. The demo matches the visitor’s words against the keywords and shows the answer with its source. Swap for a real API later.',
                  ar: 'إجابات مكتوبة مسبقًا. يطابق الديمو كلمات الزائر مع الكلمات المفتاحية ويعرض الإجابة مع مصدرها. يمكن ربطه لاحقًا بمساعد حقيقي.',
                },
              },
              fields: [
                {
                  name: 'question',
                  type: 'text',
                  localized: true,
                  required: true,
                  admin: { description: { en: 'Shown as a suggestion chip.', ar: 'يظهر كاقتراح يضغط عليه الزائر.' } },
                },
                {
                  name: 'keywords',
                  type: 'text',
                  localized: true,
                  admin: { description: { en: 'Comma separated words that trigger this answer.', ar: 'كلمات تفصل بينها فواصل، تُظهر هذه الإجابة.' } },
                },
                { name: 'answer', type: 'textarea', localized: true, required: true },
                {
                  name: 'source',
                  type: 'text',
                  localized: true,
                  admin: { description: { en: 'e.g. Returns policy, page 2', ar: 'مثل: سياسة الاسترجاع، صفحة 2' } },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
})

export const HowWeWorkBlock = section({
  slug: 'howWeWork',
  interfaceName: 'HowWeWorkBlock',
  labels: { singular: { en: 'How we work', ar: 'طريقة العمل' }, plural: { en: 'How we work', ar: 'طريقة العمل' } },
  anchor: 'how-we-work',
  group: groups.company,
  fields: [
    ...sectionHeader(),
    {
      name: 'steps',
      type: 'array',
      minRows: 2,
      maxRows: 6,
      fields: [
        iconField,
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'description', type: 'textarea', localized: true },
        {
          name: 'duration',
          type: 'text',
          localized: true,
          admin: { description: { en: 'Optional, e.g. "Week 1".', ar: 'اختياري، مثل: الأسبوع الأول.' } },
        },
      ],
    },
  ],
})

export const SectorsBlock = section({
  slug: 'sectors',
  interfaceName: 'SectorsBlock',
  labels: { singular: { en: 'Sectors', ar: 'القطاعات' }, plural: { en: 'Sectors', ar: 'القطاعات' } },
  anchor: 'sectors',
  group: groups.lists,
  fields: [
    ...sectionHeader(),
    listLink('sectors', adminTexts.editSectors),
    limitField,
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'tiles',
      options: [
        { label: { en: 'Picture tiles', ar: 'مربعات بالصور' }, value: 'tiles' },
        { label: { en: 'List', ar: 'قائمة' }, value: 'list' },
      ],
    },
  ],
})

export const UseCasesBlock = section({
  slug: 'useCases',
  interfaceName: 'UseCasesBlock',
  labels: { singular: { en: 'Use cases', ar: 'حالات الاستخدام' }, plural: { en: 'Use cases', ar: 'حالات الاستخدام' } },
  anchor: 'use-cases',
  group: groups.lists,
  fields: [
    ...sectionHeader(),
    listLink('use-cases', adminTexts.editUseCases),
    limitField,
    {
      type: 'row',
      fields: [
        { name: 'problemLabel', type: 'text', localized: true, admin: { width: '33%' } },
        { name: 'solutionLabel', type: 'text', localized: true, admin: { width: '33%' } },
        { name: 'resultLabel', type: 'text', localized: true, admin: { width: '33%' } },
      ],
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'tabs',
      options: [
        { label: { en: 'One at a time (tabs)', ar: 'واحدة في كل مرة (تبويبات)' }, value: 'tabs' },
        { label: { en: 'Cards', ar: 'بطاقات' }, value: 'cards' },
      ],
    },
  ],
})

export const WhyUsBlock = section({
  slug: 'whyUs',
  interfaceName: 'WhyUsBlock',
  labels: { singular: { en: 'Why HAXM.AI', ar: 'لماذا هاكزم' }, plural: { en: 'Why HAXM.AI', ar: 'لماذا هاكزم' } },
  anchor: 'why-us',
  group: groups.company,
  fields: [
    ...sectionHeader(),
    {
      name: 'points',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'description', type: 'textarea', localized: true },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: { en: 'Optional, e.g. the founder photo.', ar: 'اختيارية، مثل صورة المؤسس.' } },
    },
    {
      name: 'imageCaption',
      type: 'text',
      localized: true,
      admin: { description: { en: 'e.g. the founder’s name and role.', ar: 'مثل اسم المؤسس ومنصبه.' } },
    },
    {
      name: 'quote',
      type: 'textarea',
      localized: true,
      admin: { description: { en: 'Optional short quote shown in a highlighted tile.', ar: 'اقتباس قصير اختياري يظهر في مربع مميز.' } },
    },
  ],
})

export const TrustBlock = section({
  slug: 'trust',
  interfaceName: 'TrustBlock',
  labels: { singular: { en: 'Data & trust', ar: 'البيانات والثقة' }, plural: { en: 'Data & trust', ar: 'البيانات والثقة' } },
  anchor: 'trust',
  group: groups.company,
  fields: [
    ...sectionHeader(),
    {
      name: 'points',
      type: 'array',
      maxRows: 6,
      fields: [
        iconField,
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'description', type: 'textarea', localized: true },
      ],
    },
  ],
})

export const FAQBlock = section({
  slug: 'faq',
  interfaceName: 'FAQBlock',
  labels: { singular: { en: 'FAQ', ar: 'الأسئلة الشائعة' }, plural: { en: 'FAQ', ar: 'الأسئلة الشائعة' } },
  anchor: 'faq',
  group: groups.lists,
  fields: [
    ...sectionHeader(),
    listLink('faqs', adminTexts.editFaqs),
    limitField,
    button('primary', { en: 'Button under the title', ar: 'زر تحت العنوان' }),
  ],
})

export const CTABlock = section({
  slug: 'cta',
  interfaceName: 'CTABlock',
  labels: { singular: { en: 'Final call to action', ar: 'الدعوة الختامية' }, plural: { en: 'Final call to action', ar: 'الدعوة الختامية' } },
  anchor: 'cta',
  group: groups.main,
  fields: [
    ...sectionHeader(),
    button('primary', mainButton),
    button('secondary', { en: 'Second button', ar: 'الزر الثاني' }),
    {
      name: 'showWhatsApp',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: { en: 'Adds a WhatsApp button using the number in Site settings.', ar: 'يضيف زر واتساب بالرقم المحفوظ في إعدادات الموقع.' },
      },
    },
    { name: 'whatsAppLabel', type: 'text', localized: true },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Background picture (optional)', ar: 'صورة الخلفية (اختيارية)' },
      admin: {
        description: {
          en: 'An abstract picture behind the text, without people or text. It is darkened so the text stays easy to read.',
          ar: 'صورة فنية خلف النص، بدون أشخاص أو كتابة. تُعتَّم حتى يبقى النص سهل القراءة.',
        },
      },
    },
  ],
})

export const ContactBlock = section({
  slug: 'contact',
  interfaceName: 'ContactBlock',
  labels: { singular: { en: 'Contact form', ar: 'نموذج التواصل' }, plural: { en: 'Contact form', ar: 'نموذج التواصل' } },
  anchor: 'contact',
  group: groups.main,
  fields: [
    ...sectionHeader(),
    {
      type: 'collapsible',
      label: { en: 'Form texts (optional)', ar: 'نصوص النموذج (اختياري)' },
      admin: {
        initCollapsed: true,
        description: {
          en: 'The form already has texts in both languages. Fill these only to change them.',
          ar: 'للنموذج نصوص جاهزة باللغتين. املأ هذه الحقول فقط إذا أردت تغييرها.',
        },
      },
      fields: [
        {
          name: 'infoLabels',
          type: 'group',
          admin: {
            description: {
              en: 'Labels beside your email, phone, WhatsApp and service area (set in Site settings > Contact). Empty uses the interface texts.',
              ar: 'العناوين بجانب بريدك ورقم جوالك وواتساب ومناطق الخدمة (تُضبط في إعدادات الموقع > التواصل). إذا تُركت فارغة تُستخدم نصوص الواجهة.',
            },
          },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'email', type: 'text', localized: true, admin: { width: '25%' } },
                { name: 'phone', type: 'text', localized: true, admin: { width: '25%' } },
                { name: 'whatsapp', type: 'text', localized: true, admin: { width: '25%' } },
                { name: 'location', type: 'text', localized: true, admin: { width: '25%' } },
              ],
            },
          ],
        },
        {
          name: 'labels',
          type: 'group',
          admin: {
            description: {
              en: 'The form’s field names, button and messages. Empty uses the interface texts.',
              ar: 'أسماء حقول النموذج والزر والرسائل. إذا تُركت فارغة تُستخدم نصوص الواجهة.',
            },
          },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'name', type: 'text', localized: true, admin: { width: '33%' } },
                { name: 'company', type: 'text', localized: true, admin: { width: '33%' } },
                { name: 'email', type: 'text', localized: true, admin: { width: '33%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'phone', type: 'text', localized: true, admin: { width: '33%' } },
                { name: 'service', type: 'text', localized: true, admin: { width: '33%' } },
                { name: 'message', type: 'text', localized: true, admin: { width: '33%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'submit', type: 'text', localized: true, admin: { width: '33%' } },
                { name: 'success', type: 'text', localized: true, admin: { width: '33%' } },
                { name: 'error', type: 'text', localized: true, admin: { width: '33%' } },
              ],
            },
          ],
        },
      ],
    },
  ],
})

const linkFields: Field[] = [
  {
    type: 'row',
    fields: [
      { name: 'label', type: 'text', localized: true, admin: { width: '50%' } },
      {
        name: 'href',
        type: 'text',
        validate: validateHref,
        admin: {
          width: '50%',
          description: {
            en: '#contact, /about or https://…. With no text, the link reads “Learn more”.',
            ar: '\u200E#contact\u200F أو \u200E/about\u200F أو \u200Ehttps://…\u200F. بدون نص يظهر الرابط باسم «اعرف المزيد».',
          },
        },
      },
    ],
  },
]

export const StatsBlock = section({
  slug: 'stats',
  interfaceName: 'StatsBlock',
  labels: { singular: { en: 'Numbers', ar: 'أرقام' }, plural: { en: 'Numbers', ar: 'أرقام' } },
  anchor: 'numbers',
  group: groups.company,
  fields: [
    { name: 'eyebrow', type: 'text', localized: true },
    { name: 'title', type: 'text', localized: true, admin: { description: highlightHelp } },
    {
      name: 'items',
      type: 'array',
      label: { en: 'Numbers', ar: 'الأرقام' },
      labels: { singular: { en: 'Number', ar: 'رقم' }, plural: { en: 'Numbers', ar: 'الأرقام' } },
      minRows: 1,
      maxRows: 6,
      admin: {
        description: {
          en: 'Use only true numbers. A plain number counts up when it scrolls into view.',
          ar: 'استخدم أرقامًا حقيقية فقط. الرقم البسيط يعدّ تصاعديًا عند ظهوره.',
        },
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'prefix', type: 'text', localized: true, admin: { width: '20%' } },
            {
              name: 'value',
              type: 'text',
              required: true,
              label: { en: 'Number', ar: 'الرقم' },
              admin: { width: '30%', description: { en: 'e.g. 30 or 24/7', ar: 'مثل 30 أو 24/7' } },
            },
            {
              name: 'suffix',
              type: 'text',
              localized: true,
              admin: { width: '20%', description: { en: 'e.g. min', ar: 'مثل: دقيقة' } },
            },
          ],
        },
        { name: 'label', type: 'text', localized: true, required: true, label: { en: 'Caption', ar: 'الوصف' } },
      ],
    },
  ],
})

export const LogoStripBlock = section({
  slug: 'logoStrip',
  interfaceName: 'LogoStripBlock',
  labels: { singular: { en: 'Logo strip', ar: 'شريط الشعارات' }, plural: { en: 'Logo strip', ar: 'شريط الشعارات' } },
  anchor: 'logos',
  group: groups.general,
  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
      admin: {
        description: {
          en: 'e.g. "Tools we build with" or, once you have them, "Trusted by".',
          ar: 'مثل: التقنيات التي نبني بها، أو لاحقًا عندما يكون لديك عملاء: يثق بنا.',
        },
      },
    },
    {
      name: 'items',
      type: 'array',
      label: { en: 'Logos', ar: 'الشعارات' },
      labels: { singular: { en: 'Logo', ar: 'شعار' }, plural: { en: 'Logos', ar: 'الشعارات' } },
      minRows: 1,
      admin: {
        description: {
          en: 'A logo picture, or just a name. Add real client logos only with their permission.',
          ar: 'صورة شعار أو اسم فقط. لا تضف شعارات عملاء حقيقيين إلا بإذنهم.',
        },
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
            { name: 'logo', type: 'upload', relationTo: 'media', admin: { width: '50%' } },
          ],
        },
      ],
    },
    {
      name: 'scroll',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: { en: 'Slide the logos slowly. Untick to show them still.', ar: 'تتحرك الشعارات ببطء. أزل العلامة لعرضها ثابتة.' } },
    },
  ],
})

export const FeatureGridBlock = section({
  slug: 'featureGrid',
  interfaceName: 'FeatureGridBlock',
  labels: { singular: { en: 'Cards', ar: 'بطاقات' }, plural: { en: 'Cards', ar: 'بطاقات' } },
  anchor: 'features',
  group: groups.general,
  fields: [
    ...sectionHeader(),
    {
      type: 'row',
      fields: [
        {
          name: 'columns',
          type: 'select',
          defaultValue: '3',
          options: ['2', '3', '4'].map((v) => ({ label: v, value: v })),
          admin: { width: '50%' },
        },
        {
          name: 'style',
          type: 'select',
          defaultValue: 'cards',
          options: [
            { label: { en: 'Cards', ar: 'بطاقات' }, value: 'cards' },
            { label: { en: 'Lines', ar: 'خطوط' }, value: 'lines' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'items',
      type: 'array',
      label: { en: 'Cards', ar: 'البطاقات' },
      labels: { singular: { en: 'Card', ar: 'بطاقة' }, plural: { en: 'Cards', ar: 'البطاقات' } },
      minRows: 1,
      fields: [
        iconField,
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'description', type: 'textarea', localized: true },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          admin: { description: { en: 'Optional. Shown instead of the icon.', ar: 'اختيارية. تظهر بدل الأيقونة.' } },
        },
        { name: 'link', type: 'group', fields: linkFields },
      ],
    },
  ],
})

export const ImageTextBlock = section({
  slug: 'imageText',
  interfaceName: 'ImageTextBlock',
  labels: { singular: { en: 'Picture and text', ar: 'صورة ونص' }, plural: { en: 'Picture and text', ar: 'صورة ونص' } },
  anchor: 'story',
  group: groups.general,
  fields: [
    ...sectionHeader(),
    { name: 'body', type: 'richText', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'imageSide',
      type: 'select',
      defaultValue: 'end',
      options: [
        { label: { en: 'After the text', ar: 'بعد النص' }, value: 'end' },
        { label: { en: 'Before the text', ar: 'قبل النص' }, value: 'start' },
      ],
    },
    {
      name: 'bullets',
      type: 'array',
      fields: [{ name: 'text', type: 'text', localized: true, required: true }],
    },
    button('primary', mainButton),
  ],
})

export const TestimonialsBlock = section({
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
  labels: { singular: { en: 'Client quotes', ar: 'آراء العملاء' }, plural: { en: 'Client quotes', ar: 'آراء العملاء' } },
  anchor: 'clients',
  group: groups.general,
  fields: [
    ...sectionHeader(),
    {
      name: 'items',
      type: 'array',
      label: { en: 'Quotes', ar: 'الاقتباسات' },
      labels: { singular: { en: 'Quote', ar: 'اقتباس' }, plural: { en: 'Quotes', ar: 'الاقتباسات' } },
      minRows: 1,
      admin: { description: { en: 'Real quotes only, with the client’s permission.', ar: 'اقتباسات حقيقية فقط، وبإذن العميل.' } },
      fields: [
        { name: 'quote', type: 'textarea', localized: true, required: true },
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', localized: true, required: true, admin: { width: '33%' } },
            { name: 'role', type: 'text', localized: true, admin: { width: '33%' } },
            { name: 'company', type: 'text', localized: true, admin: { width: '33%' } },
          ],
        },
        { name: 'photo', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
})

export const RichTextBlock = section({
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  labels: { singular: { en: 'Text', ar: 'نص' }, plural: { en: 'Text', ar: 'نص' } },
  anchor: 'text',
  group: groups.general,
  fields: [
    { name: 'eyebrow', type: 'text', localized: true },
    { name: 'title', type: 'text', localized: true, admin: { description: highlightHelp } },
    { name: 'body', type: 'richText', localized: true },
  ],
})

/** Every section type. The homepage and every page can use any of them, in any order. */
export const homepageBlocks: Block[] = [
  HeroBlock,
  LogoStripBlock,
  ProblemBlock,
  StatsBlock,
  ServicesBlock,
  LiveDemoBlock,
  HowWeWorkBlock,
  SectorsBlock,
  UseCasesBlock,
  WhyUsBlock,
  TrustBlock,
  FeatureGridBlock,
  ImageTextBlock,
  TestimonialsBlock,
  RichTextBlock,
  FAQBlock,
  CTABlock,
  ContactBlock,
]
