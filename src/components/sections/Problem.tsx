import React from 'react'

import { Icon } from '@/components/site/Icon'
import type { ProblemBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const Problem = ({ block, theme, index }: { block: ProblemBlock } & SectionContext) => (
  <Section anchor={block.anchorId} theme={theme} className="problem">
    <div className="container split">
      <div className="split__side">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} />
      </div>
      <ol className="rows">
        {(block.items ?? []).map((item, i) => (
          <li key={item.id} className="row reveal">
            <span className="row__num">{String(i + 1).padStart(2, '0')}</span>
            <div className="row__body">
              <h3>{item.title}</h3>
              {item.description ? <p>{item.description}</p> : null}
            </div>
            <span className="row__icon">
              <Icon name={item.icon} size={20} />
            </span>
          </li>
        ))}
      </ol>
    </div>
  </Section>
)
