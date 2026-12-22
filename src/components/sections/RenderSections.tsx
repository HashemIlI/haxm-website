import React from 'react'

import { withoutLinksTo } from '@/lib/hiddenSections'
import type { Locale, UiStrings } from '@/lib/i18n'
import { sectionId } from '@/lib/links'
import { getHiddenAnchors } from '@/lib/payload'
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
import { nextTheme, type Theme } from './Section'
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

/**
 * "Automatic" keeps the site light (daytime): sections alternate Cloud and a
 * pale mint-grey band, so any order set in the dashboard still reads as
 * separate sections. The hero is light; a call to action is a Graphite band
 * that, with the Graphite footer, closes the page.
 * The header and a page's own title sit on Cloud, so the first automatic
 * section after them is the tint. A background chosen in the dashboard always wins.
 */
const resolveThemes = (blocks: Block[], after: Theme = 'light'): Theme[] => {
  let previous: Theme = after
  return blocks.map((b, i) => {
    let theme: Theme
    if (b.theme && b.theme !== 'auto') theme = b.theme
    else if (b.blockType === 'hero') theme = 'light'
    else if (b.blockType === 'cta') theme = 'dark'
    else if (i > 0 && FOLLOWERS.has(b.blockType)) theme = previous
    else theme = nextTheme(previous)
    previous = theme
    return theme
  })
}

/**
 * Renders sections in the order set in the dashboard, skipping hidden ones, and the buttons
 * and links that point at a hidden homepage section (they come back when it shows again).
 */
export const RenderSections = async ({ sections, locale, t, settings, whatsapp, after }: Props) => {
  const hiddenAnchors = await getHiddenAnchors(locale)
  const visible = sections.filter((b) => !b.hidden).map((b) => withoutLinksTo(b, hiddenAnchors))
  const themes = resolveThemes(visible, after)
  return (
    <>
      {visible.map((block, i) => {
        const key = block.id ?? `${block.blockType}-${i}`
        const ctx = { locale, t, theme: themes[i] ?? 'light' }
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
