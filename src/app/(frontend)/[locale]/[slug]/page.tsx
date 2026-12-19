import { type JSXConvertersFunction, LinkJSXConverter, RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import React from 'react'

import { MediaImage } from '@/components/site/MediaImage'
import { isLocale, type Locale, ui } from '@/lib/i18n'
import { withDefaultLocale } from '@/lib/links'
import { asMedia } from '@/lib/media'
import { getPage, getSettings } from '@/lib/payload'
import { alternatesFor, openGraphFor } from '@/lib/seo'

type Params = { params: Promise<{ locale: string; slug: string }> }
type InternalLink = Parameters<NonNullable<Parameters<typeof LinkJSXConverter>[0]['internalDocToHref']>>[0]['linkNode']

/** Internal links in rich text point at a page: send them to that page in the same language. */
const converters =
  (locale: Locale): JSXConvertersFunction =>
  ({ defaultConverters }) => ({
    ...defaultConverters,
    ...LinkJSXConverter({
      internalDocToHref: ({ linkNode }: { linkNode: InternalLink }) => {
        const doc = linkNode.fields.doc
        const slug = doc?.relationTo === 'pages' && typeof doc.value === 'object' ? (doc.value as { slug?: string }).slug : null
        return slug ? `/${locale}/${slug}` : `/${locale}`
      },
    }),
  })

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const [page, settings] = await Promise.all([getPage(slug, locale), getSettings(locale)])
  if (!page) return {}
  const image = asMedia(page.heroImage)?.url
  return {
    title: page.seo?.metaTitle || page.title,
    // Left out when empty, so the site description from Site settings is used.
    ...(page.seo?.metaDescription ? { description: page.seo.metaDescription } : {}),
    alternates: alternatesFor(locale, `/${page.slug}`),
    ...(image ? { openGraph: openGraphFor(locale, settings, image) } : {}),
  }
}

export default async function ContentPage({ params }: Params) {
  const { locale, slug } = await params
  // /foo/bar -> /ar/foo/bar, which is the site's 404
  if (!isLocale(locale)) redirect(withDefaultLocale(locale, slug))
  const page = await getPage(slug, locale)
  if (!page) notFound()

  return (
    <article className="section page">
      <div className="container container--narrow">
        <h1>{page.title}</h1>
        {page.heroImage ? <MediaImage media={page.heroImage} size="wide" className="page__hero" placeholderLabel={ui[locale].placeholderBadge} /> : null}
        {page.content ? <RichText data={page.content} className="prose" converters={converters(locale)} /> : null}
      </div>
    </article>
  )
}
