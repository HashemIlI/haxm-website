import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import React from 'react'

import { RenderSections } from '@/components/sections/RenderSections'
import { MediaImage } from '@/components/site/MediaImage'
import { RichTextContent } from '@/components/site/RichTextContent'
import { isLocale } from '@/lib/i18n'
import { whatsappHref, withDefaultLocale } from '@/lib/links'
import { asMedia } from '@/lib/media'
import { getPage, getSettings, getUi } from '@/lib/payload'
import { alternatesFor, openGraphFor } from '@/lib/seo'

type Params = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const [page, settings] = await Promise.all([getPage(slug, locale), getSettings(locale)])
  if (!page) return {}
  const image = asMedia(page.seo?.ogImage)?.url || asMedia(page.heroImage)?.url
  return {
    title: page.seo?.metaTitle || page.title,
    // Left out when empty, so the site description from Site settings is used.
    ...(page.seo?.metaDescription ? { description: page.seo.metaDescription } : page.intro ? { description: page.intro } : {}),
    alternates: alternatesFor(locale, `/${page.slug}`),
    ...(image ? { openGraph: openGraphFor(locale, settings, image) } : {}),
  }
}

export default async function ContentPage({ params }: Params) {
  const { locale, slug } = await params
  // /foo/bar -> /ar/foo/bar, which is the site's 404
  if (!isLocale(locale)) redirect(withDefaultLocale(locale, slug))
  const [page, settings, t] = await Promise.all([getPage(slug, locale), getSettings(locale), getUi(locale)])
  if (!page) notFound()

  const hasIntro = !page.hideTitle || page.heroImage || page.content
  return (
    <>
      {hasIntro ? (
        <article className="section theme-dark page">
          <span className="frame" aria-hidden="true">
            <i />
            <i />
          </span>
          <div className="container container--narrow">
            {!page.hideTitle ? (
              <header className="page__head">
                <h1 className="section-title">{page.title}</h1>
                {page.intro ? <p className="lead">{page.intro}</p> : null}
              </header>
            ) : null}
            {page.heroImage ? <MediaImage media={page.heroImage} size="wide" className="page__hero" placeholderLabel={t.placeholderBadge} /> : null}
            <RichTextContent data={page.content} locale={locale} />
          </div>
        </article>
      ) : null}
      {page.sections?.length ? (
        <RenderSections
          sections={page.sections}
          locale={locale}
          t={t}
          settings={settings}
          whatsapp={whatsappHref(settings.whatsappNumber, settings.whatsappMessage)}
          startTheme={hasIntro ? 'light' : 'dark'}
        />
      ) : null}
    </>
  )
}
