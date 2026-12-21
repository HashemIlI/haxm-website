import { ArrowRight, Check, Languages, MapPin } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import React from 'react'

import { ContactForm } from '@/components/sections/ContactForm'
import { FlowLines } from '@/components/sections/FlowLines'
import { Eyebrow, Highlight, nextTheme, plain, Section, SectionHead, type Theme } from '@/components/sections/Section'
import { pad, ServiceCard } from '@/components/services/ServiceCard'
import { VideoPlayer, WatchVideoButton } from '@/components/services/VideoPlayer'
import { Breadcrumb } from '@/components/site/Breadcrumb'
import { Icon } from '@/components/site/Icon'
import { MediaImage } from '@/components/site/MediaImage'
import { WhatsAppIcon } from '@/components/site/WhatsAppButton'
import { isLocale } from '@/lib/i18n'
import { localizeHref, servicePath, servicesPath, whatsappHref, withDefaultLocale } from '@/lib/links'
import { asMedia } from '@/lib/media'
import { getList, getService, getSettings, getUi } from '@/lib/payload'
import { alternatesFor, openGraphFor, siteUrl } from '@/lib/seo'
import { videoFor } from '@/lib/video'
import type { Service } from '@/payload-types'

type Params = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const [service, settings] = await Promise.all([getService(slug, locale), getSettings(locale)])
  if (!service?.slug) return {}
  const image = asMedia(service.seo?.ogImage)?.url || asMedia(service.image)?.url
  return {
    title: service.seo?.metaTitle || service.title,
    description: service.seo?.metaDescription || service.summary,
    alternates: alternatesFor(locale, servicePath(service.slug) ?? servicesPath),
    ...(image ? { openGraph: openGraphFor(locale, settings, image) } : {}),
  }
}

/**
 * Below the light hero the sections alternate the tint and Cloud, as on the homepage. A band with a
 * background of its own (the dark video band) passes it in, and the next band follows on from it.
 */
const alternate = () => {
  let previous: Theme = 'light'
  return (own?: Theme): Theme => (previous = own ?? nextTheme(previous))
}

/** A band of pictures: the first runs the full width, the rest go in pairs, and one left over runs the full width too. */
function Pictures({ items, theme, badge }: { items: NonNullable<Service['gallery']>; theme: Theme; badge: string }) {
  return (
    <Section theme={theme} className="svc-gallery">
      <div className="container svc-gallery__grid">
        {items.map((g, i) => {
          const wide = i === 0 || (i === items.length - 1 && i % 2 === 1)
          return (
            <figure key={g.id ?? i} className={`svc-figure reveal${wide ? ' svc-figure--wide' : ''}`}>
              <MediaImage
                media={g.image}
                size="wide"
                placeholderLabel={badge}
                sizes={wide ? '(max-width: 1240px) 100vw, 1240px' : '(max-width: 760px) 100vw, 50vw'}
              />
              {g.caption ? <figcaption>{g.caption}</figcaption> : null}
            </figure>
          )
        })}
      </div>
    </Section>
  )
}

