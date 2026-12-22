/**
 * Content version 11 (December 2026, the owner's request): the privacy page no longer calls itself a draft,
 * and it sends visitors to the phone, WhatsApp and the contact form, because the company has no email yet.
 *
 * As in version 9, a text changes only where it is still exactly as seeded, in each language on its own.
 */
import type { Payload } from 'payload'

import { t } from './v2'
import { rewriteDocs } from './v8'
import { type Change, swapsFor } from './v9'

const privacy: Change[] = [
  [
    'content.root.children.children.text',
    t(
      'مسودة: راجع هذا النص مع مختص قبل نشر الموقع.',
      'Draft: review this text with a professional before the site goes live.',
    ),
    t(
      'توضّح هذه الصفحة البيانات التي نجمعها عبر الموقع، وكيف نستخدمها، وكيف تطلب حذفها.',
      'This page explains what information we collect through the site, how we use it and how to ask us to delete it.',
    ),
  ],
  [
    'content.root.children.children.text',
    t(
      'لطلب حذف بياناتك، تواصل معنا عبر البريد الإلكتروني الموضّح في الموقع.',
      'To request the deletion of your data, contact us at the email address shown on the site.',
    ),
    t(
      'لطلب حذف بياناتك أو الاستفسار عنها، اتصل بنا على الرقم الموضّح أسفل هذه الصفحة، أو راسلنا عبر واتساب، أو اكتب لنا من خلال نموذج التواصل في الموقع.',
      'To request the deletion of your data, or to ask about it, call us on the number at the bottom of this page, message us on WhatsApp or write to us through the contact form on the site.',
    ),
  ],
]

export const upgradeV11 = async (payload: Payload) => {
  const swaps = swapsFor(privacy)
  const changed = await rewriteDocs(payload, 'pages', (d) => (d.slug === 'privacy' ? swaps : undefined))
  payload.logger.info(
    changed
      ? 'Version 11: the privacy page is no longer marked as a draft. Texts an editor changed are left as they were.'
      : 'Version 11: no seeded text is left to reword on the privacy page.',
  )
}
