import type { Field } from 'payload'

import { validateAnchor } from './validate'

/** The anchor used by nav links and the switch to hide a section. Every homepage block starts with it. */
export const anchorRow = (anchor: string): Field => ({
  type: 'row',
  fields: [
    {
      name: 'anchorId',
      type: 'text',
      defaultValue: anchor,
      validate: validateAnchor,
      admin: {
        width: '40%',
        description: {
          en: 'Used in links like /ar#services. English letters, numbers and dashes only.',
          ar: 'يُستخدم في روابط مثل \u200E/ar#services. حروف إنجليزية وأرقام وشرطات فقط.',
        },
      },
    },
    {
      name: 'theme',
      type: 'select',
      label: { en: 'Background', ar: 'الخلفية' },
      defaultValue: 'auto',
      options: [
        { label: { en: 'Automatic', ar: 'تلقائي' }, value: 'auto' },
        { label: { en: 'Dark (Graphite)', ar: 'داكن' }, value: 'dark' },
        { label: { en: 'Light (Cloud)', ar: 'فاتح' }, value: 'light' },
        { label: { en: 'Mint', ar: 'نعناعي' }, value: 'accent' },
      ],
      admin: {
        width: '30%',
        description: { en: 'Automatic alternates dark and light sections.', ar: 'التلقائي يبدّل بين الأقسام الداكنة والفاتحة.' },
      },
    },
    {
      name: 'hidden',
      type: 'checkbox',
      label: { en: 'Hide this section', ar: 'إخفاء هذا القسم' },
      defaultValue: false,
      admin: { width: '30%' },
    },
  ],
})

/** How to highlight words in a title. Shown under every title field. */
export const highlightHelp = {
  en: 'Put [square brackets] around words to highlight them in mint, e.g. "Intelligence [built] for business".',
  ar: 'ضع [أقواسًا مربعة] حول الكلمات لإبرازها باللون النعناعي، مثل: ذكاء [مصمَّم] للأعمال',
}

/**
 * Fields every homepage section shares: the anchor used by the nav,
 * a switch to hide it, and its heading text (localized).
 */
export const sectionHeader = (defaults: { anchor: string }): Field[] => [
  anchorRow(defaults.anchor),
  { name: 'eyebrow', type: 'text', localized: true, admin: { description: { en: 'Small label above the title.', ar: 'نص صغير فوق العنوان.' } } },
  { name: 'title', type: 'text', localized: true, required: true, admin: { description: highlightHelp } },
  { name: 'intro', type: 'textarea', localized: true },
]

export const orderField: Field = {
  name: 'order',
  type: 'number',
  defaultValue: 0,
  admin: { position: 'sidebar', description: { en: 'Lower numbers show first.', ar: 'الأرقام الأصغر تظهر أولًا.' } },
}

export const publishedField: Field = {
  name: 'published',
  type: 'checkbox',
  defaultValue: true,
  admin: { position: 'sidebar', description: { en: 'Untick to hide it from the site.', ar: 'أزل العلامة لإخفائه من الموقع.' } },
}
