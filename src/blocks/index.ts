import type { Block, Field } from 'payload'

import { anchorRow, highlightHelp, sectionHeader } from '../fields/sectionHeader'
import { iconField } from '../fields/icon'
import { validateHref } from '../fields/validate'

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
              en: '#contact, #demo, a page like /about, or a full https:// link',
              ar: '\u200E#contact\u200F أو \u200E#demo\u200F، أو صفحة مثل \u200E/about\u200F، أو رابط كامل يبدأ بـ \u200Ehttps://',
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

export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: { en: 'Hero', ar: 'الواجهة' }, plural: { en: 'Hero', ar: 'الواجهة' } },
  fields: [
    anchorRow('top'),
    { name: 'eyebrow', type: 'text', localized: true },
    { name: 'headline', type: 'text', localized: true, required: true, admin: { description: highlightHelp } },
    { name: 'subheadline', type: 'textarea', localized: true },
    button('primary', mainButton),
    button('secondary', { en: 'Second button', ar: 'الزر الثاني' }),
    {
      name: 'highlights',
      type: 'array',
      maxRows: 4,
      admin: { description: { en: 'Short facts under the buttons, e.g. "Arabic-first".', ar: 'معلومات قصيرة تحت الأزرار، مثل: العربية أولًا.' } },
      fields: [{ name: 'text', type: 'text', localized: true, required: true }],
    },
    {
      name: 'visual',
      type: 'select',
      defaultValue: 'console',
      label: { en: 'Beside the text', ar: 'بجانب النص' },
      options: [
        { label: { en: 'Assistant window (texts below)', ar: 'نافذة المساعد (النصوص بالأسفل)' }, value: 'console' },
        { label: { en: 'Picture', ar: 'صورة' }, value: 'image' },
        { label: { en: 'Animated logo', ar: 'الشعار المتحرك' }, value: 'logo' },
        { label: { en: 'Nothing (centred text)', ar: 'لا شيء (نص في المنتصف)' }, value: 'none' },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: (_, sibling) => sibling?.visual === 'image',
        description: { en: 'e.g. a real product screenshot or a team photo.', ar: 'مثل لقطة شاشة حقيقية من منتج أو صورة للفريق.' },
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
    // Kept from the first design so the database column stays; "Beside the text" replaced it.
    { name: 'showAnimatedLogo', type: 'checkbox', admin: { hidden: true } },
    {
      name: 'showScrollCue',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: { en: 'A small arrow at the bottom that invites visitors to scroll.', ar: 'سهم صغير في الأسفل يدعو الزائر للتمرير.' } },
    },
  ],
}

export const ProblemBlock: Block = {
  slug: 'problem',
  interfaceName: 'ProblemBlock',
  labels: { singular: { en: 'Problem', ar: 'المشكلة' }, plural: { en: 'Problem', ar: 'المشكلة' } },
  fields: [
    ...sectionHeader({ anchor: 'problem' }),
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
}

export const ServicesBlock: Block = {
  slug: 'services',
  interfaceName: 'ServicesBlock',
  labels: { singular: { en: 'Services', ar: 'الخدمات' }, plural: { en: 'Services', ar: 'الخدمات' } },
  fields: [
    ...sectionHeader({ anchor: 'services' }),
    limitField,
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'tabs',
      options: [
        { label: { en: 'One at a time (tabs)', ar: 'واحدة في كل مرة (تبويبات)' }, value: 'tabs' },
        { label: { en: 'Cards', ar: 'بطاقات' }, value: 'cards' },
      ],
    },
    {
      name: 'outcomeLabel',
      type: 'text',
      localized: true,
      admin: { description: { en: 'e.g. "What you get". Empty uses the interface text.', ar: 'مثل: ما الذي تحصل عليه. إذا تُرك فارغًا يُستخدم نص الواجهة.' } },
    },
  ],
}

