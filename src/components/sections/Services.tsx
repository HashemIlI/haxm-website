import React from 'react'

import { Icon } from '@/components/site/Icon'
import { MediaImage } from '@/components/site/MediaImage'
import { type Locale, ui } from '@/lib/i18n'
import { getList } from '@/lib/payload'
import type { ServicesBlock } from '@/payload-types'

import { SectionHead, sectionId } from './SectionHead'

export const Services = async ({ block, locale }: { block: ServicesBlock; locale: Locale }) => {
  const services = await getList('services', locale, block.limit ?? 0)
  if (!services.length) return null
  return (
    <section id={sectionId(block.anchorId)} className="section section--alt">
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
        <div className="bento">
          {services.map((s) => (
            <article key={s.id} className={`card card--service ${s.size === 'wide' ? 'bento__wide' : ''}`}>
              <div className="card--service__body">
                <span className="card__icon">
                  <Icon name={s.icon} />
                </span>
                <h3>{s.title}</h3>
                <p className="muted">{s.summary}</p>
                {s.outcome ? <p className="card__outcome">{s.outcome}</p> : null}
                {s.proof ? <p className="card__proof">{s.proof}</p> : null}
              </div>
              <MediaImage media={s.image} size="card" className="card__media" sizes="(max-width: 768px) 100vw, 33vw" placeholderLabel={ui[locale].placeholderBadge} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
