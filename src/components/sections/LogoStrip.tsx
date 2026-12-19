import React from 'react'

import { MediaImage } from '@/components/site/MediaImage'
import type { LogoStripBlock } from '@/payload-types'

import { Section } from './Section'
import type { SectionContext } from './types'

const Items = ({ items, hidden }: { items: NonNullable<LogoStripBlock['items']>; hidden?: boolean }) => (
  <ul className="marquee__group" aria-hidden={hidden || undefined}>
    {items.map((item) => (
      <li key={item.id} className="marquee__item">
        {item.logo && typeof item.logo === 'object' ? (
          <MediaImage media={item.logo} className="marquee__logo" sizes="160px" />
        ) : (
          <span className="marquee__name" dir="auto">
            {item.name}
          </span>
        )}
      </li>
    ))}
  </ul>
)

export const LogoStrip = ({ block, theme }: { block: LogoStripBlock } & SectionContext) => {
  const items = block.items ?? []
  if (!items.length) return null
  return (
    <Section anchor={block.anchorId} theme={theme} className="logo-strip" label={block.title}>
      <div className="container logo-strip__inner">
        {block.title ? <p className="logo-strip__title">{block.title}</p> : null}
        <div className={`marquee ${block.scroll === false ? 'marquee--still' : ''}`}>
          <div className="marquee__track">
            <Items items={items} />
            {block.scroll === false ? null : <Items items={items} hidden />}
          </div>
        </div>
      </div>
    </Section>
  )
}
