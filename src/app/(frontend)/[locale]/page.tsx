import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderSections } from '@/components/sections/RenderSections'
import { isLocale, ui } from '@/lib/i18n'
import { whatsappHref } from '@/lib/links'
import { getHomepage, getSettings } from '@/lib/payload'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const home = await getHomepage(locale)
  const og = home.seo?.ogImage && typeof home.seo.ogImage === 'object' ? home.seo.ogImage.url : undefined
  return {
    ...(home.seo?.metaTitle ? { title: { absolute: home.seo.metaTitle } } : {}),
    ...(home.seo?.metaDescription ? { description: home.seo.metaDescription } : {}),
    ...(og ? { openGraph: { images: [og] } } : {}),
  }
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const [home, settings] = await Promise.all([getHomepage(locale), getSettings(locale)])
  const whatsapp = whatsappHref(settings.whatsappNumber, settings.whatsappMessage)

  if (!home.sections?.length) {
    return (
      <section className="section">
        <div className="container">
          <p className="lead">{ui[locale].emptyHomepage}</p>
        </div>
      </section>
    )
  }

  return <RenderSections sections={home.sections} locale={locale} settings={settings} whatsapp={whatsapp} />
}
