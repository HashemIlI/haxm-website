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
import { getFooterPages, getHiddenAnchors, getSettings, getUi, whenReady } from '@/lib/payload'
import { siteUrl } from '@/lib/seo'

import '../styles.css'

// Every page is prepared once and kept, so visitors and search engines get it without waiting for the
// database. Saving in the dashboard clears the kept pages (src/lib/revalidate.ts), so an edit shows on the
// next load. A page is also prepared again once a day (86400 seconds), for content that changed some other
// way: a script, or the dashboard of a preview. Not more often: each time counts as writes on Vercel, even
// for the same content (React puts the page's data in a different order), and the free plan has a limit.
export const revalidate = 86400

/** The pages that sit directly under a language are prepared during the build. */
export const generateStaticParams = () =>
  whenReady(async () => {
    await getSettings(defaultLocale)
    return locales.map((locale) => ({ locale }))
  })

export const viewport: Viewport = { themeColor: '#eceff2', colorScheme: 'light' }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [s, t] = await Promise.all([getSettings(locale), getUi(locale)])
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: s.metaTitle || t.siteTitle, template: `%s · ${s.siteName || 'HAXM.AI'}` },
    description: s.metaDescription || undefined,
    // Search engines may show a large picture and a full description with a result.
    robots: { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    // The codes that prove to Google and Bing whose site this is (Site settings > Search engines).
    verification: {
      google: s.googleVerification || undefined,
      other: s.bingVerification ? { 'msvalidate.01': s.bingVerification } : undefined,
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
      ],
      apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
    // Each page sets its canonical and hreflang links and what social apps show, because it knows its own path.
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
