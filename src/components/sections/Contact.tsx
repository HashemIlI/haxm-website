import React from 'react'

import { type Locale, ui } from '@/lib/i18n'
import type { ContactBlock, SiteSetting } from '@/payload-types'

import { ContactForm } from './ContactForm'
import { SectionHead, sectionId } from './SectionHead'

export const Contact = ({ block, locale, settings, whatsapp }: { block: ContactBlock; locale: Locale; settings: SiteSetting; whatsapp: string | null }) => {
  const l = block.labels ?? {}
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
                  {ui[locale].whatsapp}
                </a>
              </li>
            ) : null}
            {settings.location ? <li className="muted">{settings.location}</li> : null}
          </ul>
        </div>
        <ContactForm
          locale={locale}
          labels={{
            name: l.name || 'Name',
            company: l.company || 'Company',
            email: l.email || 'Email',
            phone: l.phone || 'Phone',
            service: l.service || 'Service',
            message: l.message || 'Message',
            submit: l.submit || ui[locale].send,
            sending: ui[locale].sending,
            success: l.success || '✓',
            error: l.error || 'Error',
          }}
        />
      </div>
    </section>
  )
}