export default async function ServicePage({ params }: Params) {
  const { locale, slug } = await params
  // /foo/services/x -> /ar/foo/services/x, which is the site's 404
  if (!isLocale(locale)) redirect(withDefaultLocale(locale, 'services', slug))
  const [service, all, settings, t] = await Promise.all([getService(slug, locale), getList('services', locale), getSettings(locale), getUi(locale)])
  if (!service?.slug) notFound()

  const position = all.findIndex((s) => s.id === service.id)
  const num = position >= 0 ? position + 1 : 1
  const others = all.filter((s) => s.id !== service.id && s.slug)
  // The next services in the list, wrapping round to the start.
  const related = [...others.slice(Math.max(position, 0)), ...others.slice(0, Math.max(position, 0))].slice(0, 3)
  const whatsapp = whatsappHref(settings.whatsappNumber, settings.whatsappMessage)
  const home = `/${locale}`
  const index = localizeHref(servicesPath, locale)
  const highlights = service.highlights ?? []
  const deliverables = service.deliverables ?? []
  const steps = service.steps ?? []
  const examples = service.examples ?? []
  // The first picture comes after "What the service includes", the others after the examples.
  const [firstPicture, ...morePictures] = (service.gallery ?? []).filter((g) => g.image && typeof g.image === 'object')
  const faqs = service.faqs ?? []
  const next = alternate()
  // The video in the page's language, or else the one in the other language (the page then says so).
  const video = videoFor(service, locale)
  const cover = asMedia(service.video?.cover) ?? asMedia(service.image)

  const base = siteUrl()
  const absolute = (path: string) => (/^https?:\/\//i.test(path) ? path : `${base}${path}`)
  const url = `${base}${localizeHref(servicePath(service.slug), locale)}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.title,
        description: service.summary,
        url,
        inLanguage: locale,
        provider: { '@type': 'Organization', name: settings.siteName || 'HAXM.AI', url: `${base}${home}` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.home, item: `${base}${home}` },
          { '@type': 'ListItem', position: 2, name: plain(t.servicesTitle), item: `${base}${index}` },
          { '@type': 'ListItem', position: 3, name: service.title, item: url },
        ],
      },
      ...(faqs.length
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
            },
          ]
        : []),
      ...(video
        ? [
            {
              '@type': 'VideoObject',
              name: `${service.title} · ${plain(t.videoTitle)}`,
              description: service.video?.text || service.summary,
              ...(cover?.url ? { thumbnailUrl: absolute(cover.sizes?.wide?.url || cover.url) } : {}),
              uploadDate: video.file.createdAt,
              contentUrl: absolute(video.src),
              inLanguage: video.lang,
            },
          ]
        : []),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        // Escaped so text typed in the dashboard can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <Section theme="light" className="svc-hero">
        <div className="svc-hero__bg" aria-hidden="true">
          <FlowLines />
          <span className="svc-hero__glow" />
        </div>
        <div className="container">
          <Breadcrumb
            label={t.breadcrumb}
            items={[{ label: t.home, href: home }, { label: plain(t.servicesTitle), href: index }, { label: service.title }]}
          />
          <div className="svc-hero__inner">
            <div className="svc-hero__copy">
              <Eyebrow text={`${t.serviceLabel} ${pad(num)}`} />
              <h1 className="svc-hero__title">
                <Highlight text={service.headline || service.title} />
              </h1>
              <p className="lead">{service.intro || service.summary}</p>
              <div className="actions">
                <a href="#request" className="btn btn--primary">
                  <span>{t.requestService}</span>
                  <ArrowRight size={18} strokeWidth={1.75} className="btn__arrow flip-rtl" aria-hidden="true" />
                </a>
                {/* With a video, its button takes the place of the link to all services (still in the breadcrumb). */}
                {video ? (
                  <WatchVideoButton label={t.watchVideo} />
                ) : (
                  <Link href={index} className="btn btn--line">
                    <span>{t.allServices}</span>
                  </Link>
                )}
              </div>
              {service.proof ? (
                <p className="svc-hero__proof">
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  {service.proof}
                </p>
              ) : null}
            </div>
            <div className="svc-hero__visual">
              <div className="svc-hero__frame">
                <MediaImage media={service.image} size="wide" preload placeholderLabel={t.placeholderBadge} sizes="(max-width: 980px) 100vw, 50vw" />
              </div>
              <span className="svc-hero__icon" aria-hidden="true">
                <Icon name={service.icon} size={26} />
              </span>
              {highlights.length ? (
                <ul className="svc-hero__tags">
                  {highlights.map((h, i) => (
                    <li key={h.id ?? i} className={`svc-tag svc-tag--${i + 1}`}>
                      {h.text}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      </Section>

      {video ? (
        // A dark band, like a cinema, right under the top of the page.
        <Section theme={next('dark')} anchor="video" className="svc-video">
          <span className="svc-video__glow" aria-hidden="true" />
          <div className="container">
            <SectionHead eyebrow={service.title} title={t.videoTitle} intro={service.video?.text} align="center" />
            <VideoPlayer
              src={video.src}
              lang={video.lang}
              title={service.title}
              cover={<MediaImage media={cover} size="wide" decorative placeholderLabel={t.placeholderBadge} sizes="(max-width: 1100px) 100vw, 1040px" />}
              labels={{ play: t.playVideo, again: t.watchAgain, request: t.requestService }}
              requestHref="#request"
            />
            {video.lang !== locale ? (
              <p className="svc-video__note">
                <Languages size={16} strokeWidth={1.75} aria-hidden="true" />
                {t.videoInOther}
              </p>
            ) : null}
          </div>
        </Section>
      ) : null}

      {service.outcome ? (
        <Section theme={next()} className="svc-outcome">
          <div className="container">
            <p className="svc-outcome__label">{t.outcome}</p>
            <p className="svc-outcome__text">{service.outcome}</p>
          </div>
        </Section>
      ) : null}

      {deliverables.length ? (
        <Section theme={next()} className="svc-deliverables">
          <div className="container">
            <SectionHead eyebrow={service.title} title={t.deliverables} />
            <ol className="svc-points">
              {deliverables.map((d, i) => (
                <li key={d.id ?? i} className="svc-point reveal">
                  <span className="svc-point__num">{pad(i + 1)}</span>
                  <h3>{d.title}</h3>
                  {d.description ? <p>{d.description}</p> : null}
                </li>
              ))}
            </ol>
          </div>
        </Section>
      ) : null}

      {firstPicture ? <Pictures items={[firstPicture]} theme={next()} badge={t.placeholderBadge} /> : null}

      {steps.length ? (
        <Section theme={next()} className="svc-steps">
          <div className="container">
            <SectionHead eyebrow={service.title} title={t.howItWorks} />
            <ol className={`timeline timeline--${Math.min(steps.length, 6)}`}>
              {steps.map((step, i) => (
                <li key={step.id ?? i} className="timeline__step reveal">
                  <div className="timeline__node">
                    <span className="timeline__num">{pad(i + 1)}</span>
                  </div>
                  <h3>{step.title}</h3>
                  {step.description ? <p>{step.description}</p> : null}
                </li>
              ))}
            </ol>
          </div>
        </Section>
      ) : null}

      {examples.length ? (
        <Section theme={next()} className="svc-examples">
          <div className="container">
            <SectionHead eyebrow={service.title} title={t.examples} />
            <ul className="svc-examples__list">
              {examples.map((e, i) => (
                <li key={e.id ?? i} className="svc-example reveal">
                  <h3>{e.title}</h3>
                  {e.description ? <p>{e.description}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}

      {morePictures.length ? <Pictures items={morePictures} theme={next()} badge={t.placeholderBadge} /> : null}

      {faqs.length ? (
        <Section theme={next()} className="faq svc-faq">
          <div className="container split">
            <div className="split__side">
              <SectionHead eyebrow={service.title} title={t.serviceQuestions} />
            </div>
            <div className="faq__list">
              {faqs.map((f, i) => (
                <details key={f.id ?? i} className="faq__item" name="service-faq" open={i === 0}>
                  <summary>
                    <span>{f.question}</span>
                    <span className="faq__toggle" aria-hidden="true" />
                  </summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>
      ) : null}

      {related.length ? (
        <Section theme={next()} className="svc-related">
          <div className="container">
            <SectionHead title={t.relatedServices}>
              <Link href={index} className="text-link">
                {t.allServices}
                <ArrowRight size={16} strokeWidth={1.75} className="flip-rtl" aria-hidden="true" />
              </Link>
            </SectionHead>
            <div className="svc-grid svc-grid--3">
              {related.map((s) => (
                <ServiceCard key={s.id} s={s} locale={locale} t={t} num={all.findIndex((x) => x.id === s.id) + 1} />
              ))}
            </div>
          </div>
        </Section>
      ) : null}

      <Section theme={next()} anchor="request" className="svc-request">
        <div className="svc-request__bg" aria-hidden="true" />
        <div className="container split">
          <div className="split__side">
            <h2 className="section-title">
              <Highlight text={t.serviceCtaTitle} />
            </h2>
            <p className="lead">{t.serviceCtaText}</p>
            {settings.location ? (
              <ul className="contact__info">
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <span className="contact__label">{t.locationLabel}</span>
                  <span>{settings.location}</span>
                </li>
              </ul>
            ) : null}
            {whatsapp ? (
              <div className="actions">
                <a href={whatsapp} className="btn btn--line" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} />
                  <span>{t.whatsapp}</span>
                </a>
              </div>
            ) : null}
          </div>
          <div className="contact__form">
            <ContactForm
              locale={locale}
              service={service.title}
              labels={{
                name: t.formName,
                company: t.formCompany,
                email: t.formEmail,
                phone: t.formPhone,
                service: t.formService,
                message: t.formMessage,
                submit: t.send,
                sending: t.sending,
                success: t.formSuccess,
                error: t.formError,
              }}
            />
          </div>
        </div>
      </Section>
    </>
  )
}
