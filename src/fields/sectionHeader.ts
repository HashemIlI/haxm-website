import type { Field } from 'payload'

/**
 * Fields every homepage section shares: the anchor used by the nav,
 * a switch to hide it, and its heading text (localized).
 */
export const sectionHeader = (defaults: { anchor: string }): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: 'anchorId',
        type: 'text',
        defaultValue: defaults.anchor,
        admin: {
          width: '50%',
          description: 'Used in links like /ar#services. Letters, numbers and dashes only.',
        },
      },
      {
        name: 'hidden',
        type: 'checkbox',
        label: 'Hide this section',
        defaultValue: false,
        admin: { width: '50%' },
      },
    ],
  },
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
