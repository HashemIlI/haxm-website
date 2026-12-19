import React from 'react'

import { Icon } from '@/components/site/Icon'
import { MediaImage } from '@/components/site/MediaImage'
import { type Locale, ui } from '@/lib/i18n'
import { getList } from '@/lib/payload'
import type { SectorsBlock } from '@/payload-types'

import { SectionHead, sectionId } from './SectionHead'

export const Sectors = async ({ block, locale }: { block: SectorsBlock; locale: Locale }) => {
  const sectors = await getList('sectors', locale, block.limit ?? 0)
  if (!sectors.length) return null
  return (
    <section id={sectionId(block.anchorId)} className="section">
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
        <div className="grid grid--3">
          {sectors.map((s, i) => (
            <article key={s.id} className="card card--sector">
              <MediaImage media={s.image} size="card" className="card__media" sizes="(max-width: 768px) 100vw, 33vw" placeholderLabel={ui[locale].placeholderBadge} />
              <div className="card--sector__body">
                <div className="card--sector__top">
                  <span className="card__icon">
                    <Icon name={s.icon} />
                  </span>
                  <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{s.name}</h3>
                {s.description ? <p className="muted">{s.description}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
