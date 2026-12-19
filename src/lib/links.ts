import type { Locale } from './i18n'

export const isExternal = (href: string) => /^(https?:)?\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('tel:')

/** '#services' -> '/ar#services', '/about' -> '/ar/about', external links unchanged. */
export const localizeHref = (href: string | null | undefined, locale: Locale): string => {
  if (!href) return `/${locale}`
  if (isExternal(href)) return href
  if (href.startsWith('#')) return `/${locale}${href}`
  if (href === '/') return `/${locale}`
  if (href.startsWith(`/${locale}/`) || href === `/${locale}`) return href
  return `/${locale}${href.startsWith('/') ? href : `/${href}`}`
}

export const whatsappHref = (number?: string | null, message?: string | null) => {
  const digits = (number ?? '').replace(/\D/g, '')
  if (!digits) return null
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${digits}${text}`
}
