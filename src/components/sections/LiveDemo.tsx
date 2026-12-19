import React from 'react'

import { type Locale, ui } from '@/lib/i18n'
import type { LiveDemoBlock } from '@/payload-types'

import { DemoChat } from './DemoChat'
import { SectionHead, sectionId } from './SectionHead'

export const LiveDemo = ({ block, locale }: { block: LiveDemoBlock; locale: Locale }) => (
  <section id={sectionId(block.anchorId)} className="section">
    <div className="container demo">
      <div className="demo__intro">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
        {block.disclaimer ? <p className="demo__disclaimer">{block.disclaimer}</p> : null}
      </div>
      <DemoChat
        companyName={block.companyName ?? ''}
        greeting={block.greeting ?? ''}
        placeholder={block.inputPlaceholder ?? ''}
        fallback={block.fallbackAnswer ?? ''}
        knowledge={(block.knowledge ?? []).map((k) => ({
          question: k.question,
          keywords: k.keywords ?? '',
          answer: k.answer,
          source: k.source ?? '',
        }))}
        labels={{ send: ui[locale].send, typing: ui[locale].typing, source: ui[locale].source, input: ui[locale].chatInput, log: ui[locale].chatLog }}
      />
    </div>
  </section>
)
