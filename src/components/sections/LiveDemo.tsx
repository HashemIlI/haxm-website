import React from 'react'

import type { LiveDemoBlock } from '@/payload-types'

import { DemoChat } from './DemoChat'
import { Section, SectionHead } from './Section'
import type { SectionContext } from './types'

export const LiveDemo = ({ block, t, theme, index }: { block: LiveDemoBlock } & SectionContext) => (
  <Section anchor={block.anchorId} theme={theme} className="demo">
    <div className="container">
      <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} index={index} align="split">
        {block.disclaimer ? <p className="demo__disclaimer">{block.disclaimer}</p> : null}
      </SectionHead>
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
        labels={{ send: t.send, typing: t.typing, source: t.source, input: t.chatInput, log: t.chatLog, sources: t.sources }}
      />
    </div>
  </Section>
)
