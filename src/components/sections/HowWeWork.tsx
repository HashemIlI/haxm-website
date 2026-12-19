import React from 'react'

import { Icon } from '@/components/site/Icon'
import type { HowWeWorkBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const HowWeWork = ({ block, theme, index }: { block: HowWeWorkBlock } & SectionContext) => {
  const steps = block.steps ?? []
  return (
    <Section anchor={block.anchorId} theme={theme} className="process">
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} align="split" />
        <ol className={`timeline timeline--${Math.min(steps.length, 6)}`}>
          {steps.map((step, i) => (
            <li key={step.id} className="timeline__step reveal">
              <div className="timeline__node">
                <span className="timeline__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="timeline__icon">
                  <Icon name={step.icon} size={20} />
                </span>
              </div>
              {step.duration ? <p className="timeline__duration">{step.duration}</p> : null}
              <h3>{step.title}</h3>
              {step.description ? <p>{step.description}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
