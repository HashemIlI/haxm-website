import React from 'react'

import { type Locale, ui } from '@/lib/i18n'
import type { ContactBlock, SiteSetting } from '@/payload-types'

import { ContactForm } from './ContactForm'
import { SectionHead, sectionId } from './SectionHead'

export const Contact = ({ block, locale, settings, whatsapp }: { block: ContactBlock; locale: Locale; settings: SiteSetting; whatsapp: string | null }) => {
  const l = block.labels ?? {}
  const t = ui[locale]
  return (
    <section id={sectionId(block.anchorId)} className="section section--alt">
      <div className="container contact">
        <div>
          <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
          <ul className="contact__direct">
            {settings.email ? (
              <li>
                <a href={`mailto:${settings.email}`} dir="ltr">
                  {settings.email}
                </a>
              </li>
            ) : null}
            {whatsapp ? (
              <li>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  {t.whatsapp}
                </a>
              </li>
            ) : null}
            {settings.location ? <li className="muted">{settings.location}</li> : null}
          </ul>
        </div>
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
    </section>
  )
}
