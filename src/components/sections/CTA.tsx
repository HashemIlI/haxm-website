import React from 'react'

import { Button } from '@/components/site/Button'
import { MediaImage } from '@/components/site/MediaImage'
import { WhatsAppIcon } from '@/components/site/WhatsAppButton'
import type { CTABlock } from '@/payload-types'

import { FlowLines } from './FlowLines'
import { Highlight, Section } from './Section'
import type { SectionContext } from './types'

export const CTA = ({ block, locale, t, theme, whatsapp }: { block: CTABlock; whatsapp: string | null } & SectionContext) => (
  <Section anchor={block.anchorId} theme={theme} className={`cta${block.image && typeof block.image === 'object' ? ' cta--image' : ''}`}>
    <div className="cta__bg" aria-hidden="true">
      {block.image ? <MediaImage media={block.image} size="wide" className="cta__img" sizes="100vw" placeholderLabel={t.placeholderBadge} /> : null}
      <FlowLines />
    </div>
    <div className="container cta__inner">
      {block.eyebrow ? <p className="eyebrow eyebrow--plain">{block.eyebrow}</p> : null}
      <h2 className="cta__title">
        <Highlight text={block.title} />
      </h2>
      {block.intro ? <p className="lead">{block.intro}</p> : null}
      <div className="actions">
        <Button link={block.primary} locale={locale} variant={theme === 'accent' ? 'dark' : 'primary'} />
        <Button link={block.secondary} locale={locale} variant="line" />
        {block.showWhatsApp && whatsapp ? (
          <a href={whatsapp} className="btn btn--line" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} />
            <span>{block.whatsAppLabel || t.whatsapp}</span>
          </a>
        ) : null}
      </div>
    </div>
  </Section>
)
