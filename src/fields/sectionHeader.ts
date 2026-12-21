import type { Field } from 'payload'

import { validateAnchor } from './validate'

/** The switch to hide a section. It sits at the top of every section. */
export const hideField: Field = {
  name: 'hidden',
  type: 'checkbox',
  label: { en: 'Hide this section', ar: 'إخفاء هذا القسم' },
  defaultValue: false,
  admin: {
    description: {
      en: 'A hidden section keeps its content here but does not show on the site. On the homepage, the links that point at it (in the menu, buttons, the footer and the announcement bar) are hidden with it, and come back when you show it again.',
      ar: 'القسم المخفي يحتفظ بمحتواه هنا لكنه لا يظهر في الموقع. وفي الصفحة الرئيسية تختفي معه الروابط التي تشير إليه (في القائمة والأزرار والتذييل وشريط الإعلان)، وتعود عندما تُظهره من جديد.',
    },
  },
}

/**
 * A section's background and the anchor used by links like /ar#services.
 * Folded away at the bottom of every section: most edits never need them.
 */
export const sectionSettings = (anchor: string): Field => ({
  type: 'collapsible',
  label: { en: 'Background and link (optional)', ar: 'الخلفية ورابط القسم (اختياري)' },
  admin: { initCollapsed: true },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'theme',
          type: 'select',
          label: { en: 'Background', ar: 'الخلفية' },
          defaultValue: 'auto',
          options: [
            { label: { en: 'Automatic (light)', ar: 'تلقائي (فاتح)' }, value: 'auto' },
            { label: { en: 'Dark (Graphite)', ar: 'داكن' }, value: 'dark' },
            { label: { en: 'Light (Cloud)', ar: 'فاتح' }, value: 'light' },
            { label: { en: 'Mint', ar: 'نعناعي' }, value: 'accent' },
          ],
          admin: {
            width: '50%',
            description: {
              en: 'Automatic keeps the site light, with a soft mint band every other section and the closing call to action in Graphite. Dark and Mint are for a section that must stand out.',
              ar: 'التلقائي يُبقي الموقع فاتحًا، مع شريط نعناعي خفيف بين قسم وآخر، ودعوة الختام بالرمادي الداكن. الداكن والنعناعي لقسم تريد إبرازه فقط.',
            },
          },
        },
        {
          name: 'anchorId',
          type: 'text',
          defaultValue: anchor,
          validate: validateAnchor,
          admin: {
            width: '50%',
            description: {
              en: 'The section’s name in links like /ar#services. English letters, numbers and dashes only.',
              ar: 'اسم القسم في روابط مثل \u200E/ar#services\u200F. حروف إنجليزية وأرقام وشرطات فقط.',
            },
          },
        },
      ],
    },
  ],
})

/** How to highlight words in a title. Shown under every title field. */
export const highlightHelp = {
  en: 'Put [square brackets] around words to highlight them, e.g. "Intelligence [built] for business": a mint underline on light sections, mint letters on dark ones.',
  ar: 'ضع [أقواسًا مربعة] حول الكلمات لإبرازها، مثل: ذكاء [مصمَّم] للأعمال. تظهر بخط نعناعي تحتها في الأقسام الفاتحة، وبحروف نعناعية في الداكنة.',
}

/** The heading most sections start with (every text in Arabic and English). */
export const sectionHeader = (): Field[] => [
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
