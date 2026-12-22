import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import React from 'react'

import { RenderSections } from '@/components/sections/RenderSections'
import { isLocale } from '@/lib/i18n'
import { whatsappHref, withDefaultLocale } from '@/lib/links'
import { asMedia } from '@/lib/media'
import { getHomepage, getSettings, getUi } from '@/lib/payload'
import { alternatesFor, openGraphFor } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [home, settings] = await Promise.all([getHomepage(locale), getSettings(locale)])
  const og = asMedia(home.seo?.ogImage)?.url
  return {
    ...(home.seo?.metaTitle ? { title: { absolute: home.seo.metaTitle } } : {}),
    ...(home.seo?.metaDescription ? { description: home.seo.metaDescription } : {}),
    alternates: alternatesFor(locale),
    ...(og ? { openGraph: openGraphFor(locale, settings, og) } : {}),
  }
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // /about -> /ar/about (an unknown page there shows the site's 404)
  if (!isLocale(locale)) redirect(withDefaultLocale(locale))

  const [home, settings, t] = await Promise.all([getHomepage(locale), getSettings(locale), getUi(locale)])
  const whatsapp = whatsappHref(settings.whatsappNumber, settings.whatsappMessage)

  if (!home.sections?.length) {
    return (
      <section className="section theme-light">
        <div className="container">
          <p className="lead">{t.emptyHomepage}</p>
        </div>
      </section>
    )
  }

  return <RenderSections sections={home.sections} locale={locale} t={t} settings={settings} whatsapp={whatsapp} />
}
