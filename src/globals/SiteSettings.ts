import type { GlobalConfig } from 'payload'

import { anyone } from '../access'
import { validateHref, validateWebUrl, validateWhatsApp } from '../fields/validate'
import { ui } from '../lib/i18n'
import { socialPlatforms } from '../lib/social'

const linkRow = (hrefHelp = '#services, /about or https://…') => ({
  type: 'row' as const,
  fields: [
    { name: 'label', type: 'text' as const, localized: true, required: true, admin: { width: '50%' } },
    { name: 'href', type: 'text' as const, required: true, validate: validateHref, admin: { width: '50%', description: hrefHelp } },
  ],
})

/** Every fixed interface text on the site, editable here. Empty fields use the default shown in grey. */
const uiTextFields = (Object.keys(ui.en) as (keyof typeof ui.en)[]).map((key) => ({
  name: key,
  type: 'text' as const,
  localized: true,
  admin: { placeholder: `${ui.ar[key]} / ${ui.en[key]}` },
}))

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
            {
              name: 'announcement',
              type: 'group',
              label: { en: 'Announcement bar', ar: 'شريط الإعلان' },
              admin: { description: 'A thin bar above the menu for news or an offer.' },
              fields: [
                { name: 'enabled', type: 'checkbox', defaultValue: false },
                { name: 'text', type: 'text', localized: true },
                {
                  type: 'row',
                  fields: [
                    { name: 'linkLabel', type: 'text', localized: true, admin: { width: '50%' } },
                    { name: 'href', type: 'text', validate: validateHref, admin: { width: '50%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Navigation', ar: 'القائمة' },
          fields: [
            {
              name: 'navLinks',
              type: 'array',
              maxRows: 8,
              admin: { description: 'The menu at the top. Drag to reorder. Five or six links read best.' },
              fields: [linkRow('#services or /about')],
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
            {
              name: 'footerColumns',
              type: 'array',
              maxRows: 4,
              admin: { description: 'Columns of links in the footer, each with its own title.' },
              fields: [
                { name: 'title', type: 'text', localized: true, required: true },
                { name: 'links', type: 'array', fields: [linkRow()] },
              ],
            },
            {
              name: 'showPagesInFooter',
              type: 'checkbox',
              defaultValue: true,
              admin: { description: 'Also list the pages marked "Show in footer" (About, Privacy…).' },
            },
            { name: 'pagesColumnTitle', type: 'text', localized: true, admin: { condition: (data) => data?.showPagesInFooter !== false } },
            { name: 'contactColumnTitle', type: 'text', localized: true },
            {
              name: 'bottomLinks',
              type: 'array',
              admin: { description: 'Small links on the last line, e.g. Privacy, Terms.' },
              fields: [linkRow()],
            },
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
        {
          label: { en: 'Interface texts', ar: 'نصوص الواجهة' },
          description: {
            en: 'Small fixed texts: buttons, form messages, labels for screen readers, the 404 page. Leave a field empty to keep the default shown in grey.',
            ar: 'النصوص الصغيرة الثابتة: الأزرار، رسائل النموذج، تسميات قارئ الشاشة، صفحة 404. اترك الحقل فارغًا لاستخدام النص الافتراضي الظاهر بالرمادي.',
          },
          fields: [{ name: 'uiTexts', type: 'group', label: false, fields: uiTextFields }],
        },
      ],
    },
    {
      name: 'contentVersion',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', readOnly: true, description: 'Used by site updates. Leave as is.' },
    },
  ],
}
