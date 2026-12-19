import type { CollectionConfig } from 'payload'

import { loggedIn } from '../access'

/**
 * Contact form submissions. The public never writes here through the REST API:
 * the site's server action creates leads with overrideAccess after validating input.
 */
export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: { en: 'Client message', ar: 'رسالة عميل' }, plural: { en: 'Client messages', ar: 'رسائل العملاء' } },
  admin: {
    useAsTitle: 'name',
    group: { en: 'Inbox', ar: 'الوارد' },
    defaultColumns: ['name', 'company', 'email', 'status', 'createdAt'],
  },
  access: {
    read: loggedIn,
    create: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  timestamps: true,
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'company', type: 'text', admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email', required: true, admin: { width: '50%' } },
        { name: 'phone', type: 'text', admin: { width: '50%' } },
      ],
    },
    { name: 'service', type: 'text', admin: { description: { en: 'What they are interested in.', ar: 'ما يهتم به العميل.' } } },
    { name: 'message', type: 'textarea', required: true },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: { en: 'New', ar: 'جديد' }, value: 'new' },
        { label: { en: 'Contacted', ar: 'تم التواصل' }, value: 'contacted' },
        { label: { en: 'Won', ar: 'تم الاتفاق' }, value: 'won' },
        { label: { en: 'Closed', ar: 'مغلق' }, value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'locale', type: 'text', admin: { position: 'sidebar', readOnly: true } },
    { name: 'notes', type: 'textarea', admin: { description: { en: 'Private notes for your team.', ar: 'ملاحظات خاصة بفريقك.' } } },
  ],
}
