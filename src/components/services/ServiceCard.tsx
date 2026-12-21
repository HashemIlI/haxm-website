import { ArrowRight, Play } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import { Icon } from '@/components/site/Icon'
import { MediaImage } from '@/components/site/MediaImage'
import type { Locale, UiStrings } from '@/lib/i18n'
import { localizeHref, servicePath } from '@/lib/links'
import { hasVideo } from '@/lib/video'
import type { Service } from '@/payload-types'

/** Two-digit running number, as on the rest of the site (Western digits in both languages). */
export const pad = (n: number) => String(n).padStart(2, '0')

/** The link to a service's own page, for the current language (none until the service has an address). */
export const serviceHref = (s: Pick<Service, 'slug'>, locale: Locale) => {
  const path = servicePath(s.slug)
  return path ? localizeHref(path, locale) : null
}

/** A small badge on the picture of a service that has a video on its page. */
export const VideoBadge = ({ s, label }: { s: Pick<Service, 'video'>; label: string }) =>
  hasVideo(s) ? (
    <span className="video-badge">
      <Play size={12} strokeWidth={2} aria-hidden="true" />
      {label}
    </span>
  ) : null

type Props = {
  s: Service
  locale: Locale
  t: UiStrings
  /** Its place in the list, from 1. */
  num: number
  wide?: boolean
  as?: 'h2' | 'h3'
}

/**
 * A service as a picture card. The title is the link; it stretches over the whole card,
 * so the card is one link for screen readers and one click target for everyone else.
 */
export const ServiceCard = ({ s, locale, t, num, wide = false, as: Title = 'h3' }: Props) => {
  const href = serviceHref(s, locale)
  return (
    <article className={`svc-card reveal${wide ? ' svc-card--wide' : ''}${href ? ' svc-card--link' : ''}`}>
      <div className="svc-card__media">
        <MediaImage
          media={s.image}
          size={wide ? 'wide' : 'card'}
          placeholderLabel={t.placeholderBadge}
          sizes={wide ? '(max-width: 760px) 100vw, (max-width: 1100px) 100vw, 66vw' : '(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw'}
        />
        <VideoBadge s={s} label={t.videoBadge} />
      </div>
      <div className="svc-card__body">
        <div className="svc-card__top">
          <span className="svc-card__icon">
            <Icon name={s.icon} size={18} />
          </span>
          <span className="svc-card__num">{pad(num)}</span>
        </div>
        <Title className="svc-card__title">
          {href ? (
            <Link href={href} className="svc-card__link">
              {s.title}
            </Link>
          ) : (
            s.title
          )}
        </Title>
        <p className="svc-card__summary">{s.summary}</p>
        {href ? (
          <span className="svc-card__more" aria-hidden="true">
            {t.learnMore}
            <ArrowRight size={16} strokeWidth={1.75} className="flip-rtl" />
          </span>
        ) : null}
      </div>
    </article>
  )
}
