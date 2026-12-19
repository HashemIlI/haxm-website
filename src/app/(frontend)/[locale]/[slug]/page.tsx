import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { MediaImage } from '@/components/site/MediaImage'
import { isLocale, ui } from '@/lib/i18n'
import { getPage } from '@/lib/payload'

type Params = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const page = await getPage(slug, locale)
  if (!page) return {}
  return { title: page.seo?.metaTitle || page.title, description: page.seo?.metaDescription || undefined }
}

export default async function ContentPage({ params }: Params) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const page = await getPage(slug, locale)
  if (!page) notFound()

  return (
    <article className="section page">
      <div className="container container--narrow">
        <h1>{page.title}</h1>
        {page.heroImage ? <MediaImage media={page.heroImage} size="wide" className="page__hero" placeholderLabel={ui[locale].placeholderBadge} /> : null}
        {page.content ? <RichText data={page.content} className="prose" /> : null}
      </div>
    </article>
  )
}
