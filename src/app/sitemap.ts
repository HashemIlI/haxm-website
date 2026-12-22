import type { MetadataRoute } from 'next'

import { defaultLocale, locales } from '@/lib/i18n'
import { servicePath, servicesPath } from '@/lib/links'
import { getSitePaths } from '@/lib/payload'
import { siteUrl } from '@/lib/seo'

// Pages are added and removed in the dashboard, so build the sitemap on request.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl()
  const { home, servicesPage, services, pages } = await getSitePaths()

  // Every path exists in both languages; each entry lists its translations, as the pages do in their head.
  const entries = (path: string, lastModified?: string | null): MetadataRoute.Sitemap =>
    locales.map((locale) => ({
      url: `${base}/${locale}${path}`,
      lastModified: lastModified ?? undefined,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, `${base}/${l}${path}`])),
          'x-default': `${base}/${defaultLocale}${path}`,
        },
      },
    }))

  return [
    ...entries('', home),
    ...entries(servicesPath, servicesPage),
    ...services.flatMap((s) => {
      const path = servicePath(s.slug)
      return path ? entries(path, s.updatedAt) : []
    }),
    ...pages.flatMap((p) => entries(`/${p.slug}`, p.updatedAt)),
  ]
}
