import React from 'react'

import { Icon } from '@/components/site/Icon'
import { MediaImage } from '@/components/site/MediaImage'
import { getList } from '@/lib/payload'
import type { Service, ServicesBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import { Tabs } from './Tabs'
import type { SectionContext } from './types'

const Detail = ({ s, outcomeLabel, placeholder }: { s: Service; outcomeLabel: string; placeholder: string }) => (
  <div className="service">
    <div className="service__media">
      <MediaImage media={s.image} size="wide" placeholderLabel={placeholder} sizes="(max-width: 900px) 100vw, 55vw" />
    </div>
    <div className="service__body">
      <span className="icon-tile">
        <Icon name={s.icon} />
      </span>
      <h3>{s.title}</h3>
      <p>{s.summary}</p>
      {s.outcome ? (
        <p className="service__outcome">
          <span>{outcomeLabel}</span>
          {s.outcome}
        </p>
      ) : null}
      {s.proof ? <p className="service__proof">{s.proof}</p> : null}
    </div>
  </div>
)

export const Services = async ({ block, locale, t, theme, index }: { block: ServicesBlock } & SectionContext) => {
  const services = await getList('services', locale, block.limit ?? 0)
  if (!services.length) return null
  const outcomeLabel = block.outcomeLabel || t.outcome
  return (
    <Section anchor={block.anchorId} theme={theme} className="services">
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} align="split" />
        {block.layout === 'cards' ? (
          <div className="card-grid card-grid--2">
            {services.map((s) => (
              <article key={s.id} className={`card reveal ${s.size === 'wide' ? 'card--wide' : ''}`}>
                <Detail s={s} outcomeLabel={outcomeLabel} placeholder={t.placeholderBadge} />
              </article>
            ))}
          </div>
        ) : (
          <Tabs
            className="tabs--services"
            label={block.title?.replace(/[[\]]/g, '')}
            items={services.map((s) => ({
              key: String(s.id),
              label: s.title,
              panel: <Detail s={s} outcomeLabel={outcomeLabel} placeholder={t.placeholderBadge} />,
            }))}
          />
        )}
      </div>
    </Section>
  )
}
