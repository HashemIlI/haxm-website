import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import { ServiceCard, serviceHref, VideoBadge } from '@/components/services/ServiceCard'
import { Icon } from '@/components/site/Icon'
import { MediaImage } from '@/components/site/MediaImage'
import type { Locale, UiStrings } from '@/lib/i18n'
import { localizeHref, servicesPath } from '@/lib/links'
import { getList } from '@/lib/payload'
import type { Service, ServicesBlock } from '@/payload-types'

import { Section, SectionHead } from './Section'
import { Tabs } from './Tabs'
import type { SectionContext } from './types'

const Detail = ({ s, outcomeLabel, locale, t }: { s: Service; outcomeLabel: string; locale: Locale; t: UiStrings }) => {
  const href = serviceHref(s, locale)
  return (
    <div className="service">
      <div className="service__media">
        <MediaImage media={s.image} size="wide" placeholderLabel={t.placeholderBadge} sizes="(max-width: 900px) 100vw, 55vw" />
        <VideoBadge s={s} label={t.videoBadge} />
      </div>
      <div className="service__body">
        <span className="icon-tile">
          <Icon name={s.icon} />
        </span>
        <h3>{s.title}</h3>
        <p>{s.summary}</p>
        {s.outcome ? (
          <p className="service__outcome">
            <span>{outcomeLabel}</span>
            {s.outcome}
          </p>
        ) : null}
        {s.proof ? <p className="service__proof">{s.proof}</p> : null}
        {href ? (
          <Link href={href} className="text-link service__more">
            {t.learnMore}
            <span className="sr-only">: {s.title}</span>
            <ArrowRight size={16} strokeWidth={1.75} className="flip-rtl" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </div>
  )
}

export const Services = async ({ block, locale, t, theme }: { block: ServicesBlock } & SectionContext) => {
  const services = await getList('services', locale, block.limit ?? 0)
  if (!services.length) return null
  const outcomeLabel = block.outcomeLabel || t.outcome
  const layout = block.layout ?? 'grid'
  return (
    <Section anchor={block.anchorId} theme={theme} className="services">
      <div className="container">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} align="split" />
        {layout === 'cards' ? (
          <div className="card-grid card-grid--2">
            {services.map((s) => (
              <article key={s.id} className={`card reveal ${s.size === 'wide' ? 'card--wide' : ''}`}>
                <Detail s={s} outcomeLabel={outcomeLabel} locale={locale} t={t} />
              </article>
            ))}
          </div>
        ) : layout === 'tabs' ? (
          <Tabs
            className="tabs--services"
            label={block.title?.replace(/[[\]]/g, '')}
            items={services.map((s) => ({
              key: String(s.id),
              label: s.title,
              panel: <Detail s={s} outcomeLabel={outcomeLabel} locale={locale} t={t} />,
            }))}
          />
        ) : (
          <div className="svc-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.id} s={s} locale={locale} t={t} num={i + 1} wide={s.size === 'wide'} />
            ))}
          </div>
        )}
        <div className="services__all">
          <Link href={localizeHref(servicesPath, locale)} className="btn btn--line">
            <span>{t.allServices}</span>
            <ArrowRight size={18} strokeWidth={1.75} className="btn__arrow flip-rtl" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Section>
  )
}
