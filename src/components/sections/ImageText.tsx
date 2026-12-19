import { Check } from 'lucide-react'
import React from 'react'

import { Button } from '@/components/site/Button'
import { MediaImage } from '@/components/site/MediaImage'
import { RichTextContent } from '@/components/site/RichTextContent'
import type { ImageTextBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const ImageText = ({ block, locale, t, theme, index }: { block: ImageTextBlock } & SectionContext) => {
  const hasImage = Boolean(block.image && typeof block.image === 'object')
  return (
    <Section anchor={block.anchorId} theme={theme} className="image-text">
      <div className={`container image-text__inner ${hasImage ? '' : 'image-text__inner--solo'} ${block.imageSide === 'start' ? 'image-text__inner--start' : ''}`}>
        <div className="image-text__copy">
          <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} />
          <RichTextContent data={block.body} locale={locale} />
          {block.bullets?.length ? (
            <ul className="checks">
              {block.bullets.map((b) => (
                <li key={b.id}>
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  {b.text}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="actions">
            <Button link={block.primary} locale={locale} />
          </div>
        </div>
        {hasImage ? (
          <div className="image-text__media reveal">
            <MediaImage media={block.image} size="wide" placeholderLabel={t.placeholderBadge} sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        ) : null}
      </div>
    </Section>
  )
}
