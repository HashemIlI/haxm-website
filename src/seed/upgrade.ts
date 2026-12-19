/**
 * Brings a seeded site up to the current content version, without touching anything an
 * editor has changed. Each step runs once, for sites below its version:
 *   version 2 (second design):
 *   - adds the new "Logo strip" and "Numbers" sections;
 *   - fills new fields only where they are still empty (hero assistant window,
 *     footer columns, announcement bar, extra buttons);
 *   - colours a word in section titles only where the old seeded title is unchanged;
 *   version 3:
 *   - puts a temporary people photo behind the hero's assistant window, only where the
 *     hero shows the window and has no picture yet;
 *   every upgrade redraws the temporary placeholder pictures (never real uploads).
 * It runs on every deploy (scripts/vercel-build.mjs) and does nothing once
 * Site settings > contentVersion has reached CONTENT_VERSION.
 *
 *   pnpm upgrade-content
 */
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import { type Locale, pick, withIds } from './bilingual'
import { placeholderPNG } from './placeholders'
import {
  CONTENT_VERSION,
  ctaSecondary,
  faqButton,
  heroPhoto,
  heroV2,
  logoStripBlock,
  servicesOutcomeLabel,
  settingsV2,
  statsBlock,
  titleUpdates,
} from './v2'

type Row = Record<string, unknown> & { blockType?: string; id?: string }

const empty = (v: unknown) => v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)
const emptyLink = (v: unknown) => empty((v as { label?: unknown } | null | undefined)?.label)

/** The new homepage sections for one language. Same order and ids in both languages. */
const upgradeSections = (sections: Row[], locale: Locale): Row[] => {
  const out: Row[] = sections.map((block) => {
    const b: Row = { ...block }
    for (const u of titleUpdates) {
      if (u.blockType === b.blockType && b[u.field] === u.from[locale]) b[u.field] = u.to[locale]
    }
    if (b.blockType === 'hero') {
      if (empty(b.visual)) {
        b.visual = heroV2.visual
        b.showScrollCue = heroV2.showScrollCue
      }
      const c = (b.console ?? {}) as Row
      if (empty(c.title) && empty(c.question) && empty(c.answer)) b.console = { ...c, ...(pick(heroV2.console, locale) as Row) }
    }
    if (b.blockType === 'services' && empty(b.outcomeLabel)) b.outcomeLabel = servicesOutcomeLabel[locale]
    if (b.blockType === 'faq' && emptyLink(b.primary)) b.primary = pick(faqButton, locale)
    if (b.blockType === 'cta' && emptyLink(b.secondary)) b.secondary = pick(ctaSecondary, locale)
    return b
  })
  const has = (type: string) => out.some((b) => b.blockType === type)
  if (!has('logoStrip')) {
    const hero = out.findIndex((b) => b.blockType === 'hero')
    out.splice(hero + 1, 0, pick(logoStripBlock, locale) as Row)
  }
  if (!has('stats')) {
    const problem = out.findIndex((b) => b.blockType === 'problem')
    const at = problem >= 0 ? problem + 1 : Math.min(2, out.length)
    out.splice(at, 0, pick(statsBlock, locale) as Row)
  }
  return out
}

const upgradeHomepage = async (payload: Payload) => {
  const ar = await payload.findGlobal({ slug: 'homepage', locale: 'ar', depth: 0 })
  const en = await payload.findGlobal({ slug: 'homepage', locale: 'en', depth: 0 })
  const arSections = upgradeSections((ar.sections ?? []) as Row[], 'ar')
  const enSections = upgradeSections((en.sections ?? []) as Row[], 'en')
  await payload.updateGlobal({ slug: 'homepage', locale: 'ar', data: { sections: arSections } as never, depth: 0 })
  const saved = await payload.findGlobal({ slug: 'homepage', locale: 'ar', depth: 0 })
  await payload.updateGlobal({ slug: 'homepage', locale: 'en', data: { sections: withIds(saved.sections, enSections) } as never, depth: 0 })
}

