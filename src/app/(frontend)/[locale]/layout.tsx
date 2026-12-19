import type { Metadata, Viewport } from 'next'
import { Readex_Pro, Reem_Kufi } from 'next/font/google'
import { notFound } from 'next/navigation'
import React from 'react'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { WhatsAppFloat } from '@/components/site/WhatsAppButton'
import { dirFor, isLocale, locales, ui } from '@/lib/i18n'
import { whatsappHref } from '@/lib/links'
import { getFooterPages, getSettings } from '@/lib/payload'

import '../styles.css'

const readex = Readex_Pro({ subsets: ['arabic', 'latin'], variable: '--font-body', display: 'swap' })
const kufi = Reem_Kufi({ subsets: ['arabic', 'latin'], variable: '--font-kufi', display: 'swap' })

// Content comes from Payload on every request, so dashboard edits show at once.
export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = { themeColor: '#101316', colorScheme: 'dark' }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const s = await getSettings(locale)
  const og = s.ogImage && typeof s.ogImage === 'object' && s.ogImage.url ? s.ogImage.url : '/og-image.png'
  const title = s.metaTitle || 'HAXM.AI — Intelligence Built for Business'
  return {
    metadataBase: process.env.NEXT_PUBLIC_SERVER_URL ? new URL(process.env.NEXT_PUBLIC_SERVER_URL) : undefined,
    title: { default: title, template: `%s · ${s.siteName || 'HAXM.AI'}` },
    description: s.metaDescription || undefined,
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
      ],
      apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
    openGraph: { images: [og], locale: locale === 'ar' ? 'ar_SA' : 'en_US', siteName: 'HAXM.AI' },
    alternates: { languages: { ar: '/ar', en: '/en' } },
  }
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const [settings, pages] = await Promise.all([getSettings(locale), getFooterPages(locale)])
  const wa = settings.showFloatingWhatsApp ? whatsappHref(settings.whatsappNumber, settings.whatsappMessage) : null

  return (
    <html lang={locale} dir={dirFor(locale)} className={`${readex.variable} ${kufi.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          {ui[locale].skip}
        </a>
        <Header
          locale={locale}
          logo={settings.logoOverride}
          links={(settings.navLinks ?? []).map((l) => ({ label: l.label, href: l.href }))}
          cta={settings.headerCta}
        />
        <main id="main">{children}</main>
        <Footer locale={locale} settings={settings} pages={pages} />
        {wa ? <WhatsAppFloat href={wa} locale={locale} /> : null}
      </body>
    </html>
  )
}
