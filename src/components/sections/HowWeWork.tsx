import React from 'react'

import { Icon } from '@/components/site/Icon'
import type { HowWeWorkBlock } from '@/payload-types'

import { SectionHead, sectionId } from './SectionHead'

export const HowWeWork = ({ block }: { block: HowWeWorkBlock }) => (
  <section id={sectionId(block.anchorId)} className="section section--alt">
    <div className="container">
      <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
      <ol className="steps">
        {(block.steps ?? []).map((step, i) => (
          <li key={step.id} className="step">
            <div className="step__top">
              <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="card__icon">
                <Icon name={step.icon} />
              </span>
            </div>
            <h3>{step.title}</h3>
            {step.description ? <p className="muted">{step.description}</p> : null}
          </li>
        ))}
      </ol>
    </div>
  </section>
)
