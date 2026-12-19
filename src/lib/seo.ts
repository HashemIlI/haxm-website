import type { Metadata } from 'next'

import type { SiteSetting } from '@/payload-types'

import { defaultLocale, type Locale, locales, otherLocale } from './i18n'
import { asMedia } from './media'

const ogLocale: Record<Locale, string> = { ar: 'ar_SA', en: 'en_US' }

export const siteUrl = () => (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/+$/, '')

/**
 * Canonical URL and hreflang links for a path that exists in both languages
 * ('' = homepage, '/about' = a page). Relative URLs resolve against metadataBase.
 */
export const alternatesFor = (locale: Locale, path = ''): NonNullable<Metadata['alternates']> => ({
  canonical: `/${locale}${path}`,
  languages: {
    ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
    'x-default': `/${defaultLocale}${path}`,
  },
})

/**
 * Open Graph fields every page shares. Next.js replaces a parent's `openGraph`
 * instead of merging it, so a page that sets its own image spreads this in.
 */
export const openGraphFor = (locale: Locale, settings: SiteSetting, image?: string | null): NonNullable<Metadata['openGraph']> => ({
  type: 'website',
  siteName: settings.siteName || 'HAXM.AI',
  locale: ogLocale[locale],
  alternateLocale: [ogLocale[otherLocale(locale)]],
  images: [image || asMedia(settings.ogImage)?.url || '/og-image.png'],
})
