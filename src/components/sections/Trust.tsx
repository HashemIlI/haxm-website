import React from 'react'

import { Icon } from '@/components/site/Icon'
import type { TrustBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const Trust = ({ block, theme, index }: { block: TrustBlock } & SectionContext) => (
  <Section anchor={block.anchorId} theme={theme} className="trust">
    <div className="container">
      <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} align="split" />
      <div className="specs">
        {(block.points ?? []).map((p) => (
          <article key={p.id} className="spec reveal">
            <span className="spec__icon">
              <Icon name={p.icon} size={20} />
            </span>
            <h3>{p.title}</h3>
            {p.description ? <p>{p.description}</p> : null}
          </article>
        ))}
      </div>
    </div>
  </Section>
)
