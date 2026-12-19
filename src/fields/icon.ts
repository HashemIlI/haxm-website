import type { Field } from 'payload'

/** Keep in sync with src/components/site/Icon.tsx and the names below. */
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

/** What each icon shows, for the dashboard's list. */
const iconNames: Record<IconName, { en: string; ar: string }> = {
  bot: { en: 'Assistant', ar: 'مساعد آلي' },
  workflow: { en: 'Workflow', ar: 'سير العمل' },
  chart: { en: 'Chart', ar: 'رسم بياني' },
  brain: { en: 'Brain', ar: 'دماغ' },
  database: { en: 'Database', ar: 'قاعدة بيانات' },
  shield: { en: 'Shield', ar: 'درع' },
  search: { en: 'Search', ar: 'بحث' },
  rocket: { en: 'Rocket', ar: 'صاروخ' },
  gauge: { en: 'Gauge', ar: 'عدّاد' },
  building: { en: 'Building', ar: 'مبنى' },
  landmark: { en: 'Government', ar: 'جهة حكومية' },
  droplets: { en: 'Water', ar: 'مياه' },
  shopping: { en: 'Shopping', ar: 'تسوق' },
  'heart-pulse': { en: 'Health', ar: 'صحة' },
  graduation: { en: 'Education', ar: 'تعليم' },
  truck: { en: 'Logistics', ar: 'نقل وشحن' },
  message: { en: 'Message', ar: 'رسالة' },
  sparkles: { en: 'Sparkles', ar: 'لمعة' },
  lock: { en: 'Lock', ar: 'قفل' },
  server: { en: 'Server', ar: 'خادم' },
  languages: { en: 'Languages', ar: 'لغات' },
  handshake: { en: 'Handshake', ar: 'مصافحة' },
  target: { en: 'Target', ar: 'هدف' },
  layers: { en: 'Layers', ar: 'طبقات' },
}

export const iconField: Field = {
  name: 'icon',
  type: 'select',
  defaultValue: 'sparkles',
  options: ICONS.map((value) => ({ label: iconNames[value], value })),
  admin: { position: 'sidebar' },
}
