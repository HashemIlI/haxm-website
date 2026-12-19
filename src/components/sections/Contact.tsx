import { Mail, MapPin } from 'lucide-react'
import React from 'react'

import { WhatsAppIcon } from '@/components/site/WhatsAppButton'
import type { ContactBlock, SiteSetting } from '@/payload-types'

import { ContactForm } from './ContactForm'
import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const Contact = ({
  block,
  locale,
  t,
  theme,
  index,
  settings,
  whatsapp,
}: { block: ContactBlock; settings: SiteSetting; whatsapp: string | null } & SectionContext) => {
  const l = block.labels ?? {}
  const info = block.infoLabels ?? {}
  return (
    <Section anchor={block.anchorId} theme={theme} className="contact">
      <div className="container split">
        <div className="split__side">
          <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} />
          <ul className="contact__info">
            {settings.email ? (
              <li>
                <Mail size={18} aria-hidden="true" />
                <span className="contact__label">{info.email || t.emailLabel}</span>
                <a href={`mailto:${settings.email}`} dir="ltr">
                  {settings.email}
                </a>
              </li>
            ) : null}
            {whatsapp ? (
              <li>
                <WhatsAppIcon size={18} />
                <span className="contact__label">{info.whatsapp || t.whatsappLabel}</span>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  {t.whatsapp}
                </a>
              </li>
            ) : null}
            {settings.location ? (
              <li>
                <MapPin size={18} aria-hidden="true" />
                <span className="contact__label">{info.location || t.locationLabel}</span>
                <span>{settings.location}</span>
              </li>
            ) : null}
          </ul>
        </div>
        <div className="contact__form">
          <ContactForm
            locale={locale}
            labels={{
              name: l.name || t.formName,
              company: l.company || t.formCompany,
              email: l.email || t.formEmail,
              phone: l.phone || t.formPhone,
              service: l.service || t.formService,
              message: l.message || t.formMessage,
              submit: l.submit || t.send,
              sending: t.sending,
              success: l.success || t.formSuccess,
              error: l.error || t.formError,
            }}
          />
        </div>
      </div>
    </Section>
  )
}
