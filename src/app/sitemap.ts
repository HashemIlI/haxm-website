import type { MetadataRoute } from 'next'

import { locales } from '@/lib/i18n'
import { getPayloadClient } from '@/lib/payload'
import { siteUrl } from '@/lib/seo'

// Pages are added and removed in the dashboard, so build the sitemap on request.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl()
  const payload = await getPayloadClient()
  const [home, pages] = await Promise.all([
    payload.findGlobal({ slug: 'homepage', depth: 0 }),
    payload.find({
      collection: 'pages',
      depth: 0,
      pagination: false,
      limit: 0,
      where: { published: { not_equals: false } },
      select: { slug: true, updatedAt: true },
    }),
  ])

  // Every path exists in both languages; each entry lists its translations.
  const entries = (path: string, lastModified?: string | null): MetadataRoute.Sitemap =>
    locales.map((locale) => ({
      url: `${base}/${locale}${path}`,
      lastModified: lastModified ?? undefined,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${base}/${l}${path}`])) },
    }))

  return [...entries('', home.updatedAt), ...pages.docs.flatMap((p) => entries(`/${p.slug}`, p.updatedAt))]
}
