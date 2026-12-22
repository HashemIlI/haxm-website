import type { Metadata } from 'next'

import type { Media, SiteSetting } from '@/payload-types'

import { defaultLocale, type Locale, locales, otherLocale } from './i18n'
import { asMedia } from './media'
import { shareImagePath, shareImageSize } from './shareImage'

const ogLocale: Record<Locale, string> = { ar: 'ar_SA', en: 'en_US' }

/**
 * The site's public address, for the links given to search engines and social apps.
 * NEXT_PUBLIC_SERVER_URL wins when it is set. Without it, a site on Vercel uses the
 * production address Vercel names itself: the custom domain once one is connected.
 */
export const siteUrl = () => {
  const onVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const address =
    process.env.NEXT_PUBLIC_SERVER_URL ||
    (onVercel ? `https://${onVercel}` : 'http://localhost:3000')
  return address.replace(/\/+$/, '')
}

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
 * What social apps show with a link to a page: its address and its picture (its own, else the site's), as
 * the light copy they can use. Next.js adds the page's title and description. It replaces a parent's
 * `openGraph` instead of merging it, so every page sets all of it.
 */
export const openGraphFor = (locale: Locale, settings: SiteSetting, path: string, picture?: Media | null): NonNullable<Metadata['openGraph']> => {
  const siteName = settings.siteName || 'HAXM.AI'
  const media = picture ?? asMedia(settings.ogImage)
  return {
    type: 'website',
    siteName,
    url: `/${locale}${path}`,
    locale: ogLocale[locale],
    alternateLocale: [ogLocale[otherLocale(locale)]],
    images: [
      media
        ? { url: shareImagePath(media), ...shareImageSize, type: 'image/jpeg', alt: media.alt }
        : { url: '/og-image.png', ...shareImageSize, type: 'image/png', alt: siteName },
    ],
  }
}
