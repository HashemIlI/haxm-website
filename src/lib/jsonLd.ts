import type { SiteSetting } from '@/payload-types'

import { locales } from './i18n'
import { asMedia, toLocalMediaUrl } from './media'
import { dialNumber } from './phone'
import { siteUrl } from './seo'

/**
 * Structured data (schema.org): what a page is about, in the form search engines read. It repeats what the
 * page and Site settings already say and nothing else, so all of it is edited in the dashboard.
 */
export type Thing = { '@type': string } & Record<string, unknown>

/** The full address of a page or a file of the site; an address that is already full stays as it is. */
export const absoluteUrl = (path: string) => new URL(path, `${siteUrl()}/`).href

/** The company has one identity in both languages, so every page that names it points at the same one. */
const companyId = () => absoluteUrl('/#organization')

/** The company in short, for a page that only mentions it (a service and who provides it). */
export const company = (settings: SiteSetting): Thing => ({
  '@type': 'Organization',
  '@id': companyId(),
  name: settings.siteName || 'HAXM.AI',
  url: absoluteUrl('/'),
})

/**
 * The company and its website, for the homepage: search engines take the name and logo they show beside the
 * results from here. What Site settings leaves empty is left out. The cities are the service area; there is
 * no address, because the company names none.
 */
export const companyAndWebsite = (settings: SiteSetting, otherName?: string | null): Thing[] => {
  const about = company(settings)
  // The company's name in the other language: people search for both.
  const alternateName = otherName && otherName !== about.name ? otherName : undefined
  const logo = asMedia(settings.logoOverride)?.url
  const accounts = (settings.socialLinks ?? []).map((account) => account.url)
  return [
    {
      ...about,
      alternateName,
      logo: absoluteUrl(logo ? toLocalMediaUrl(logo) : '/android-chrome-512x512.png'),
      description: settings.metaDescription || undefined,
      slogan: settings.tagline || undefined,
      email: settings.email || undefined,
      telephone: settings.phone ? dialNumber(settings.phone) : undefined,
      areaServed: settings.location || undefined,
      sameAs: accounts.length ? accounts : undefined,
    },
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      name: about.name,
      alternateName,
      url: about.url,
      inLanguage: [...locales],
      publisher: { '@id': companyId() },
    },
  ]
}

/** Questions and answers that a page shows. */
export const questionsPage = (faqs: { question: string; answer: string }[]): Thing => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
})
