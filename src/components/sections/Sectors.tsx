import React from 'react'

import { Icon } from '@/components/site/Icon'
import { MediaImage } from '@/components/site/MediaImage'
import { getList } from '@/lib/payload'
import type { SectorsBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const Sectors = async ({ block, locale, t, theme, index }: { block: SectorsBlock } & SectionContext) => {
  const sectors = await getList('sectors', locale, block.limit ?? 0)
  if (!sectors.length) return null
  return (
    <Section anchor={block.anchorId} theme={theme} className="sectors">
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} align="split" />
        {block.layout === 'list' ? (
          <ol className="rows rows--grid">
            {sectors.map((s, i) => (
              <li key={s.id} className="row reveal">
                <span className="row__num">{String(i + 1).padStart(2, '0')}</span>
                <div className="row__body">
                  <h3>{s.name}</h3>
                  {s.description ? <p>{s.description}</p> : null}
                </div>
                <span className="row__icon">
                  <Icon name={s.icon} size={20} />
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <div className="tiles">
            {sectors.map((s, i) => (
              <article key={s.id} className="tile reveal">
                <MediaImage media={s.image} size="card" className="tile__media" sizes="(max-width: 768px) 100vw, 40vw" placeholderLabel={t.placeholderBadge} />
                <div className="tile__shade" aria-hidden="true" />
                <div className="tile__body">
                  <div className="tile__top">
                    <span className="tile__icon">
                      <Icon name={s.icon} size={18} />
                    </span>
                    <span className="tile__num">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{s.name}</h3>
                  {s.description ? <p>{s.description}</p> : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </Section>
  )
}
