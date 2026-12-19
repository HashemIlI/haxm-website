import React from 'react'

import type { Locale } from '@/lib/i18n'
import type { Homepage, SiteSetting } from '@/payload-types'

import { Contact } from './Contact'
import { CTA } from './CTA'
import { FAQ } from './FAQ'
import { Hero } from './Hero'
import { HowWeWork } from './HowWeWork'
import { LiveDemo } from './LiveDemo'
import { Problem } from './Problem'
import { Sectors } from './Sectors'
import { Services } from './Services'
import { Trust } from './Trust'
import { UseCases } from './UseCases'
import { WhyUs } from './WhyUs'

type Props = {
  sections: NonNullable<Homepage['sections']>
  locale: Locale
  settings: SiteSetting
  whatsapp: string | null
}

/** Renders homepage sections in the order set in the dashboard, skipping hidden ones. */
export const RenderSections = ({ sections, locale, settings, whatsapp }: Props) => (
  <>
    {sections
      .filter((b) => !b.hidden)
      .map((block) => {
        const key = block.id ?? block.blockType
        switch (block.blockType) {
          case 'hero':
            return <Hero key={key} block={block} locale={locale} />
          case 'problem':
            return <Problem key={key} block={block} />
          case 'services':
            return <Services key={key} block={block} locale={locale} />
          case 'liveDemo':
            return <LiveDemo key={key} block={block} locale={locale} />
          case 'howWeWork':
            return <HowWeWork key={key} block={block} />
          case 'sectors':
            return <Sectors key={key} block={block} locale={locale} />
          case 'useCases':
            return <UseCases key={key} block={block} locale={locale} />
          case 'whyUs':
            return <WhyUs key={key} block={block} locale={locale} />
          case 'trust':
            return <Trust key={key} block={block} />
          case 'faq':
            return <FAQ key={key} block={block} locale={locale} />
          case 'cta':
            return <CTA key={key} block={block} locale={locale} whatsapp={whatsapp} />
          case 'contact':
            return <Contact key={key} block={block} locale={locale} settings={settings} whatsapp={whatsapp} />
          default:
            return null
        }
      })}
  </>
)
