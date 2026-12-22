import { defaultLocale, type Locale, locales } from './i18n'
import { dialNumber } from './phone'

const SCHEME = /^([a-z][a-z0-9+.-]*):/i
const UNSAFE_SCHEMES = new Set(['javascript', 'data', 'vbscript'])
const LOCALE_PREFIX = new RegExp(`^/(${locales.join('|')})(?=[/?#]|$)`)

/** Turns the anchor typed in the dashboard into a safe id (used by sections and by links to them). */
export const sectionId = (anchor?: string | null) => (anchor ? anchor.replace(/[^a-zA-Z0-9-_]/g, '') || undefined : undefined)

/** Links that leave the site: other websites, mailto:, tel:, wa.me… */
export const isExternal = (href: string) => href.startsWith('//') || SCHEME.test(href)

/** Only web pages open in a new tab; mailto:/tel: links hand over to an app instead. */
export const isWebUrl = (href: string) => /^(https?:)?\/\//i.test(href)

/**
 * Turns a link typed in the dashboard into a URL for the current language:
 *   '#services' -> '/en#services', '/about' -> '/en/about', 'about' -> '/en/about' (or /ar/… on Arabic pages).
 * Links that already name a language ('/en/about', '/ar#contact') and external links are kept.
 */
export const localizeHref = (href: string | null | undefined, locale: Locale): string => {
  const value = href?.trim()
  if (!value) return `/${locale}`

  const scheme = SCHEME.exec(value)?.[1]?.toLowerCase()
  if (scheme && UNSAFE_SCHEMES.has(scheme)) return `/${locale}`
  if (isExternal(value)) return value

  if (value.startsWith('#') || value.startsWith('?')) return `/${locale}${value}`
  const path = value.startsWith('/') ? value : `/${value}`
  if (LOCALE_PREFIX.test(path)) return path
  // '/', '/#contact', '/?ref=x' -> the homepage of this language
  if (path === '/' || path.startsWith('/#') || path.startsWith('/?')) return `/${locale}${path.slice(1)}`
  return `/${locale}${path}`
}

/** A route param as one URL path segment, whether Next.js passed it decoded or still encoded. */
const segment = (value: string) => {
  try {
    return encodeURIComponent(decodeURIComponent(value))
  } catch {
    return encodeURIComponent(value)
  }
}

/** The same path in the default language, for URLs that name no language: ('about') -> '/en/about'. */
export const withDefaultLocale = (...segments: string[]) => `/${defaultLocale}/${segments.map(segment).join('/')}`

/** The services page, and the page of one service (no page until the service has an address). */
export const servicesPath = '/services'
export const servicePath = (slug?: string | null) => (slug ? `${servicesPath}/${encodeURIComponent(slug)}` : null)

export const whatsappHref = (number?: string | null, message?: string | null) => {
  const digits = number ? dialNumber(number).replace('+', '') : ''
  if (!digits) return null
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${digits}${text}`
}
