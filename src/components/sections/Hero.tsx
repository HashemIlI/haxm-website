/* eslint-disable @next/next/no-img-element */
import React from 'react'

import { MediaImage } from '@/components/site/MediaImage'
import { SmartLink } from '@/components/site/SmartLink'
import { type Locale, ui } from '@/lib/i18n'
import type { HeroBlock } from '@/payload-types'

import { sectionId } from './SectionHead'

export const Hero = ({ block, locale }: { block: HeroBlock; locale: Locale }) => {
  const hasImage = block.image && typeof block.image === 'object'
  return (
    <section id={sectionId(block.anchorId)} className={`hero ${hasImage ? 'hero--split' : ''}`}>
      <div className="hero__grid" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          {block.showAnimatedLogo ? (
            <div className="hero__logo">
              <img
                src={locale === 'ar' ? '/brand/haxm-logo-animated-ar-on-dark.svg' : '/haxm-logo-animated-en-on-dark.svg'}
                alt=""
                className={locale === 'ar' ? 'hero__logo--ar' : 'hero__logo--en'}
              />
            </div>
          ) : null}
          {block.eyebrow ? <p className="eyebrow">{block.eyebrow}</p> : null}
          <h1>{block.headline}</h1>
          {block.subheadline ? <p className="hero__sub">{block.subheadline}</p> : null}
          <div className="hero__actions">
            {block.primary?.label ? (
              <SmartLink href={block.primary.href} locale={locale} className="btn btn--primary">
                {block.primary.label}
              </SmartLink>
            ) : null}
            {block.secondary?.label ? (
              <SmartLink href={block.secondary.href} locale={locale} className="btn btn--ghost">
                {block.secondary.label}
              </SmartLink>
            ) : null}
          </div>
          {block.highlights?.length ? (
            <ul className="hero__highlights">
              {block.highlights.map((h) => (
                <li key={h.id}>{h.text}</li>
              ))}
            </ul>
          ) : null}
        </div>
        {hasImage ? (
          <div className="hero__media">
            <MediaImage media={block.image} size="wide" priority placeholderLabel={ui[locale].placeholderBadge} />
          </div>
        ) : null}
      </div>
    </section>
  )
}
