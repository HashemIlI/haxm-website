import React from 'react'

import { Icon } from '@/components/site/Icon'
import type { TrustBlock } from '@/payload-types'

import { SectionHead, sectionId } from './SectionHead'

export const Trust = ({ block }: { block: TrustBlock }) => (
  <section id={sectionId(block.anchorId)} className="section section--alt">
    <div className="container">
      <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
      <div className="grid grid--4">
        {(block.points ?? []).map((p) => (
          <article key={p.id} className="card card--trust">
            <span className="card__icon">
              <Icon name={p.icon} />
            </span>
            <h3>{p.title}</h3>
            {p.description ? <p className="muted">{p.description}</p> : null}
          </article>
        ))}
      </div>
    </div>
  </section>
)
