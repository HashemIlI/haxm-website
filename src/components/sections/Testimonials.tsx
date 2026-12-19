import React from 'react'

import { MediaImage } from '@/components/site/MediaImage'
import type { TestimonialsBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const Testimonials = ({ block, theme, index }: { block: TestimonialsBlock } & SectionContext) => {
  const items = block.items ?? []
  if (!items.length) return null
  return (
    <Section anchor={block.anchorId} theme={theme} className="quotes">
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} align="split" />
        <div className={`card-grid card-grid--${Math.min(items.length, 3)}`}>
          {items.map((q) => (
            <figure key={q.id} className="card quote reveal">
              <blockquote>
                <p>{q.quote}</p>
              </blockquote>
              <figcaption>
                {q.photo && typeof q.photo === 'object' ? <MediaImage media={q.photo} className="quote__photo" sizes="48px" /> : null}
                <span>
                  <strong>{q.name}</strong>
                  {[q.role, q.company].filter(Boolean).join(' · ')}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  )
}
