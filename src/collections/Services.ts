import type { CollectionConfig } from 'payload'

import { anyone } from '../access'
import { orderField, publishedField } from '../fields/sectionHeader'
import { iconField } from '../fields/icon'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: { en: 'Service', ar: 'خدمة' }, plural: { en: 'Services', ar: 'الخدمات' } },
  admin: { useAsTitle: 'title', group: { en: 'Content', ar: 'المحتوى' }, defaultColumns: ['title', 'order', 'published'] },
  access: { read: anyone },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    {
      name: 'summary',
      type: 'textarea',
      localized: true,
      required: true,
      admin: { description: { en: 'One sentence: what it does.', ar: 'جملة واحدة: ماذا تفعل الخدمة.' } },
    },
    {
      name: 'outcome',
      type: 'text',
      localized: true,
      admin: { description: { en: 'The result for the client.', ar: 'النتيجة التي يحصل عليها العميل.' } },
    },
    {
      name: 'proof',
      type: 'text',
      localized: true,
      admin: {
        description: {
          en: 'A project that shows you have built this, e.g. "Built on our work on SupportFlow AI".',
          ar: 'مشروع يثبت أنك نفذت هذا، مثل: مبني على خبرة SupportFlow AI.',
        },
      },
    },
    iconField,
    { name: 'image', type: 'upload', relationTo: 'media' },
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
          en: 'For the Cards layout of the Services section: a wide card takes the full row.',
          ar: 'لطريقة عرض «بطاقات» في قسم الخدمات: البطاقة العريضة تأخذ الصف كاملًا.',
        },
      },
    },
    orderField,
    publishedField,
  ],
}
