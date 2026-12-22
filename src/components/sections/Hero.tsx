/* eslint-disable @next/next/no-img-element */
import { ArrowDown, Check } from 'lucide-react'
import React from 'react'

import { Button } from '@/components/site/Button'
import { MediaImage } from '@/components/site/MediaImage'
import { SmartLink } from '@/components/site/SmartLink'
import type { HeroBlock } from '@/payload-types'

import { FlowLines } from './FlowLines'
import { Highlight, isDarkTheme, Section } from './Section'
import type { SectionContext } from './types'

type ConsoleTexts = NonNullable<HeroBlock['console']>

const FloatCards = ({ cards }: { cards: ConsoleTexts['sideCards'] }) => (
  <>
    {(cards ?? []).map((card, i) => (
      <div key={card.id} className={`float-card float-card--${i + 1}`}>
        <span>{card.label}</span>
        <strong>{card.value}</strong>
      </div>
    ))}
  </>
)

/** The small cards float around the window, or (with a photo) around the photo: then they are drawn by the hero. */
const Console = ({ c, withCards = true }: { c: ConsoleTexts; withCards?: boolean }) => (
  // An illustration of the product. The working demo further down the page is the real, accessible version.
  <div className="console" aria-hidden="true">
    <div className="console__window">
      <div className="console__bar">
        <span className="console__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="console__title">
          <img src="/haxm-mark-on-light.svg" alt="" width={16} height={16} />
          {c.title}
        </span>
        {c.status ? <span className="console__status">{c.status}</span> : null}
      </div>
      <div className="console__body">
        {c.question ? <p className="console__msg console__msg--user">{c.question}</p> : null}
        {c.answer ? (
          // The typing dots sit where the answer is about to appear, then give way to it.
          <div className="console__reply">
            <span className="console__typing">
              <i />
              <i />
              <i />
            </span>
            <div className="console__msg console__msg--bot">
              <p>{c.answer}</p>
              {c.source ? <span className="console__cite">{c.source}</span> : null}
            </div>
          </div>
        ) : null}
      </div>
      {c.tags?.length ? (
        <div className="console__tags">
          {c.tags.map((tag) => (
            <span key={tag.id}>{tag.text}</span>
          ))}
        </div>
      ) : null}
    </div>
    {withCards ? <FloatCards cards={c.sideCards} /> : null}
  </div>
)

/**
 * An abstract picture whose edges melt into the page, slow rings around it and tags floating
 * at its edge. Tags with a link open their page (e.g. a service). Without a picture, a soft
 * Mint core stands in. On phones the tags line up under the picture.
 */
const Orbit = ({ block, locale, t }: { block: HeroBlock } & Pick<SectionContext, 'locale' | 't'>) => {
  const hasArt = Boolean(block.art && typeof block.art === 'object')
  const tags = block.orbitTags ?? []
  return (
    <div className="orbit">
      <div className="orbit__stage">
        <span className="orbit__ring orbit__ring--1" aria-hidden="true" />
        <span className="orbit__ring orbit__ring--2" aria-hidden="true" />
        <span className="orbit__ring orbit__ring--3" aria-hidden="true" />
        <div className="orbit__core">
          {hasArt ? (
            <MediaImage media={block.art} className="orbit__art" preload placeholderLabel={t.placeholderBadge} sizes="(max-width: 980px) 90vw, 560px" />
          ) : (
            <span className="orbit__orb" aria-hidden="true" />
          )}
        </div>
      </div>
      {tags.length ? (
        <ul className="orbit__tags">
          {tags.map((tag, i) => (
            <li key={tag.id ?? i} className={`orbit__tag orbit__tag--${i + 1}`}>
              {tag.href ? (
                <SmartLink href={tag.href} locale={locale}>
                  {tag.label}
                </SmartLink>
              ) : (
                <span>{tag.label}</span>
              )}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

/** The kit's animated logo in the colourway for the hero's background (dark letters on light and mint). */
const animatedLogo = (locale: SectionContext['locale'], theme: SectionContext['theme']) => {
  const onDark = isDarkTheme(theme)
  if (locale === 'ar') return onDark ? '/brand/haxm-logo-animated-ar-on-dark.svg' : '/brand/haxm-logo-animated-ar-on-light.svg'
  return onDark ? '/haxm-logo-animated-en-on-dark.svg' : '/brand/haxm-logo-animated-en-on-light.svg'
}

export const Hero = ({ block, locale, t, theme, nextAnchor }: { block: HeroBlock; nextAnchor?: string } & SectionContext) => {
  const hasImage = Boolean(block.image && typeof block.image === 'object')
  const visual = block.visual === 'image' && !hasImage ? 'none' : (block.visual ?? 'console')
  // With the assistant window, a photo (e.g. people at work) sits behind it.
  const photoBehind = visual === 'console' && hasImage
  return (
    <Section anchor={block.anchorId} theme={theme} className={`hero hero--${visual}${photoBehind ? ' hero--photo' : ''}`}>
      <div className="hero__bg" aria-hidden="true">
        <FlowLines />
        <span className="hero__glow" />
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          {/* The small label is part of the main heading: it says what the company does, which the headline may not. */}
          <h1 className="hero__title">
            {block.eyebrow ? (
              <>
                <span className="hero__eyebrow">
                  <span className="pulse-dot" aria-hidden="true" />
                  {block.eyebrow}
                </span>{' '}
              </>
            ) : null}
            <Highlight text={block.headline} />
          </h1>
          {block.subheadline ? <p className="hero__sub">{block.subheadline}</p> : null}
          <div className="actions">
            <Button link={block.primary} locale={locale} />
            <Button link={block.secondary} locale={locale} variant="line" />
          </div>
          {block.highlights?.length ? (
            <ul className="hero__facts">
              {block.highlights.map((h) => (
                <li key={h.id}>
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  {h.text}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {photoBehind ? (
          <div className="hero__stage">
            <div className="hero__photo">
              <MediaImage media={block.image} size="wide" preload placeholderLabel={t.placeholderBadge} sizes="(max-width: 980px) 100vw, 40vw" />
            </div>
            {block.console ? (
              <>
                <Console c={block.console} withCards={false} />
                <div className="hero__cards" aria-hidden="true">
                  <FloatCards cards={block.console.sideCards} />
                </div>
              </>
            ) : null}
          </div>
        ) : visual === 'console' && block.console ? (
          <Console c={block.console} />
        ) : null}
        {visual === 'orbit' ? <Orbit block={block} locale={locale} t={t} /> : null}
        {visual === 'image' ? (
          <div className="hero__media">
            <MediaImage media={block.image} size="wide" preload placeholderLabel={t.placeholderBadge} sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        ) : null}
        {visual === 'logo' ? (
          <div className="hero__logo">
            <img src={animatedLogo(locale, theme)} alt="" className={locale === 'ar' ? 'hero__logo--ar' : 'hero__logo--en'} />
          </div>
        ) : null}
      </div>
      {block.showScrollCue !== false && nextAnchor ? (
        <a href={`#${nextAnchor}`} className="scroll-cue">
          <span>{t.scrollCue}</span>
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      ) : null}
    </Section>
  )
}
