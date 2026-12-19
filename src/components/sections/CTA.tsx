import React from 'react'

import { SmartLink } from '@/components/site/SmartLink'
import { WhatsAppIcon } from '@/components/site/WhatsAppButton'
import { type Locale, ui } from '@/lib/i18n'
import type { CTABlock } from '@/payload-types'

import { sectionId } from './SectionHead'

export const CTA = ({ block, locale, whatsapp }: { block: CTABlock; locale: Locale; whatsapp: string | null }) => (
  <section id={sectionId(block.anchorId)} className="section">
    <div className="container">
      <div className="cta">
        {block.eyebrow ? <p className="eyebrow">{block.eyebrow}</p> : null}
        <h2>{block.title}</h2>
        {block.intro ? <p className="lead">{block.intro}</p> : null}
        <div className="hero__actions cta__actions">
          {block.primary?.label ? (
            <SmartLink href={block.primary.href} locale={locale} className="btn btn--primary">
              {block.primary.label}
            </SmartLink>
          ) : null}
          {block.showWhatsApp && whatsapp ? (
            <a href={whatsapp} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} />
              {block.whatsAppLabel || ui[locale].whatsapp}
            </a>
          ) : null}
        </div>
      </div>
    </div>
  </section>
)
