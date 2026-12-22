import type { Metadata, Viewport } from 'next'
import React from 'react'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { LivePreviewRefresh } from '@/components/site/LivePreviewRefresh'
import { WhatsAppFloat } from '@/components/site/WhatsAppButton'
import { fontVariables } from '@/lib/fonts'
import { withoutLinksTo } from '@/lib/hiddenSections'
import { defaultLocale, dirFor, isLocale, locales } from '@/lib/i18n'
import { whatsappHref } from '@/lib/links'
import { getFooterPages, getHiddenAnchors, getSettings, getUi } from '@/lib/payload'
import { openGraphFor, siteUrl } from '@/lib/seo'

import '../styles.css'

// Content comes from Payload on every request, so dashboard edits show at once.
export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = { themeColor: '#eceff2', colorScheme: 'light' }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [s, t] = await Promise.all([getSettings(locale), getUi(locale)])
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: s.metaTitle || t.siteTitle, template: `%s · ${s.siteName || 'HAXM.AI'}` },
    description: s.metaDescription || undefined,
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
      ],
      apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
    openGraph: openGraphFor(locale, s),
    // Canonical and hreflang links are set by each page, which knows its own path.
  }
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params
  // A URL without a language (/about) is redirected by its page to /en/about. Meanwhile the layout renders
  // in English instead of calling notFound(): from the root layout Next.js can only show its plain default 404.
  const locale = isLocale(requested) ? requested : defaultLocale

  const [stored, pages, t, hiddenAnchors] = await Promise.all([getSettings(locale), getFooterPages(locale), getUi(locale), getHiddenAnchors(locale)])
  // The menu, the header button, the announcement bar and the footer leave out links to a hidden section.
  const settings = withoutLinksTo(stored, hiddenAnchors)
  const wa = settings.showFloatingWhatsApp ? whatsappHref(settings.whatsappNumber, settings.whatsappMessage) : null

  return (
    // data-scroll-behavior: keep smooth scrolling for #anchors, but jump instantly on page changes (Next.js 16).
    <html lang={locale} dir={dirFor(locale)} className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          {t.skip}
        </a>
        <Header
          locale={locale}
          t={t}
          logo={settings.logoOverride}
          links={(settings.navLinks ?? []).map((l) => ({ label: l.label, href: l.href }))}
          cta={settings.headerCta}
          announcement={settings.announcement}
        />
        <main id="main">{children}</main>
        <Footer locale={locale} t={t} settings={settings} pages={pages} />
        {wa ? <WhatsAppFloat href={wa} label={t.whatsapp} /> : null}
        <LivePreviewRefresh />
      </body>
    </html>
  )
}