const upgradeSettings = async (payload: Payload) => {
  const current = (await payload.findGlobal({ slug: 'site-settings', locale: 'ar', depth: 0 })) as unknown as Row
  const data: Record<string, unknown> = {}
  const announcement = (current.announcement ?? {}) as Row
  if (!announcement.enabled && empty(announcement.text)) data.announcement = settingsV2.announcement
  if (empty(current.footerColumns)) data.footerColumns = settingsV2.footerColumns
  if (empty(current.bottomLinks)) data.bottomLinks = settingsV2.bottomLinks
  if (empty(current.pagesColumnTitle)) data.pagesColumnTitle = settingsV2.pagesColumnTitle
  if (empty(current.contactColumnTitle)) data.contactColumnTitle = settingsV2.contactColumnTitle
  if (Object.keys(data).length) {
    await payload.updateGlobal({ slug: 'site-settings', locale: 'ar', data: pick(data, 'ar') as never, depth: 0 })
    const saved = await payload.findGlobal({ slug: 'site-settings', locale: 'ar', depth: 0 })
    await payload.updateGlobal({ slug: 'site-settings', locale: 'en', data: withIds(saved, pick(data, 'en')) as never, depth: 0 })
  }
}

/** Version 3: a temporary people photo for every hero that shows the assistant window without a picture. */
const addHeroPhoto = async (payload: Payload) => {
  const ar = await payload.findGlobal({ slug: 'homepage', locale: 'ar', depth: 0 })
  const en = await payload.findGlobal({ slug: 'homepage', locale: 'en', depth: 0 })
  const needsPhoto = (b: Row) => b.blockType === 'hero' && empty(b.image) && (empty(b.visual) || b.visual === 'console')
  const arSections = (ar.sections ?? []) as Row[]
  if (!arSections.some(needsPhoto)) return false
  const data = await placeholderPNG(heroPhoto.label, heroPhoto.size)
  const photo = await payload.create({
    collection: 'media',
    locale: 'ar',
    data: { alt: heroPhoto.alt.ar, isPlaceholder: true },
    file: { data, mimetype: 'image/png', name: `placeholder-${heroPhoto.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`, size: data.length },
    depth: 0,
  })
  await payload.update({ collection: 'media', id: photo.id, locale: 'en', data: { alt: heroPhoto.alt.en }, depth: 0 })
  const withPhoto = (sections: Row[]) => sections.map((b) => (needsPhoto(b) ? { ...b, image: photo.id } : b))
  await payload.updateGlobal({ slug: 'homepage', locale: 'ar', data: { sections: withPhoto(arSections) } as never, depth: 0 })
  const saved = await payload.findGlobal({ slug: 'homepage', locale: 'ar', depth: 0 })
  await payload.updateGlobal({ slug: 'homepage', locale: 'en', data: { sections: withIds(saved.sections, withPhoto((en.sections ?? []) as Row[])) } as never, depth: 0 })
  return true
}

const redrawPlaceholders = async (payload: Payload) => {
  const res = await payload.find({ collection: 'media', where: { isPlaceholder: { equals: true } }, limit: 100, depth: 0, pagination: false })
  let variant = 0
  for (const doc of res.docs) {
    const label = (doc.filename ?? '').replace(/^placeholder-/, '').replace(/(-\d+)?\.png$/, '').replace(/-/g, ' ')
    const portrait = (doc.height ?? 0) > (doc.width ?? 0)
    const data = await placeholderPNG(label, { variant: variant++, ...(portrait ? { width: 1000, height: 1200 } : {}) })
    await payload.update({
      collection: 'media',
      id: doc.id,
      data: {},
      file: { data, mimetype: 'image/png', name: `placeholder-${label.replace(/\s+/g, '-')}.png`, size: data.length },
      depth: 0,
    })
  }
  return res.docs.length
}

const run = async () => {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const version = settings.contentVersion ?? 0
  if (version >= CONTENT_VERSION) {
    payload.logger.info(`Content is already at version ${version}. Nothing to upgrade.`)
    process.exit(0)
  }
  const home = await payload.findGlobal({ slug: 'homepage', depth: 0 })
  if (!home.sections?.length) {
    // An empty site gets everything from the seed instead.
    payload.logger.info('The homepage is empty, so there is nothing to upgrade.')
    process.exit(0)
  }
  payload.logger.info(`Upgrading content from version ${version} to ${CONTENT_VERSION}…`)
  if (version < 2) {
    await upgradeHomepage(payload)
    await upgradeSettings(payload)
    payload.logger.info('Version 2: new sections and empty fields filled.')
  }
  if (version < 3) {
    const added = await addHeroPhoto(payload)
    payload.logger.info(added ? 'Version 3: temporary people photo added to the hero.' : 'Version 3: the hero already has a picture.')
  }
  const redrawn = await redrawPlaceholders(payload)
  await payload.updateGlobal({ slug: 'site-settings', data: { contentVersion: CONTENT_VERSION }, depth: 0 })
  payload.logger.info(`Done: ${redrawn} placeholder pictures redrawn.`)
  process.exit(0)
}

try {
  await run()
} catch (err) {
  console.error(err)
  process.exit(1)
}
