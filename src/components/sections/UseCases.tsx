import { ArrowRight } from 'lucide-react'
import React from 'react'

import { MediaImage } from '@/components/site/MediaImage'
import { getList } from '@/lib/payload'
import type { UseCase, UseCasesBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import { Tabs } from './Tabs'
import type { SectionContext } from './types'

type Labels = { problem: string; solution: string; result: string; placeholder: string }

const Case = ({ u, l }: { u: UseCase; l: Labels }) => (
  <div className="case">
    <div className="case__media">
      <MediaImage media={u.image} size="wide" placeholderLabel={l.placeholder} sizes="(max-width: 900px) 100vw, 50vw" />
    </div>
    <div className="case__body">
      {u.tag ? <span className="tag">{u.tag}</span> : null}
      <h3>{u.title}</h3>
      <ol className="case__flow">
        <li>
          <span className="case__label">{l.problem}</span>
          <p>{u.problem}</p>
        </li>
        <li aria-hidden="true" className="case__arrow">
          <ArrowRight size={18} className="flip-rtl" />
        </li>
        <li>
          <span className="case__label">{l.solution}</span>
          <p>{u.solution}</p>
        </li>
        {u.result ? (
          <>
            <li aria-hidden="true" className="case__arrow">
              <ArrowRight size={18} className="flip-rtl" />
            </li>
            <li className="case__result">
              <span className="case__label">{l.result}</span>
              <p>{u.result}</p>
            </li>
          </>
        ) : null}
      </ol>
    </div>
  </div>
)

export const UseCases = async ({ block, locale, t, theme, index }: { block: UseCasesBlock } & SectionContext) => {
  const items = await getList('use-cases', locale, block.limit ?? 0)
  if (!items.length) return null
  const l: Labels = {
    problem: block.problemLabel || t.problem,
    solution: block.solutionLabel || t.solution,
    result: block.resultLabel || t.result,
    placeholder: t.placeholderBadge,
  }
  return (
    <Section anchor={block.anchorId} theme={theme} className="use-cases">
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} align="split" />
        {block.layout === 'cards' ? (
          <div className="card-grid card-grid--1">
            {items.map((u) => (
              <article key={u.id} className="card reveal">
                <Case u={u} l={l} />
              </article>
            ))}
          </div>
        ) : (
          <Tabs
            className="tabs--cases"
            label={block.title?.replace(/[[\]]/g, '')}
            items={items.map((u) => ({ key: String(u.id), label: u.title, meta: u.tag, panel: <Case u={u} l={l} /> }))}
          />
        )}
      </div>
    </Section>
  )
}
