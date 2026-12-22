/**
 * Seeds the CMS with the HAXM.AI content (Arabic + English, src/seed/content.ts)
 * and clearly marked placeholder images.
 *
 *   pnpm seed         -> only into an empty site (no homepage sections, services,
 *                        sectors, use cases, FAQs or about/privacy/services pages yet)
 *   pnpm seed:force   -> deletes ALL services, sectors, use cases and FAQs, the
 *                        about/privacy/services pages and the placeholder images, seeds them
 *                        again and rewrites the homepage and site settings text.
 *                        Email, phone and WhatsApp numbers and social links are kept.
 *
 * It never touches users or leads, and never creates a user: open /admin and create the first admin yourself.
 */
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import { createBilingual, pick, withIds } from './bilingual'
import { content } from './content'
import { createPlaceholder, type PlaceholderSpec } from './media'
import { upgradeV10 } from './v10'
import { fillSearchTexts } from './v12'
import { CONTENT_VERSION } from './v2'

/** The pages the seed creates (and `seed:force` deletes again). */
const seededPages = ['about', 'privacy', 'services']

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
      payload.count({ collection: 'pages', where: { slug: { in: seededPages } } }),
    ])
    if (home.sections?.length || counts.some((c) => c.totalDocs > 0)) {
      payload.logger.info(
        'The site already has content, so nothing was seeded. `pnpm seed:force` deletes all services, sectors, use cases and FAQs, the about/privacy/services pages and the placeholder images, then seeds again.',
      )
      process.exit(0)
    }
  }

  if (force) {
    payload.logger.info('Deleting all services, sectors, use cases and FAQs, the about/privacy/services pages and the placeholder images…')
    for (const collection of ['services', 'sectors', 'use-cases', 'faqs'] as const) {
      await payload.delete({ collection, where: { id: { exists: true } } })
    }
    await payload.delete({ collection: 'pages', where: { slug: { in: seededPages } } })
    await payload.delete({ collection: 'media', where: { isPlaceholder: { equals: true } } })
  }

  let variant = 0
  const image = (spec: PlaceholderSpec) => createPlaceholder(payload, spec, variant++)

  const c = await content(image)

  payload.logger.info('Creating services, sectors, use cases, FAQs and pages…')
  for (const s of c.services) await createBilingual(payload, 'services', s)
  for (const s of c.sectors) await createBilingual(payload, 'sectors', s)
  for (const u of c.useCases) await createBilingual(payload, 'use-cases', u)
  for (const f of c.faqs) await createBilingual(payload, 'faqs', f)
  for (const p of c.pages) await createBilingual(payload, 'pages', p)
  // The search titles and descriptions of the services and Privacy (content version 12): the current
  // copy (content.ts, services.ts) can't carry a field its own upgrade step (v8.ts) hasn't seen before.
  await fillSearchTexts(payload)

  payload.logger.info('Filling the homepage and site settings…')
  await updateGlobalBilingual(payload, 'site-settings', { ...c.settings, contentVersion: CONTENT_VERSION })
  await updateGlobalBilingual(payload, 'homepage', c.homepage)
  await upgradeV10(payload)

  payload.logger.info('Done. Open /admin to edit everything, and /en or /ar to see the site.')
  process.exit(0)
}

try {
  await run()
} catch (err) {
  console.error(err)
  process.exit(1)
}
