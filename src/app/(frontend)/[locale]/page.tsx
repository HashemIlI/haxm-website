import type { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'
import React from 'react'

import { RenderSections } from '@/components/sections/RenderSections'
import { JsonLd } from '@/components/site/JsonLd'
import { isLocale, otherLocale } from '@/lib/i18n'
import { companyAndWebsite, questionsPage } from '@/lib/jsonLd'
import { whatsappHref, withDefaultLocale } from '@/lib/links'
import { asMedia } from '@/lib/media'
import { getHomepage, getList, getSettings, getUi } from '@/lib/payload'
import { alternatesFor, openGraphFor } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [home, settings] = await Promise.all([getHomepage(locale), getSettings(locale)])
  return {
    ...(home.seo?.metaTitle ? { title: { absolute: home.seo.metaTitle } } : {}),
    ...(home.seo?.metaDescription ? { description: home.seo.metaDescription } : {}),
    alternates: alternatesFor(locale),
    openGraph: openGraphFor(locale, settings, '', asMedia(home.seo?.ogImage)),
  }
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // /about -> /en/about (an unknown page there shows the site's 404)
  if (!isLocale(locale)) permanentRedirect(withDefaultLocale(locale))

  const [home, settings, inOtherLanguage, t] = await Promise.all([
    getHomepage(locale),
    getSettings(locale),
    getSettings(otherLocale(locale)),
    getUi(locale),
  ])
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

  const questions = home.sections.find((section) => section.blockType === 'faq' && !section.hidden)
  const faqs = questions?.blockType === 'faq' ? await getList('faqs', locale, questions.limit ?? 0) : []

  return (
    <>
      <JsonLd things={[...companyAndWebsite(settings, inOtherLanguage.siteName), ...(faqs.length ? [questionsPage(faqs)] : [])]} />
      <RenderSections sections={home.sections} locale={locale} t={t} settings={settings} whatsapp={whatsapp} />
    </>
  )
}
