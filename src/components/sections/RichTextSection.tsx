import React from 'react'

import { RichTextContent } from '@/components/site/RichTextContent'
import type { RichTextBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const RichTextSection = ({ block, locale, theme, index }: { block: RichTextBlock } & SectionContext) => (
  <Section anchor={block.anchorId} theme={theme} className="text-section">
    <div className="container container--narrow">
      {block.title || block.eyebrow ? <SectionHead eyebrow={block.eyebrow} title={block.title} index={index} /> : null}
      <RichTextContent data={block.body} locale={locale} />
    </div>
  </Section>
)