export const LiveDemoBlock: Block = {
  slug: 'liveDemo',
  interfaceName: 'LiveDemoBlock',
  labels: { singular: { en: 'Live demo', ar: 'الديمو' }, plural: { en: 'Live demo', ar: 'الديمو' } },
  fields: [
    ...sectionHeader({ anchor: 'demo' }),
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
}

export const HowWeWorkBlock: Block = {
  slug: 'howWeWork',
  interfaceName: 'HowWeWorkBlock',
  labels: { singular: { en: 'How we work', ar: 'طريقة العمل' }, plural: { en: 'How we work', ar: 'طريقة العمل' } },
  fields: [
    ...sectionHeader({ anchor: 'how-we-work' }),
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
}

export const SectorsBlock: Block = {
  slug: 'sectors',
  interfaceName: 'SectorsBlock',
  labels: { singular: { en: 'Sectors', ar: 'القطاعات' }, plural: { en: 'Sectors', ar: 'القطاعات' } },
  fields: [
    ...sectionHeader({ anchor: 'sectors' }),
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
}

export const UseCasesBlock: Block = {
  slug: 'useCases',
  interfaceName: 'UseCasesBlock',
  labels: { singular: { en: 'Use cases', ar: 'حالات الاستخدام' }, plural: { en: 'Use cases', ar: 'حالات الاستخدام' } },
  fields: [
    ...sectionHeader({ anchor: 'use-cases' }),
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
}

export const WhyUsBlock: Block = {
  slug: 'whyUs',
  interfaceName: 'WhyUsBlock',
  labels: { singular: { en: 'Why HAXM.AI', ar: 'لماذا هاكزم' }, plural: { en: 'Why HAXM.AI', ar: 'لماذا هاكزم' } },
  fields: [
    ...sectionHeader({ anchor: 'why-us' }),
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
}

export const TrustBlock: Block = {
  slug: 'trust',
  interfaceName: 'TrustBlock',
  labels: { singular: { en: 'Data & trust', ar: 'البيانات والثقة' }, plural: { en: 'Data & trust', ar: 'البيانات والثقة' } },
  fields: [
    ...sectionHeader({ anchor: 'trust' }),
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
}

export const FAQBlock: Block = {
  slug: 'faq',
  interfaceName: 'FAQBlock',
  labels: { singular: { en: 'FAQ', ar: 'الأسئلة الشائعة' }, plural: { en: 'FAQ', ar: 'الأسئلة الشائعة' } },
  fields: [...sectionHeader({ anchor: 'faq' }), limitField, button('primary', { en: 'Button under the title', ar: 'زر تحت العنوان' })],
}

export const CTABlock: Block = {
  slug: 'cta',
  interfaceName: 'CTABlock',
  labels: { singular: { en: 'Final call to action', ar: 'الدعوة الختامية' }, plural: { en: 'Final call to action', ar: 'الدعوة الختامية' } },
  fields: [
    ...sectionHeader({ anchor: 'cta' }),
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
  ],
}

export const ContactBlock: Block = {
  slug: 'contact',
  interfaceName: 'ContactBlock',
  labels: { singular: { en: 'Contact form', ar: 'نموذج التواصل' }, plural: { en: 'Contact form', ar: 'نموذج التواصل' } },
  fields: [
    ...sectionHeader({ anchor: 'contact' }),
    {
      name: 'infoLabels',
      type: 'group',
      admin: {
        description: {
          en: 'Labels beside your email, WhatsApp and location (set in Site settings > Contact). Empty uses the interface texts.',
          ar: 'العناوين بجانب بريدك وواتساب والمكان (تُضبط في إعدادات الموقع > التواصل). إذا تُركت فارغة تُستخدم نصوص الواجهة.',
        },
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'email', type: 'text', localized: true, admin: { width: '33%' } },
            { name: 'whatsapp', type: 'text', localized: true, admin: { width: '33%' } },
            { name: 'location', type: 'text', localized: true, admin: { width: '33%' } },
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
}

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
            ar: '\u200E#contact\u200F أو \u200E/about\u200F أو \u200Ehttps://…\u200F. بدون نص يظهر الرابط باسم «اعرف أكثر».',
          },
        },
      },
    ],
  },
]

export const StatsBlock: Block = {
  slug: 'stats',
  interfaceName: 'StatsBlock',
  labels: { singular: { en: 'Numbers', ar: 'أرقام' }, plural: { en: 'Numbers', ar: 'أرقام' } },
  fields: [
    anchorRow('numbers'),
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
}

export const LogoStripBlock: Block = {
  slug: 'logoStrip',
  interfaceName: 'LogoStripBlock',
  labels: { singular: { en: 'Logo strip', ar: 'شريط الشعارات' }, plural: { en: 'Logo strip', ar: 'شريط الشعارات' } },
  fields: [
    anchorRow('logos'),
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
}

export const FeatureGridBlock: Block = {
  slug: 'featureGrid',
  interfaceName: 'FeatureGridBlock',
  labels: { singular: { en: 'Cards', ar: 'بطاقات' }, plural: { en: 'Cards', ar: 'بطاقات' } },
  fields: [
    ...sectionHeader({ anchor: 'features' }),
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
}

export const ImageTextBlock: Block = {
  slug: 'imageText',
  interfaceName: 'ImageTextBlock',
  labels: { singular: { en: 'Picture and text', ar: 'صورة ونص' }, plural: { en: 'Picture and text', ar: 'صورة ونص' } },
  fields: [
    ...sectionHeader({ anchor: 'story' }),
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
}

export const TestimonialsBlock: Block = {
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
  labels: { singular: { en: 'Client quotes', ar: 'آراء العملاء' }, plural: { en: 'Client quotes', ar: 'آراء العملاء' } },
  fields: [
    ...sectionHeader({ anchor: 'clients' }),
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
}

export const RichTextBlock: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  labels: { singular: { en: 'Text', ar: 'نص' }, plural: { en: 'Text', ar: 'نص' } },
  fields: [
    anchorRow('text'),
    { name: 'eyebrow', type: 'text', localized: true },
    { name: 'title', type: 'text', localized: true, admin: { description: highlightHelp } },
    { name: 'body', type: 'richText', localized: true },
  ],
}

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
