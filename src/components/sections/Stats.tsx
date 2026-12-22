import React from 'react'

import type { StatsBlock } from '@/payload-types'

import { CountUp } from './CountUp'
import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const Stats = ({ block, theme }: { block: StatsBlock } & SectionContext) => {
  const items = block.items ?? []
  if (!items.length) return null
  return (
    <Section anchor={block.anchorId} theme={theme} className="stats">
      <div className="container">
        {block.title || block.eyebrow ? <SectionHead eyebrow={block.eyebrow} title={block.title} /> : null}
        {/* The number comes first, so it is read the way it is seen: "30 min · Free consultation…" */}
        <ul className={`stats__grid stats__grid--${Math.min(items.length, 4)}`}>
          {items.map((item) => (
            <li key={item.id} className="stats__item reveal">
              <p className="stats__value">
                {item.prefix ? <span className="stats__affix">{item.prefix}</span> : null}
                <CountUp value={item.value} />
                {item.suffix ? <span className="stats__affix">{item.suffix}</span> : null}
              </p>
              <p className="stats__label">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
