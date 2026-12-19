import type { GlobalConfig } from 'payload'

import { anyone } from '../access'
import { validateHref, validateWebUrl, validateWhatsApp } from '../fields/validate'
import { socialPlatforms } from '../lib/social'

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
          label: { en: 'Brand', ar: 'الهوية' },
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
          label: { en: 'Navigation', ar: 'القائمة' },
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
                    {
                      name: 'href',
                      type: 'text',
                      required: true,
                      validate: validateHref,
                      admin: { width: '50%', description: '#services or /about' },
                    },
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
                    { name: 'href', type: 'text', validate: validateHref, admin: { width: '50%', description: '#contact or /about' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Contact', ar: 'التواصل' },
          fields: [
            { name: 'email', type: 'email' },
            {
              name: 'whatsappNumber',
              type: 'text',
              validate: validateWhatsApp,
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
                      options: Object.entries(socialPlatforms).map(([value, label]) => ({ label, value })),
                      admin: { width: '30%' },
                    },
                    { name: 'url', type: 'text', required: true, validate: validateWebUrl, admin: { width: '70%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Footer', ar: 'التذييل' },
          fields: [
            { name: 'footerText', type: 'textarea', localized: true },
            { name: 'copyright', type: 'text', localized: true, admin: { description: 'The year is added automatically.' } },
          ],
        },
        {
          label: { en: 'SEO', ar: 'محركات البحث' },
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
