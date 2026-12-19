import React from 'react'

import { Icon } from '@/components/site/Icon'
import type { ProblemBlock } from '@/payload-types'

import { SectionHead, sectionId } from './SectionHead'

export const Problem = ({ block }: { block: ProblemBlock }) => (
  <section id={sectionId(block.anchorId)} className="section">
    <div className="container">
      <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
      <div className="grid grid--4">
        {(block.items ?? []).map((item) => (
          <article key={item.id} className="card card--problem">
            <span className="card__icon card__icon--muted">
              <Icon name={item.icon} />
            </span>
            <h3>{item.title}</h3>
            {item.description ? <p className="muted">{item.description}</p> : null}
          </article>
        ))}
      </div>
    </div>
  </section>
)
