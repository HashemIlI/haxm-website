import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { hiddenAnchorsOf } from './hiddenSections'
import { type Locale, otherLocale, uiWith } from './i18n'

export const getPayloadClient = cache(async () => getPayload({ config }))

/**
 * What the site reads in one language falls back to the other: a text left empty in Arabic shows the
 * English one, and the other way round. The fallback is asked for here only (it is off in
 * src/payload.config.ts), so the dashboard and the scripts always see each language's own text.
 */
const inLocale = (locale: Locale) => ({ locale, fallbackLocale: otherLocale(locale) })

export const getSettings = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', ...inLocale(locale), depth: 1 })
})

export const getHomepage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'homepage', ...inLocale(locale), depth: 1 })
})

/** The anchors of the hidden homepage sections: the links that point at them are left out everywhere. */
export const getHiddenAnchors = cache(async (locale: Locale) => hiddenAnchorsOf((await getHomepage(locale)).sections))

type ListSlug = 'services' | 'sectors' | 'use-cases' | 'faqs'

export const getList = cache(async <S extends ListSlug>(slug: S, locale: Locale, limit = 0) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: slug,
    ...inLocale(locale),
    depth: 1,
    sort: ['order', 'createdAt'],
    limit: limit > 0 ? limit : 100,
    pagination: false,
    where: { published: { not_equals: false } },
  })
  return res.docs
})

export const getPage = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'pages',
    ...inLocale(locale),
    depth: 1,
    limit: 1,
    where: { and: [{ slug: { equals: slug } }, { published: { not_equals: false } }] },
  })
  return res.docs[0] ?? null
})

/** A published service by the address of its page. */
export const getService = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'services',
    ...inLocale(locale),
    depth: 1,
    limit: 1,
    where: { and: [{ slug: { equals: slug } }, { published: { not_equals: false } }] },
  })
  return res.docs[0] ?? null
})

/**
 * The address and the last change of every published page and service, for the sitemap and for the pages
 * prepared during the build. Both languages share them.
 */
export const getSitePaths = cache(async () => {
  const payload = await getPayloadClient()
  const [home, pages, services] = await Promise.all([
    payload.findGlobal({ slug: 'homepage', depth: 0, select: { updatedAt: true } }),
    payload.find({
      collection: 'pages',
      depth: 0,
      pagination: false,
      limit: 0,
      where: { published: { not_equals: false } },
      select: { slug: true, updatedAt: true },
    }),
    payload.find({
      collection: 'services',
      depth: 0,
      pagination: false,
      limit: 0,
      where: { and: [{ published: { not_equals: false } }, { slug: { exists: true } }] },
      select: { slug: true, updatedAt: true },
    }),
  ])
  return {
    home: home.updatedAt,
    // The page with the address "services" holds the texts of the services page, which has its own route.
    servicesPage: pages.docs.find((p) => p.slug === 'services')?.updatedAt,
    pages: pages.docs.filter((p) => p.slug !== 'services').map(({ slug, updatedAt }) => ({ slug, updatedAt })),
    services: services.docs.flatMap(({ slug, updatedAt }) => (slug ? [{ slug, updatedAt }] : [])),
  }
})

/**
 * The addresses to prepare during the build. On a machine whose database has no tables yet (a fresh copy of
 * the code) there are none: the build goes on, and each page is prepared on its first visit.
 */
export const whenReady = async <T>(addresses: () => Promise<T[]>): Promise<T[]> => {
  try {
    return await addresses()
  } catch (error) {
    console.warn('No pages prepared during the build: the content could not be read.', error instanceof Error ? error.message.slice(0, 200) : '')
    return []
  }
}

export const getFooterPages = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'pages',
    ...inLocale(locale),
    depth: 0,
    limit: 10,
    where: { and: [{ showInFooter: { equals: true } }, { published: { not_equals: false } }] },
  })
  return res.docs
})

/**
 * Interface texts for a language: the dashboard's (Site settings > Interface texts) over the defaults.
 * Read without the other language as fallback, so an interface text left empty in one language uses
 * the built-in text of that language, never the other language's.
 */
export const getUi = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', locale, fallbackLocale: false, depth: 0, select: { uiTexts: true } })
  return uiWith(locale, settings.uiTexts as Record<string, string | null | undefined> | null | undefined)
})
