import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { hiddenAnchorsOf } from './hiddenSections'
import { type Locale, uiWith } from './i18n'

export const getPayloadClient = cache(async () => getPayload({ config }))

export const getSettings = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', locale, depth: 1 })
})

export const getHomepage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'homepage', locale, depth: 1 })
})

/** The anchors of the hidden homepage sections: the links that point at them are left out everywhere. */
export const getHiddenAnchors = cache(async (locale: Locale) => hiddenAnchorsOf((await getHomepage(locale)).sections))

type ListSlug = 'services' | 'sectors' | 'use-cases' | 'faqs'

export const getList = cache(async <S extends ListSlug>(slug: S, locale: Locale, limit = 0) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: slug,
    locale,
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
    locale,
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
    locale,
    depth: 1,
    limit: 1,
    where: { and: [{ slug: { equals: slug } }, { published: { not_equals: false } }] },
  })
  return res.docs[0] ?? null
})

export const getFooterPages = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'pages',
    locale,
    depth: 0,
    limit: 10,
    where: { and: [{ showInFooter: { equals: true } }, { published: { not_equals: false } }] },
  })
  return res.docs
})

/** Interface texts for a language: the dashboard's (Site settings > Interface texts) over the defaults. */
export const getUi = cache(async (locale: Locale) => {
  const settings = await getSettings(locale)
  return uiWith(locale, settings.uiTexts as Record<string, string | null | undefined> | null | undefined)
})
