/**
 * Seeds the CMS with the first version of the HAXM.AI content (Arabic + English)
 * and clearly marked placeholder images.
 *
 *   pnpm seed         -> only into an empty site (no homepage sections, services,
 *                        sectors, use cases, FAQs or about/privacy pages yet)
 *   pnpm seed:force   -> deletes ALL services, sectors, use cases and FAQs, the
 *                        about/privacy pages and the placeholder images, seeds them
 *                        again and rewrites the homepage and site settings text.
 *                        Email, WhatsApp number and social links are kept.
 *
 * It never touches users or leads, and never creates a user: open /admin and create the first admin yourself.
 */
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import { content, type Bi } from './content'
import { placeholderPNG } from './placeholders'

type Locale = 'ar' | 'en'

const isBi = (v: unknown): v is Bi => typeof v === 'object' && v !== null && (v as Bi).__bi === true

/** Picks one language out of the bilingual seed data. */
const pick = (value: unknown, locale: Locale): unknown => {
  if (isBi(value)) return value[locale]
  if (Array.isArray(value)) return value.map((v) => pick(v, locale))
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, pick(v, locale)]))
  }
  return value
}

/**
 * Re-uses the row ids Payload gave the Arabic version, so saving the English
 * version fills the same array rows and blocks instead of replacing them.
 */
const withIds = (saved: unknown, next: unknown): unknown => {
  if (Array.isArray(next)) {
    const prev = Array.isArray(saved) ? saved : []
    return next.map((item, i) => withIds(prev[i], item))
  }
  if (next && typeof next === 'object') {
    const prev = (saved && typeof saved === 'object' ? saved : {}) as Record<string, unknown>
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(next)) out[k] = withIds(prev[k], v)
    if (prev.id !== undefined && !('id' in out) && typeof prev.id === 'string') out.id = prev.id
    return out
  }
  return next
}

const createBilingual = async (payload: Payload, collection: 'services' | 'sectors' | 'use-cases' | 'faqs' | 'pages', data: unknown) => {
  const ar = await payload.create({ collection, locale: 'ar', data: pick(data, 'ar') as never, depth: 0 })
  await payload.update({ collection, id: ar.id, locale: 'en', data: withIds(ar, pick(data, 'en')) as never, depth: 0 })
  return ar.id
}

const updateGlobalBilingual = async (payload: Payload, slug: 'homepage' | 'site-settings', data: unknown) => {
  await payload.updateGlobal({ slug, locale: 'ar', data: pick(data, 'ar') as never, depth: 0 })
  const saved = await payload.findGlobal({ slug, locale: 'ar', depth: 0 })
  await payload.updateGlobal({ slug, locale: 'en', data: withIds(saved, pick(data, 'en')) as never, depth: 0 })
}

const run = async () => {
  const payload = await getPayload({ config })
  const force = process.env.SEED_FORCE === '1'

  if (!force) {
    // Seeding twice would duplicate the collections and fail on the unique page slugs halfway through.
    const home = await payload.findGlobal({ slug: 'homepage', depth: 0 })
    const counts = await Promise.all([
      ...(['services', 'sectors', 'use-cases', 'faqs'] as const).map((collection) => payload.count({ collection })),
      payload.count({ collection: 'pages', where: { slug: { in: ['about', 'privacy'] } } }),
    ])
    if (home.sections?.length || counts.some((c) => c.totalDocs > 0)) {
      payload.logger.info(
        'The site already has content, so nothing was seeded. `pnpm seed:force` deletes all services, sectors, use cases and FAQs, the about/privacy pages and the placeholder images, then seeds again.',
      )
      process.exit(0)
    }
  }

  if (force) {
    payload.logger.info('Deleting all services, sectors, use cases and FAQs, the about/privacy pages and the placeholder images…')
    for (const collection of ['services', 'sectors', 'use-cases', 'faqs'] as const) {
      await payload.delete({ collection, where: { id: { exists: true } } })
    }
    await payload.delete({ collection: 'pages', where: { slug: { in: ['about', 'privacy'] } } })
    await payload.delete({ collection: 'media', where: { isPlaceholder: { equals: true } } })
  }

  let variant = 0
  const image = async (label: string, alt: Bi, size?: { width: number; height: number }) => {
    const data = await placeholderPNG(label, { ...size, variant: variant++ })
    const name = `placeholder-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`
    const doc = await payload.create({
      collection: 'media',
      locale: 'ar',
      data: { alt: alt.ar, isPlaceholder: true },
      file: { data, mimetype: 'image/png', name, size: data.length },
    })
    await payload.update({ collection: 'media', id: doc.id, locale: 'en', data: { alt: alt.en } })
    return doc.id
  }

  const c = await content(image)

  payload.logger.info('Creating services, sectors, use cases, FAQs and pages…')
  for (const s of c.services) await createBilingual(payload, 'services', s)
  for (const s of c.sectors) await createBilingual(payload, 'sectors', s)
  for (const u of c.useCases) await createBilingual(payload, 'use-cases', u)
  for (const f of c.faqs) await createBilingual(payload, 'faqs', f)
  for (const p of c.pages) await createBilingual(payload, 'pages', p)

  payload.logger.info('Filling the homepage and site settings…')
  await updateGlobalBilingual(payload, 'site-settings', c.settings)
  await updateGlobalBilingual(payload, 'homepage', c.homepage)

  payload.logger.info('Done. Open /admin to edit everything, and /ar or /en to see the site.')
  process.exit(0)
}

try {
  await run()
} catch (err) {
  console.error(err)
  process.exit(1)
}
