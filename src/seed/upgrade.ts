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
 *   version 4 (service pages, src/seed/v4.ts):
 *   - turns the four seeded services into four of the ten new ones (texts replaced only
 *     where still exactly as seeded), fills their empty page fields and adds the other six;
 *     an old service an editor deleted or rewrote is not brought back;
 *   - while the hero is still as seeded, shows the services floating around an abstract
 *     picture, and moves the people photo into its own section;
 *   - adds the services page, points the menu and footer at it, gives every temporary
 *     picture its code (H01, S01-A, T01…) and updates seeded texts that spoke of four services;
 *   version 5 (daytime design):
 *   - nothing to change in the content: the step is the redraw below, which now draws the
 *     temporary pictures in light colours (the call-to-action backdrop stays dark);
 *   version 6 (the owner's request, December 2026):
 *   - hides the live demo sections, on the homepage and on pages, without deleting them;
 *     the links that point at a hidden section are left out by the site (src/lib/hiddenSections.ts),
 *     so unticking "Hide this section" brings the demo back with its links;
 *   version 7 (the owner's request, December 2026):
 *   - nothing to change in the content: the dashboard now opens each text in English, and the step
 *     forgets, once, the dashboard language each user last chose, so it opens in English for everyone;
 *   version 8 (the owner's request, December 2026; src/seed/v8.ts):
 *   - a more professional wording in both languages and a service area of Riyadh, Makkah and Jeddah,
 *     only where a text is still exactly as seeded; adds the question about the cities, and gives
 *     uploaded pictures that are still described as temporary their real description;
 *   version 9 (December 2026; src/seed/v9.ts):
 *   - two small changes of wording, only where a text is still exactly as version 8 wrote it: the
 *     approach names the criteria of success, and the Arabic name of the service area is clearer;
 *   version 10 (the owner's request, December 2026; src/seed/v10.ts):
 *   - puts the company's number in Phone number and WhatsApp number, only where they are empty;
 *   version 11 (December 2026; src/seed/v11.ts):
 *   - rewords two texts of the privacy page, only where they are still exactly as seeded;
 *   version 12 (the owner's request, December 2026; src/seed/v12.ts):
 *   - titles and descriptions made for search engines: rewords those of the homepage, Site settings and
 *     About where they are still exactly as seeded, and fills the empty ones of the services and Privacy.
 *   An upgrade from before version 5 also redraws the temporary placeholder pictures (never real
 *   uploads). A redrawn file always gets a new name (Payload never overwrites one), so no cache keeps
 *   the old picture.
 * It runs on every deploy (scripts/vercel-build.mjs) and does nothing once
 * Site settings > contentVersion has reached CONTENT_VERSION.
 *
 *   pnpm upgrade-content
 */
import config from '@payload-config'
import { getPayload, type Payload, traverseFields } from 'payload'

import { createBilingual, type Locale, pick, withIds } from './bilingual'
import { createPlaceholder, labelFromFilename, placeholderName } from './media'
import { placeholderPNG } from './placeholders'
import {
  type Bi,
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
import {
  ctaArt,
  existingSlots,
  footerServicesColumn,
  footerText,
  heroArt,
  heroSubheadline,
  type ImageSlot,
  metaDescription,
  navServices,
  oldServices,
  orbitTags,
  peopleSection,
  type ServiceSeed,
  serviceData,
  services4,
  servicesPage,
  servicesPageArt,
  servicesSection,
  statsServicesItem,
  whyUsRealProjects,
} from './v4'
import { upgradeV10 } from './v10'
import { upgradeV11 } from './v11'
import { upgradeV12 } from './v12'
import { upgradeV8 } from './v8'
import { upgradeV9 } from './v9'

type Row = Record<string, unknown> & { blockType?: string; id?: string }

const empty = (v: unknown) => v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)
const emptyLink = (v: unknown) => empty((v as { label?: unknown } | null | undefined)?.label)

/**
 * Payload checks a whole document on every save, but the dashboard saves one language at a time: a row an
 * editor added in Arabic can still be empty in English. Here that would stop the English save, and the
 * deploy with it. This script only writes back what the site already has, or texts from this folder, so
 * it saves without those checks.
 */
const skipFieldChecks = ({ config: { collections, globals } }: Payload) => {
  for (const { fields } of [...collections, ...globals]) {
    traverseFields({
      fields,
      callback: ({ field }) => {
        if ('validate' in field) field.validate = (): true => true
      },
    })
  }
}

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
  const photo = await createPlaceholder(payload, { ...heroPhoto, slot: existingSlots.heroPhoto })
  const withPhoto = (sections: Row[]) => sections.map((b) => (needsPhoto(b) ? { ...b, image: photo } : b))
  await payload.updateGlobal({ slug: 'homepage', locale: 'ar', data: { sections: withPhoto(arSections) } as never, depth: 0 })
  const saved = await payload.findGlobal({ slug: 'homepage', locale: 'ar', depth: 0 })
  await payload.updateGlobal({ slug: 'homepage', locale: 'en', data: { sections: withIds(saved.sections, withPhoto((en.sections ?? []) as Row[])) } as never, depth: 0 })
  return true
}

/** Version 6: hides every live demo section that shows, on the homepage and on pages. Returns how many places changed. */
const hideLiveDemo = async (payload: Payload) => {
  const shows = (sections: unknown) => ((sections ?? []) as Row[]).some((b) => b.blockType === 'liveDemo' && !b.hidden)
  const hide = (sections: unknown) => ((sections ?? []) as Row[]).map((b) => (b.blockType === 'liveDemo' ? { ...b, hidden: true } : b))
  let changed = 0
  const ar = await payload.findGlobal({ slug: 'homepage', locale: 'ar', depth: 0 })
  if (shows(ar.sections)) {
    const en = await payload.findGlobal({ slug: 'homepage', locale: 'en', depth: 0 })
    await payload.updateGlobal({ slug: 'homepage', locale: 'ar', data: { sections: hide(ar.sections) } as never, depth: 0 })
    const saved = await payload.findGlobal({ slug: 'homepage', locale: 'ar', depth: 0 })
    await payload.updateGlobal({ slug: 'homepage', locale: 'en', data: { sections: withIds(saved.sections, hide(en.sections)) } as never, depth: 0 })
    changed++
  }
  const pages = await payload.find({ collection: 'pages', locale: 'ar', depth: 0, pagination: false })
  for (const page of pages.docs) {
    if (!shows(page.sections)) continue
    const en = await payload.findByID({ collection: 'pages', id: page.id, locale: 'en', depth: 0 })
    await payload.update({ collection: 'pages', id: page.id, locale: 'ar', data: { sections: hide(page.sections) } as never, depth: 0 })
    const saved = await payload.findByID({ collection: 'pages', id: page.id, locale: 'ar', depth: 0 })
    await payload.update({ collection: 'pages', id: page.id, locale: 'en', data: { sections: withIds(saved.sections, hide(en.sections)) } as never, depth: 0 })
    changed++
  }
  return changed
}

/**
 * Version 7: the dashboard now opens each text in English. Payload remembers the language each user last
 * chose in the dashboard; forgetting that once makes it open in English for everyone. Later choices are
 * remembered again as usual. Returns how many saved choices were cleared.
 */
const resetDashboardLanguage = async (payload: Payload) => {
  const res = await payload.delete({ collection: 'payload-preferences', where: { key: { equals: 'locale' } }, depth: 0 })
  return res.docs.length
}

type MediaDoc = { id: number; filename?: string | null; slot?: string | null; alt?: string | null; width?: number | null; height?: number | null }
type OldService = (typeof oldServices)[number]
/** A document of a collection (blocks and rows have string ids, documents have number ids). */
type DocRow = Record<string, unknown> & { id: number }

/** What the version 4 steps share: the temporary pictures, and a way to draw new ones. */
type V4 = {
  payload: Payload
  placeholders: Map<number, MediaDoc>
  altEn: Map<number, string>
  image: (spec: ImageSlot) => Promise<number>
  /** The call-to-action background, drawn once and used by the homepage and the services page. */
  cta: () => Promise<number>
}

const pad = (n: number) => String(n).padStart(2, '0')
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/** Gives a temporary picture its code (never a real upload, never one that has a code), and its new alt text if the old one is unchanged. */
const giveSlot = async (v: V4, id: unknown, slot: string, alt?: { from: Bi; to: Bi }) => {
  const doc = typeof id === 'number' ? v.placeholders.get(id) : undefined
  if (!doc || doc.slot || !doc.filename?.startsWith('placeholder-')) return
  const newAlt = alt && doc.alt === alt.from.ar ? { alt: alt.to.ar } : {}
  await v.payload.update({ collection: 'media', id: doc.id, locale: 'ar', data: { slot, ...newAlt }, depth: 0 })
  if (alt && v.altEn.get(doc.id) === alt.from.en) await v.payload.update({ collection: 'media', id: doc.id, locale: 'en', data: { alt: alt.to.en }, depth: 0 })
  doc.slot = slot
}

/** An old seeded service: same name in either language, or still its seeded temporary picture. */
const isOld = (v: V4, ar: DocRow, en: Record<string, unknown>, o: OldService) => {
  if (ar.title === o.title.ar || en.title === o.title.en) return true
  const img = typeof ar.image === 'number' ? v.placeholders.get(ar.image) : undefined
  return !!img?.filename && labelFromFilename(img.filename) === o.imageLabel.toLowerCase()
}

/** Fills one service from the new content: empty fields always, seeded texts only where unchanged. */
const fillService = async (v: V4, ar: DocRow, en: Record<string, unknown>, s: ServiceSeed, old?: OldService) => {
  const docs: Record<Locale, Record<string, unknown>> = { ar, en }
  const data: Record<Locale, Row> = { ar: {}, en: {} }
  for (const locale of ['ar', 'en'] as const) {
    const doc = docs[locale]
    const d = data[locale]
    for (const key of ['title', 'summary', 'outcome'] as const) {
      if (empty(doc[key]) || (old && doc[key] === old[key][locale])) d[key] = s[key][locale]
    }
    if (empty(doc.proof) && s.proof) d.proof = s.proof[locale]
    if (empty(doc.headline)) d.headline = s.headline[locale]
    if (empty(doc.intro)) d.intro = s.intro[locale]
  }
  // Fields shared by both languages (and the rows of the lists) are decided from the Arabic version.
  const shared: Row = {}
  if (empty(ar.slug)) shared.slug = s.slug
  if (empty(ar.icon) || (old && ar.icon === old.icon)) shared.icon = s.icon
  if (old && (ar.size ?? 'normal') === (old.size ?? 'normal')) shared.size = s.size ?? 'normal'
  if (old && ar.order === old.order) shared.order = s.order
  if (empty(ar.image)) shared.image = await v.image(s.image)
  else await giveSlot(v, ar.image, s.image.slot, old ? { from: old.imageAlt, to: s.image.alt } : undefined)
  const lists: [string, unknown[]][] = [
    ['highlights', s.highlights.map((text) => ({ text }))],
    ['deliverables', s.deliverables],
    ['steps', s.steps],
    ['examples', s.examples],
    ['faqs', s.faqs],
  ]
  if (empty(ar.gallery)) {
    const rows = []
    for (const g of s.gallery) rows.push({ image: await v.image(g), caption: g.caption })
    lists.push(['gallery', rows])
  }
  for (const [key, rows] of lists) {
    if (!empty(ar[key])) continue
    data.ar[key] = pick(rows, 'ar')
    data.en[key] = pick(rows, 'en')
  }
  await v.payload.update({ collection: 'services', id: ar.id, locale: 'ar', data: { ...shared, ...data.ar } as never, depth: 0 })
  const saved = await v.payload.findByID({ collection: 'services', id: ar.id, locale: 'ar', depth: 0 })
  await v.payload.update({ collection: 'services', id: ar.id, locale: 'en', data: withIds(saved, data.en) as never, depth: 0 })
}

const upgradeServices = async (v: V4) => {
  const load = async (locale: Locale) => (await v.payload.find({ collection: 'services', locale, depth: 0, pagination: false, sort: 'order' })).docs as unknown as DocRow[]
  const arDocs = await load('ar')
  const enById = new Map((await load('en')).map((d) => [d.id, d]))
  const slugOf = (d: DocRow) => (typeof d.slug === 'string' ? d.slug : '')
  const taken = new Set(arDocs.map(slugOf).filter(Boolean))
  const done = new Set<string>()
  const rest: DocRow[] = []
  let updated = 0
  for (const ar of arDocs) {
    const en = enById.get(ar.id) ?? {}
    const slug = slugOf(ar)
    const old = slug
      ? oldServices.find((o) => o.slug === slug && isOld(v, ar, en, o))
      : oldServices.find((o) => !taken.has(o.slug) && isOld(v, ar, en, o))
    const target = services4.find((s) => s.slug === (slug || old?.slug))
    if (!target) {
      if (!slug) rest.push(ar)
      continue
    }
    taken.add(target.slug)
    done.add(target.slug)
    await fillService(v, ar, en, target, old)
    updated++
  }
  // Services an editor added get a page address from their English name.
  for (const ar of rest) {
    const base = slugify(String(enById.get(ar.id)?.title ?? '')) || `service-${ar.id}`
    let slug = base
    for (let i = 2; taken.has(slug); i++) slug = `${base}-${i}`
    taken.add(slug)
    await v.payload.update({ collection: 'services', id: ar.id, data: { slug }, depth: 0 })
    updated++
  }
  // The new services, except those that replace an old one the editor deleted or rewrote.
  let created = 0
  for (const s of services4) {
    if (done.has(s.slug) || taken.has(s.slug) || oldServices.some((o) => o.slug === s.slug)) continue
    await createBilingual(v.payload, 'services', await serviceData(s, v.image))
    created++
  }
  return { created, updated }
}

/** Codes for the temporary pictures seeded before codes existed, in the order the site shows them. */
const assignSlots = async (v: V4) => {
  const sectors = await v.payload.find({ collection: 'sectors', depth: 0, pagination: false, sort: 'order' })
  for (const [i, doc] of sectors.docs.entries()) await giveSlot(v, doc.image, existingSlots.sectors[i] ?? `T${pad(i + 1)}`)
  const useCases = await v.payload.find({ collection: 'use-cases', depth: 0, pagination: false, sort: 'order' })
  for (const [i, doc] of useCases.docs.entries()) await giveSlot(v, doc.image, existingSlots.useCases[i] ?? `U${pad(i + 1)}`)
  const home = await v.payload.findGlobal({ slug: 'homepage', depth: 0 })
  for (const b of (home.sections ?? []) as Row[]) {
    if (b.blockType === 'hero') await giveSlot(v, b.image, existingSlots.heroPhoto)
    if (b.blockType === 'whyUs') await giveSlot(v, b.image, existingSlots.founder)
  }
  const about = await v.payload.find({ collection: 'pages', where: { slug: { equals: 'about' } }, depth: 0, limit: 1 })
  await giveSlot(v, about.docs[0]?.heroImage, existingSlots.founder)
}

const upgradeHomepageV4 = async (v: V4) => {
  const ar = await v.payload.findGlobal({ slug: 'homepage', locale: 'ar', depth: 0 })
  const en = await v.payload.findGlobal({ slug: 'homepage', locale: 'en', depth: 0 })
  const arSections = (ar.sections ?? []) as Row[]
  const enSections = (en.sections ?? []) as Row[]
  const enById = new Map(enSections.map((b) => [b.id, b]))

  // Fields shared by both languages are decided once, from the Arabic page.
  const hero = arSections.find((b) => b.blockType === 'hero')
  const toOrbit = !!hero && hero.headline === heroV2.headline.ar && (empty(hero.visual) || hero.visual === 'console')
  const art = toOrbit ? await v.image(heroArt) : undefined
  const photo = typeof hero?.image === 'number' ? hero.image : undefined
  const addPeople = toOrbit && photo !== undefined && !arSections.some((b) => b.anchorId === 'people' || (b.blockType === 'imageText' && b.image === photo))
  const services = arSections.find((b) => b.blockType === 'services')
  const servicesUntouched = !!services && servicesSection.titleFrom.some((f) => f.ar === services.title)
  const cta = arSections.find((b) => b.blockType === 'cta')
  const ctaImage = cta && empty(cta.image) ? await v.cta() : undefined
  const statsItems = new Set<unknown>()
  for (const b of arSections) {
    if (b.blockType !== 'stats') continue
    const enItems = (enById.get(b.id)?.items ?? []) as Row[]
    for (const item of (b.items ?? []) as Row[]) {
      const enItem = enItems.find((i) => i.id === item.id)
      if (item.value === '4' && item.label === statsServicesItem.from.ar && enItem?.label === statsServicesItem.from.en) statsItems.add(item.id)
    }
  }

  const apply = (sections: Row[], locale: Locale): Row[] => {
    const out = sections.map((block) => {
      const b: Row = { ...block }
      if (toOrbit && b.id === hero?.id) {
        b.visual = 'orbit'
        b.art = art
        b.orbitTags = pick(orbitTags, locale)
      }
      if (b.blockType === 'hero' && b.subheadline === heroSubheadline.from[locale]) b.subheadline = heroSubheadline.to[locale]
      if (b.blockType === 'services') {
        if (servicesSection.titleFrom.some((f) => f[locale] === b.title)) b.title = servicesSection.title[locale]
        if (b.intro === servicesSection.introFrom[locale]) b.intro = servicesSection.intro[locale]
        if (servicesUntouched && b.layout === 'tabs') b.layout = 'grid'
      }
      if (b.blockType === 'stats' && Array.isArray(b.items)) {
        b.items = (b.items as Row[]).map((item) =>
          statsItems.has(item.id) ? { ...item, value: statsServicesItem.to.value, label: statsServicesItem.to.label[locale] } : item,
        )
      }
      if (b.blockType === 'whyUs' && Array.isArray(b.points)) {
        b.points = (b.points as Row[]).map((p) => (p.description === whyUsRealProjects.from[locale] ? { ...p, description: whyUsRealProjects.to[locale] } : p))
      }
      if (ctaImage !== undefined && b.id === cta?.id) b.image = ctaImage
      return b
    })
    if (addPeople) {
      const at = ['stats', 'problem', 'logoStrip', 'hero'].map((type) => out.findIndex((b) => b.blockType === type)).find((i) => i >= 0) ?? 0
      out.splice(at + 1, 0, pick(peopleSection(photo!), locale) as Row)
    }
    return out
  }
  const seo = (doc: unknown, locale: Locale) => {
    const current = ((doc as Row).seo ?? {}) as Row
    return current.metaDescription === metaDescription.from[locale] ? { seo: { ...current, metaDescription: metaDescription.to[locale] } } : {}
  }

  await v.payload.updateGlobal({ slug: 'homepage', locale: 'ar', data: { sections: apply(arSections, 'ar'), ...seo(ar, 'ar') } as never, depth: 0 })
  const saved = await v.payload.findGlobal({ slug: 'homepage', locale: 'ar', depth: 0 })
  await v.payload.updateGlobal({
    slug: 'homepage',
    locale: 'en',
    data: { sections: withIds(saved.sections, apply(enSections, 'en')), ...seo(en, 'en') } as never,
    depth: 0,
  })
  return { orbit: toOrbit, people: addPeople }
}

const addServicesPage = async (v: V4) => {
  const existing = await v.payload.count({ collection: 'pages', where: { slug: { equals: 'services' } } })
  if (existing.totalDocs > 0) return false
  await createBilingual(v.payload, 'pages', servicesPage(await v.image(servicesPageArt), await v.cta()))
  return true
}

const upgradeSettingsV4 = async (v: V4) => {
  const docs: Record<Locale, Row> = {
    ar: (await v.payload.findGlobal({ slug: 'site-settings', locale: 'ar', depth: 0 })) as unknown as Row,
    en: (await v.payload.findGlobal({ slug: 'site-settings', locale: 'en', depth: 0 })) as unknown as Row,
  }
  const data: Record<Locale, Row> = { ar: {}, en: {} }

  // The menu's "Services" link opens the services page instead of the homepage section (the address is shared by both languages).
  const nav = (docs.ar.navLinks ?? []) as Row[]
  const navAt = nav.findIndex((l) => l.href === navServices.from && l.label === navServices.label.ar)
  if (navAt >= 0) data.ar.navLinks = nav.map((l, i) => (i === navAt ? { ...l, href: navServices.to } : l))

  // The footer's Services column, while it still lists the four old services.
  const seeded = settingsV2.footerColumns[0]!
  const sameColumn = (c: Row | undefined, locale: Locale) => {
    const links = (c?.links ?? []) as Row[]
    return (
      c?.title === seeded.title[locale] &&
      links.length === seeded.links.length &&
      links.every((l, i) => l.label === seeded.links[i]!.label[locale] && l.href === seeded.links[i]!.href)
    )
  }
  const columns = { ar: (docs.ar.footerColumns ?? []) as Row[], en: (docs.en.footerColumns ?? []) as Row[] }
  const colAt = columns.ar.findIndex((c) => sameColumn(c, 'ar'))
  if (colAt >= 0 && sameColumn(columns.en[colAt], 'en')) {
    for (const locale of ['ar', 'en'] as const) {
      data[locale].footerColumns = columns[locale].map((c, i) => (i === colAt ? { ...c, links: pick(footerServicesColumn.links, locale) } : c))
    }
  }

  for (const locale of ['ar', 'en'] as const) {
    if (docs[locale].footerText === footerText.from[locale]) data[locale].footerText = footerText.to[locale]
    if (docs[locale].metaDescription === metaDescription.from[locale]) data[locale].metaDescription = metaDescription.to[locale]
  }

  if (Object.keys(data.ar).length) await v.payload.updateGlobal({ slug: 'site-settings', locale: 'ar', data: data.ar as never, depth: 0 })
  if (Object.keys(data.en).length) {
    const saved = await v.payload.findGlobal({ slug: 'site-settings', locale: 'ar', depth: 0 })
    await v.payload.updateGlobal({ slug: 'site-settings', locale: 'en', data: withIds(saved, data.en) as never, depth: 0 })
  }
}

/** Version 4: ten services with their own pages, the services page, the floating-services hero and a code for every temporary picture. */
const upgradeV4 = async (payload: Payload) => {
  const find = (locale: Locale) => payload.find({ collection: 'media', locale, depth: 0, pagination: false, where: { isPlaceholder: { equals: true } } })
  const [ar, en] = await Promise.all([find('ar'), find('en')])
  let variant = 100
  let ctaId: number | undefined
  // Pictures drawn here are already current: the redraw that follows leaves them alone.
  const fresh = new Set<number>()
  const image = async (spec: ImageSlot) => {
    const id = await createPlaceholder(payload, spec, variant++)
    fresh.add(id)
    return id
  }
  const v: V4 = {
    payload,
    placeholders: new Map(ar.docs.map((d) => [d.id, d as MediaDoc])),
    altEn: new Map(en.docs.map((d) => [d.id, d.alt ?? ''])),
    image,
    cta: async () => (ctaId ??= await image(ctaArt)),
  }
  const services = await upgradeServices(v)
  await assignSlots(v)
  const home = await upgradeHomepageV4(v)
  const page = await addServicesPage(v)
  await upgradeSettingsV4(v)
  payload.logger.info(
    `Version 4: ${services.created} services added, ${services.updated} updated` +
      (page ? ', services page added' : '') +
      (home.orbit ? ', hero now shows the services around a picture' : '') +
      (home.people ? ', people photo moved to its own section' : '') +
      '.',
  )
  return fresh
}

/** The label each picture code is drawn from, so a temporary picture keeps its drawing whatever its file is called. */
const slotLabels = new Map([...services4.flatMap((s) => [s.image, ...s.gallery]), heroArt, servicesPageArt, ctaArt].map((s) => [s.slot, s.label]))

const redrawPlaceholders = async (payload: Payload, skip: Set<number>) => {
  const res = await payload.find({ collection: 'media', where: { isPlaceholder: { equals: true } }, depth: 0, pagination: false })
  let variant = 0
  let count = 0
  for (const doc of res.docs) {
    // Only the files the seed drew; anything else ticked as a placeholder is left alone.
    if (skip.has(doc.id) || !doc.filename?.startsWith('placeholder-')) continue
    const label = (doc.slot && slotLabels.get(doc.slot)) || labelFromFilename(doc.filename)
    const size = doc.width && doc.height ? { width: doc.width, height: doc.height } : {}
    const data = await placeholderPNG(label, { ...size, variant: variant++ })
    await payload.update({
      collection: 'media',
      id: doc.id,
      data: {},
      file: { data, mimetype: 'image/png', name: placeholderName(label, doc.slot), size: data.length },
      context: { placeholder: true },
      depth: 0,
    })
    count++
  }
  return count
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
  skipFieldChecks(payload)
  if (version < 2) {
    await upgradeHomepage(payload)
    await upgradeSettings(payload)
    payload.logger.info('Version 2: new sections and empty fields filled.')
  }
  if (version < 3) {
    const added = await addHeroPhoto(payload)
    payload.logger.info(added ? 'Version 3: temporary people photo added to the hero.' : 'Version 3: the hero already has a picture.')
  }
  const fresh = version < 4 ? await upgradeV4(payload) : new Set<number>()
  if (version < 5) payload.logger.info('Version 5: daytime design, the temporary pictures are redrawn in light colours.')
  if (version < 6) {
    const hidden = await hideLiveDemo(payload)
    payload.logger.info(hidden ? 'Version 6: the live demo is hidden (untick "Hide this section" to show it again).' : 'Version 6: the live demo was already hidden.')
  }
  if (version < 7) {
    const cleared = await resetDashboardLanguage(payload)
    payload.logger.info(`Version 7: the dashboard opens texts in English first (${cleared} saved dashboard language choice${cleared === 1 ? '' : 's'} cleared).`)
  }
  if (version < 8) await upgradeV8(payload)
  if (version < 9) await upgradeV9(payload)
  if (version < 10) await upgradeV10(payload)
  if (version < 11) await upgradeV11(payload)
  if (version < 12) await upgradeV12(payload)
  // The drawings last changed for the light design (version 5), so a site that has it keeps its files: a
  // redraw deletes the old ones, and the pages the live site keeps go on asking for them for a while. After
  // a change in placeholders.ts, raise this number to the version that brings the new drawings.
  const redrawn = version < 5 ? await redrawPlaceholders(payload, fresh) : 0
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
