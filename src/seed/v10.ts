/**
 * Content version 10 (December 2026, the owner's request): the company's number, for calls and for WhatsApp.
 *
 * It goes only where Site settings > Contact is still empty, once, so a number typed or removed in the
 * dashboard stays as the editor left it. The seed calls it too, for a new site.
 */
import type { Payload } from 'payload'

/** A Saudi mobile, with its country code: phones and WhatsApp need it from outside the country. */
const companyPhone = '+966 55 301 9072'

export const upgradeV10 = async (payload: Payload) => {
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const data = {
    ...(settings.phone ? {} : { phone: companyPhone }),
    ...(settings.whatsappNumber ? {} : { whatsappNumber: companyPhone }),
  }
  const filled = Object.keys(data).length
  if (filled) await payload.updateGlobal({ slug: 'site-settings', data, depth: 0 })
  payload.logger.info(
    filled
      ? 'Version 10: the company number is in Site settings > Contact.'
      : 'Version 10: the phone and WhatsApp numbers were already filled in.',
  )
}
