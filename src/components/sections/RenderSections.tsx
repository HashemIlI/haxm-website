import React from 'react'

import type { Locale, UiStrings } from '@/lib/i18n'
import type { Homepage, Page, SiteSetting } from '@/payload-types'

import { Contact } from './Contact'
import { CTA } from './CTA'
import { FAQ } from './FAQ'
import { FeatureGrid } from './FeatureGrid'
import { Hero } from './Hero'
import { HowWeWork } from './HowWeWork'
import { ImageText } from './ImageText'
import { LiveDemo } from './LiveDemo'
import { LogoStrip } from './LogoStrip'
import { Problem } from './Problem'
import { RichTextSection } from './RichTextSection'
import { Sectors } from './Sectors'
import { sectionId, type Theme } from './Section'
import { Services } from './Services'
import { Stats } from './Stats'
import { Testimonials } from './Testimonials'
import { Trust } from './Trust'
import { UseCases } from './UseCases'
import { WhyUs } from './WhyUs'

type Block = NonNullable<Homepage['sections']>[number] | NonNullable<Page['sections']>[number]

type Props = {
  sections: Block[]
  locale: Locale
  t: UiStrings
  settings: SiteSetting
  whatsapp: string | null
  /** The background of whatever sits above the first section, so "Automatic" starts on the other one. */
  after?: Theme
}

/** Sections that sit on the same background as the one before them. */
const FOLLOWERS = new Set<Block['blockType']>(['logoStrip', 'stats'])
/** Sections that get no running number in their label. */
const UNNUMBERED = new Set<Block['blockType']>(['hero', 'logoStrip', 'stats', 'cta', 'richText'])

/**
 * "Automatic" keeps the site dark, as the brand kit asks: sections alternate
 * Graphite and a slightly lighter Graphite band, so any order set in the
 * dashboard still reads as separate sections. The header and a page's own
 * title sit on Graphite, so the first automatic section is the lighter band.
 * A background chosen in the dashboard always wins.
 */
const resolveThemes = (blocks: Block[], after: Theme = 'dark'): Theme[] => {
  let previous: Theme = after
  return blocks.map((b, i) => {
    let theme: Theme
    if (b.theme && b.theme !== 'auto') theme = b.theme
    else if (b.blockType === 'hero') theme = 'dark'
    else if (i > 0 && FOLLOWERS.has(b.blockType)) theme = previous
    else theme = previous === 'dark' ? 'raised' : 'dark'
    previous = theme
    return theme
  })
}

/** Renders sections in the order set in the dashboard, skipping hidden ones. */
export const RenderSections = ({ sections, locale, t, settings, whatsapp, after }: Props) => {
  const visible = sections.filter((b) => !b.hidden)
  const themes = resolveThemes(visible, after)
  let counter = 0
  return (
    <>
      {visible.map((block, i) => {
        const key = block.id ?? `${block.blockType}-${i}`
        const ctx = { locale, t, theme: themes[i] ?? 'dark', index: UNNUMBERED.has(block.blockType) ? undefined : ++counter }
        switch (block.blockType) {
          case 'hero':
            return <Hero key={key} block={block} {...ctx} nextAnchor={sectionId(visible[i + 1]?.anchorId)} />
          case 'logoStrip':
            return <LogoStrip key={key} block={block} {...ctx} />
          case 'problem':
            return <Problem key={key} block={block} {...ctx} />
          case 'stats':
            return <Stats key={key} block={block} {...ctx} />
          case 'services':
            return <Services key={key} block={block} {...ctx} />
          case 'liveDemo':
            return <LiveDemo key={key} block={block} {...ctx} />
          case 'howWeWork':
            return <HowWeWork key={key} block={block} {...ctx} />
          case 'sectors':
            return <Sectors key={key} block={block} {...ctx} />
          case 'useCases':
            return <UseCases key={key} block={block} {...ctx} />
          case 'whyUs':
            return <WhyUs key={key} block={block} {...ctx} />
          case 'trust':
            return <Trust key={key} block={block} {...ctx} />
          case 'featureGrid':
            return <FeatureGrid key={key} block={block} {...ctx} />
          case 'imageText':
            return <ImageText key={key} block={block} {...ctx} />
          case 'testimonials':
            return <Testimonials key={key} block={block} {...ctx} />
          case 'richText':
            return <RichTextSection key={key} block={block} {...ctx} />
          case 'faq':
            return <FAQ key={key} block={block} {...ctx} />
          case 'cta':
            return <CTA key={key} block={block} {...ctx} whatsapp={whatsapp} />
          case 'contact':
            return <Contact key={key} block={block} {...ctx} settings={settings} whatsapp={whatsapp} />
          default:
            return null
        }
      })}
    </>
  )
}
