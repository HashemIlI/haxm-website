import React from 'react'

import type { Locale } from '@/lib/i18n'
import { getList } from '@/lib/payload'
import type { FAQBlock } from '@/payload-types'

import { SectionHead, sectionId } from './SectionHead'

export const FAQ = async ({ block, locale }: { block: FAQBlock; locale: Locale }) => {
  const faqs = await getList('faqs', locale, block.limit ?? 0)
  if (!faqs.length) return null
  return (
    <section id={sectionId(block.anchorId)} className="section">
      <div className="container container--narrow">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} center />
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.id} className="faq__item">
              <summary>{f.question}</summary>
              <p className="muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
