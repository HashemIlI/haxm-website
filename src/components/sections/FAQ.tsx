import React from 'react'

import { Button } from '@/components/site/Button'
import { getList } from '@/lib/payload'
import type { FAQBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const FAQ = async ({ block, locale, theme, index }: { block: FAQBlock } & SectionContext) => {
  const faqs = await getList('faqs', locale, block.limit ?? 0)
  if (!faqs.length) return null
  return (
    <Section anchor={block.anchorId} theme={theme} className="faq">
      <div className="container split">
        <div className="split__side">
          <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} />
          <Button link={block.primary} locale={locale} variant="line" />
        </div>
        <div className="faq__list">
          {faqs.map((f, i) => (
            <details key={f.id} className="faq__item" name="faq" open={i === 0}>
              <summary>
                <span>{f.question}</span>
                <span className="faq__toggle" aria-hidden="true" />
              </summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
