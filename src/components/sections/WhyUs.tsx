import { Quote } from 'lucide-react'
import React from 'react'

import { MediaImage } from '@/components/site/MediaImage'
import type { WhyUsBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const WhyUs = ({ block, t, theme, index }: { block: WhyUsBlock } & SectionContext) => {
  const hasImage = Boolean(block.image && typeof block.image === 'object')
  const points = block.points ?? []
  return (
    <Section anchor={block.anchorId} theme={theme} className="why">
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} align="split" />
        <div className={`bento ${hasImage ? 'bento--image' : ''}`}>
          {hasImage ? (
            <figure className="bento__cell bento__image reveal">
              <MediaImage media={block.image} placeholderLabel={t.placeholderBadge} sizes="(max-width: 900px) 100vw, 35vw" />
              {block.imageCaption ? <figcaption>{block.imageCaption}</figcaption> : null}
            </figure>
          ) : null}
          {points.map((p, i) => (
            <div key={p.id} className={`bento__cell bento__point reveal ${i === 0 ? 'bento__point--lead' : ''}`}>
              <span className="bento__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              {p.description ? <p>{p.description}</p> : null}
            </div>
          ))}
          {block.quote ? (
            <blockquote className="bento__cell bento__quote reveal">
              <Quote size={22} aria-hidden="true" />
              <p>{block.quote}</p>
            </blockquote>
          ) : null}
        </div>
      </div>
    </Section>
  )
}
