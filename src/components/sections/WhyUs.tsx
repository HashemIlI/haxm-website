import React from 'react'

import { MediaImage } from '@/components/site/MediaImage'
import { type Locale, ui } from '@/lib/i18n'
import type { WhyUsBlock } from '@/payload-types'

import { SectionHead, sectionId } from './SectionHead'

export const WhyUs = ({ block, locale }: { block: WhyUsBlock; locale: Locale }) => {
  const hasImage = block.image && typeof block.image === 'object'
  return (
    <section id={sectionId(block.anchorId)} className="section">
      <div className={`container why ${hasImage ? 'why--split' : ''}`}>
        <div>
          <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
          <ol className="why__list">
            {(block.points ?? []).map((p, i) => (
              <li key={p.id}>
                <span className="why__num">{i + 1}</span>
                <div>
                  <h3>{p.title}</h3>
                  {p.description ? <p className="muted">{p.description}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
        {hasImage ? (
          <div className="why__media">
            <MediaImage media={block.image} placeholderLabel={ui[locale].placeholderBadge} />
          </div>
        ) : null}
      </div>
    </section>
  )
}
