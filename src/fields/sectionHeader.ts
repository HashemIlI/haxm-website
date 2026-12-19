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
        width: '50%',
        description: {
          en: 'Used in links like /ar#services. English letters, numbers and dashes only.',
          ar: 'يُستخدم في روابط مثل \u200E/ar#services. حروف إنجليزية وأرقام وشرطات فقط.',
        },
      },
    },
    {
      name: 'hidden',
      type: 'checkbox',
      label: { en: 'Hide this section', ar: 'إخفاء هذا القسم' },
      defaultValue: false,
      admin: { width: '50%' },
    },
  ],
})

/**
 * Fields every homepage section shares: the anchor used by the nav,
 * a switch to hide it, and its heading text (localized).
 */
export const sectionHeader = (defaults: { anchor: string }): Field[] => [
  anchorRow(defaults.anchor),
  { name: 'eyebrow', type: 'text', localized: true, admin: { description: 'Small label above the title.' } },
  { name: 'title', type: 'text', localized: true, required: true },
  { name: 'intro', type: 'textarea', localized: true },
]

export const orderField: Field = {
  name: 'order',
  type: 'number',
  defaultValue: 0,
  admin: { position: 'sidebar', description: 'Lower numbers show first.' },
}

export const publishedField: Field = {
  name: 'published',
  type: 'checkbox',
  defaultValue: true,
  admin: { position: 'sidebar', description: 'Untick to hide it from the site.' },
}
