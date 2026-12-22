import React from 'react'

import type { ContactBlock, SiteSetting } from '@/payload-types'

import { ContactForm } from './ContactForm'
import { ContactInfo } from './ContactInfo'
import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const Contact = ({
  block,
  locale,
  t,
  theme,
  settings,
  whatsapp,
}: { block: ContactBlock; settings: SiteSetting; whatsapp: string | null } & SectionContext) => {
  const l = block.labels ?? {}
  return (
    <Section anchor={block.anchorId} theme={theme} className="contact">
      <div className="container split">
        <div className="split__side">
          <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
          <ContactInfo settings={settings} t={t} labels={block.infoLabels} whatsapp={whatsapp} />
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
