import type { Field } from 'payload'

/** Keep in sync with src/components/site/Icon.tsx */
export const ICONS = [
  'bot',
  'workflow',
  'chart',
  'brain',
  'database',
  'shield',
  'search',
  'rocket',
  'gauge',
  'building',
  'landmark',
  'droplets',
  'shopping',
  'heart-pulse',
  'graduation',
  'truck',
  'message',
  'sparkles',
  'lock',
  'server',
  'languages',
  'handshake',
  'target',
  'layers',
] as const

export type IconName = (typeof ICONS)[number]

export const iconField: Field = {
  name: 'icon',
  type: 'select',
  defaultValue: 'sparkles',
  options: ICONS.map((value) => ({ label: value, value })),
  admin: { position: 'sidebar' },
}
