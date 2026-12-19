import type { GlobalConfig } from 'payload'

import { anyone } from '../access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: { en: 'Site settings', ar: 'إعدادات الموقع' },
  admin: { group: { en: 'Site', ar: 'الموقع' } },
  access: { read: anyone },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Brand',
          fields: [
            { name: 'siteName', type: 'text', localized: true, defaultValue: 'HAXM.AI' },
            { name: 'tagline', type: 'text', localized: true },
            {
              name: 'logoOverride',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'Leave empty to use the official brand-kit logo (English logo on English pages, Arabic logo on Arabic pages).',
              },
            },
          ],
        },
        {
          label: 'Navigation',
          fields: [
            {
              name: 'navLinks',
              type: 'array',
              maxRows: 6,
              admin: { description: 'Five links are enough.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', localized: true, required: true, admin: { width: '50%' } },
                    { name: 'href', type: 'text', required: true, admin: { width: '50%', description: '#services or /about' } },
                  ],
                },
              ],
            },
            {
              name: 'headerCta',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', localized: true, admin: { width: '50%' } },
                    { name: 'href', type: 'text', admin: { width: '50%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            { name: 'email', type: 'email' },
            {
              name: 'whatsappNumber',
              type: 'text',
              admin: { description: 'International format, digits only, e.g. 9665XXXXXXXX. Leave empty to hide WhatsApp.' },
            },
            { name: 'whatsappMessage', type: 'text', localized: true, admin: { description: 'Prefilled message.' } },
            { name: 'showFloatingWhatsApp', type: 'checkbox', defaultValue: true },
            { name: 'location', type: 'text', localized: true },
            {
              name: 'socialLinks',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      type: 'select',
                      required: true,
                      options: ['linkedin', 'x', 'github', 'instagram', 'youtube', 'facebook'].map((v) => ({ label: v, value: v })),
                      admin: { width: '30%' },
                    },
                    { name: 'url', type: 'text', required: true, admin: { width: '70%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Footer',
          fields: [
            { name: 'footerText', type: 'textarea', localized: true },
            { name: 'copyright', type: 'text', localized: true, admin: { description: 'The year is added automatically.' } },
          ],
        },
        {
          label: 'SEO',
          fields: [
            { name: 'metaTitle', type: 'text', localized: true },
            { name: 'metaDescription', type: 'textarea', localized: true },
            { name: 'ogImage', type: 'upload', relationTo: 'media', admin: { description: 'Leave empty to use the brand-kit og-image.png.' } },
          ],
        },
      ],
    },
  ],
}
