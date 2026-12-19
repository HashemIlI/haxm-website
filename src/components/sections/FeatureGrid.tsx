import { ArrowRight } from 'lucide-react'
import React from 'react'

import { Icon } from '@/components/site/Icon'
import { MediaImage } from '@/components/site/MediaImage'
import { SmartLink } from '@/components/site/SmartLink'
import type { FeatureGridBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const FeatureGrid = ({ block, locale, t, theme, index }: { block: FeatureGridBlock } & SectionContext) => (
  <Section anchor={block.anchorId} theme={theme} className="features">
    <div className="container">
      <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} align="split" />
      <div className={`card-grid card-grid--${block.columns ?? '3'} ${block.style === 'lines' ? 'card-grid--lines' : ''}`}>
        {(block.items ?? []).map((item) => {
          const hasImage = Boolean(item.image && typeof item.image === 'object')
          return (
            <article key={item.id} className="card feature reveal">
              {hasImage ? (
                <MediaImage media={item.image} size="card" className="feature__media" placeholderLabel={t.placeholderBadge} sizes="(max-width: 768px) 100vw, 33vw" />
              ) : (
                <span className="icon-tile">
                  <Icon name={item.icon} />
                </span>
              )}
              <h3>{item.title}</h3>
              {item.description ? <p>{item.description}</p> : null}
              {item.link?.href ? (
                <SmartLink href={item.link.href} locale={locale} className="text-link">
                  {item.link.label || t.learnMore}
                  <ArrowRight size={16} className="flip-rtl" aria-hidden="true" />
                </SmartLink>
              ) : null}
            </article>
          )
        })}
      </div>
    </div>
  </Section>
)
