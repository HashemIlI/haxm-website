import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { permanentRedirect } from 'next/navigation'
import React from 'react'

import { FlowLines } from '@/components/sections/FlowLines'
import { RenderSections } from '@/components/sections/RenderSections'
import { Highlight, plain, Section } from '@/components/sections/Section'
import { pad, serviceHref, VideoBadge } from '@/components/services/ServiceCard'
import { Breadcrumb } from '@/components/site/Breadcrumb'
import { Icon } from '@/components/site/Icon'
import { JsonLd } from '@/components/site/JsonLd'
import { MediaImage } from '@/components/site/MediaImage'
import { RichTextContent } from '@/components/site/RichTextContent'
import { isLocale } from '@/lib/i18n'
import { absoluteUrl } from '@/lib/jsonLd'
import { servicesPath, whatsappHref, withDefaultLocale } from '@/lib/links'
import { asMedia } from '@/lib/media'
import { getList, getPage, getSettings, getUi } from '@/lib/payload'
import { alternatesFor, openGraphFor } from '@/lib/seo'

type Params = { params: Promise<{ locale: string }> }

/**
 * The services page lists every published service, each linking to its own page. Its title, intro,
 * picture, extra text, sections and search texts come from the page with the address "services" in
 * Pages; without one, the page still works with the interface text "Services" as its title.
 */
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [page, settings, t] = await Promise.all([getPage('services', locale), getSettings(locale), getUi(locale)])
  const description = page?.seo?.metaDescription || page?.intro
  return {
    title: page?.seo?.metaTitle || plain(page?.title || t.servicesTitle),
    ...(description ? { description } : {}),
    alternates: alternatesFor(locale, servicesPath),
    openGraph: openGraphFor(locale, settings, servicesPath, asMedia(page?.seo?.ogImage) ?? asMedia(page?.heroImage)),
  }
}

export default async function ServicesPage({ params }: Params) {
  const { locale } = await params
  if (!isLocale(locale)) permanentRedirect(withDefaultLocale(locale, 'services'))
  const [page, services, settings, t] = await Promise.all([getPage('services', locale), getList('services', locale), getSettings(locale), getUi(locale)])
  const title = page?.title || t.servicesTitle
  const withPage = services.flatMap((s) => {
    const href = serviceHref(s, locale)
    return href ? [{ name: s.title, href }] : []
  })

  return (
    <>
      {withPage.length ? (
        <JsonLd
          things={[
            {
              '@type': 'ItemList',
              name: plain(title),
              itemListElement: withPage.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: absoluteUrl(s.href) })),
            },
          ]}
        />
      ) : null}
      <Section theme="light" className="svc-index-hero">
        <div className="svc-hero__bg" aria-hidden="true">
          <FlowLines />
          <span className="svc-hero__glow" />
        </div>
        <div className="container">
          <Breadcrumb label={t.breadcrumb} items={[{ label: t.home, href: `/${locale}` }, { label: plain(t.servicesTitle) }]} />
          <div className={`svc-index-hero__inner${page?.heroImage ? '' : ' svc-index-hero__inner--solo'}`}>
            <div className="svc-index-hero__copy">
              <h1 className="svc-hero__title">
                <Highlight text={title} />
              </h1>
              {page?.intro ? <p className="lead">{page.intro}</p> : null}
              {services.length ? (
                // A quick index: jump to any service from the top of the page.
                <ul className="svc-index-hero__chips">
                  {services.map((s) => {
                    const href = serviceHref(s, locale)
                    return href ? (
                      <li key={s.id}>
                        <Link href={href} className="svc-chip">
                          <Icon name={s.icon} size={16} />
                          <span>{s.title}</span>
                        </Link>
                      </li>
                    ) : null
                  })}
                </ul>
              ) : null}
            </div>
            {page?.heroImage ? (
              <div className="svc-index-hero__media">
                <MediaImage media={page.heroImage} size="wide" preload placeholderLabel={t.placeholderBadge} sizes="(max-width: 980px) 100vw, 45vw" />
              </div>
            ) : null}
          </div>
        </div>
      </Section>

      {services.length ? (
        <Section theme="tint" className="svc-catalog">
          <div className="container">
            <ol className="svc-rows">
              {services.map((s, i) => {
                const href = serviceHref(s, locale)
                return (
                  <li key={s.id} className={`svc-row reveal${href ? ' svc-row--link' : ''}`}>
                    <div className="svc-row__media">
                      <MediaImage media={s.image} size="wide" placeholderLabel={t.placeholderBadge} sizes="(max-width: 900px) 100vw, 50vw" />
                      <VideoBadge s={s} label={t.videoBadge} />
                    </div>
                    <div className="svc-row__body">
                      <div className="svc-row__top">
                        <span className="svc-row__num">{pad(i + 1)}</span>
                        <span className="svc-card__icon">
                          <Icon name={s.icon} size={18} />
                        </span>
                      </div>
                      <h2 className="svc-row__title">
                        {href ? (
                          <Link href={href} className="svc-row__link">
                            {s.title}
                          </Link>
                        ) : (
                          s.title
                        )}
                      </h2>
                      <p className="svc-row__summary">{s.summary}</p>
                      {s.outcome ? (
                        <p className="service__outcome">
                          <span>{t.outcome}</span>
                          {s.outcome}
                        </p>
                      ) : null}
                      {href ? (
                        <span className="svc-card__more" aria-hidden="true">
                          {t.learnMore}
                          <ArrowRight size={16} strokeWidth={1.75} className="flip-rtl" />
                        </span>
                      ) : null}
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </Section>
      ) : null}

      {page?.content ? (
        <Section theme="light" className="page svc-index-text">
          <div className="container container--narrow">
            <RichTextContent data={page.content} locale={locale} />
          </div>
        </Section>
      ) : null}

      {page?.sections?.length ? (
        <RenderSections
          sections={page.sections}
          locale={locale}
          t={t}
          settings={settings}
          whatsapp={whatsappHref(settings.whatsappNumber, settings.whatsappMessage)}
          after={page.content ? 'light' : 'tint'}
        />
      ) : null}
    </>
  )
}
