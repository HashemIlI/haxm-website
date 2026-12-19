import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: { en: 'User', ar: 'مستخدم' }, plural: { en: 'Users', ar: 'المستخدمون' } },
  admin: { useAsTitle: 'email', group: { en: 'Admin', ar: 'الإدارة' } },
  auth: true,
  fields: [{ name: 'name', type: 'text' }],
}
