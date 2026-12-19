import React from 'react'

import { MediaImage } from '@/components/site/MediaImage'
import { type Locale, ui } from '@/lib/i18n'
import { getList } from '@/lib/payload'
import type { UseCasesBlock } from '@/payload-types'

import { SectionHead, sectionId } from './SectionHead'

export const UseCases = async ({ block, locale }: { block: UseCasesBlock; locale: Locale }) => {
  const items = await getList('use-cases', locale, block.limit ?? 0)
  if (!items.length) return null
  const t = ui[locale]
  return (
    <section id={sectionId(block.anchorId)} className="section section--alt">
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
        <div className="grid grid--3">
          {items.map((u) => (
            <article key={u.id} className="card card--usecase">
              <MediaImage media={u.image} size="card" className="card__media" sizes="(max-width: 768px) 100vw, 33vw" placeholderLabel={ui[locale].placeholderBadge} />
              <div className="card--usecase__body">
                {u.tag ? <span className="tag">{u.tag}</span> : null}
                <h3>{u.title}</h3>
                <dl>
                  <dt>{block.problemLabel || t.problem}</dt>
                  <dd>{u.problem}</dd>
                  <dt>{block.solutionLabel || t.solution}</dt>
                  <dd>{u.solution}</dd>
                  {u.result ? (
                    <>
                      <dt className="accent">{block.resultLabel || t.result}</dt>
                      <dd>{u.result}</dd>
                    </>
                  ) : null}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
