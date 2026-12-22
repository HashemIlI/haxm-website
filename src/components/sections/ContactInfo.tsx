import { Mail, MapPin, Phone } from 'lucide-react'
import React from 'react'

import { WhatsAppIcon } from '@/components/site/WhatsAppButton'
import type { UiStrings } from '@/lib/i18n'
import { phoneText, telHref } from '@/lib/phone'
import type { ContactBlock, SiteSetting } from '@/payload-types'

/** The company's contact details beside a contact form. What Site settings doesn't have yet is left out. */
export const ContactInfo = ({
  settings,
  t,
  labels,
  whatsapp,
}: {
  settings: SiteSetting
  t: UiStrings
  /** Other names for the rows, set in the contact section. */
  labels?: ContactBlock['infoLabels']
  /** Adds a row for WhatsApp, on pages without a WhatsApp button beside the form. */
  whatsapp?: string | null
}) => {
  const tel = telHref(settings.phone)
  if (!settings.email && !tel && !whatsapp && !settings.location) return null
  return (
    <ul className="contact__info">
      {settings.email ? (
        <li>
          <Mail size={18} aria-hidden="true" />
          <span className="contact__label">{labels?.email || t.emailLabel}</span>
          <a href={`mailto:${settings.email}`} dir="ltr">
            {settings.email}
          </a>
        </li>
      ) : null}
      {settings.phone && tel ? (
        <li>
          <Phone size={18} aria-hidden="true" />
          <span className="contact__label">{labels?.phone || t.phoneLabel}</span>
          <a href={tel} dir="ltr">
            {phoneText(settings.phone)}
          </a>
        </li>
      ) : null}
      {whatsapp ? (
        <li>
          <WhatsAppIcon size={18} />
          <span className="contact__label">{labels?.whatsapp || t.whatsappLabel}</span>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            {t.whatsapp}
          </a>
        </li>
      ) : null}
      {settings.location ? (
        <li>
          <MapPin size={18} aria-hidden="true" />
          <span className="contact__label">{labels?.location || t.locationLabel}</span>
          <span>{settings.location}</span>
        </li>
      ) : null}
    </ul>
  )
}
