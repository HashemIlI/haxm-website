/**
 * Content version 8 (December 2026, the owner's request): a more professional wording in both
 * languages, and Riyadh, Makkah and Jeddah as the cities the company serves.
 *
 * The step reads the copy as version 7 seeded it (v7.ts) next to the current copy (content.ts,
 * services.ts), field by field, and gives a site the new wording only where a text is still exactly
 * as seeded, in each language on its own. A text an editor changed stays as it is, and so do the
 * order of the sections and any row, section, service or page an editor added.
 *
 * Everything is compared before anything is written: a field that is in only one of the two files,
 * or a list with another number of rows, stops the step with a message that names it.
 */
import type { Payload } from 'payload'

import { createBilingual, type Locale } from './bilingual'
import { content } from './content'
import { doc, h, p, ul } from './lexical'
import type { PlaceholderSpec } from './media'
import { type Bi, t } from './v2'
import { art } from './v4'
import { contentV7 } from './v7'

type Row = Record<string, unknown> & { id?: string; blockType?: string }
type Doc = Record<string, unknown> & { id: number; slug?: string | null }
type RichText = ReturnType<typeof doc>
/** For each language, what every seeded text becomes. The key is where the text sits and what it said. */
export type Swaps = Record<Locale, Map<string, string>>

const locales: Locale[] = ['ar', 'en']
const isBi = (v: unknown): v is Bi => typeof v === 'object' && v !== null && (v as Bi).__bi === true
const isObject = (v: unknown): v is Row => typeof v === 'object' && v !== null && !Array.isArray(v)
const empty = (v: unknown) => v === undefined || v === null || v === ''

/** Where a text sits, without row numbers (an editor may have moved or added rows) but with the section's type. */
const inField = (path: string, key: string) => (path ? `${path}.${key}` : key)
const inRow = (path: string, row: unknown) => (isObject(row) && row.blockType ? `${path}.${row.blockType}` : path)
export const textKey = (path: string, text: string) => `${path}\n${text}`

const pair = (before: unknown, after: unknown, path: string, out: Swaps): void => {
  if (isBi(before) && isBi(after)) {
    for (const locale of locales) {
      const [from, to] = [before[locale] as unknown, after[locale]]
      if (typeof from !== 'string') continue // Rich text is replaced whole (see rewritePages).
      const key = textKey(path, from)
      if ((out[locale].get(key) ?? to) !== to) throw new Error(`Version 8: "${from}" (${path}) has two new wordings.`)
      out[locale].set(key, to)
    }
  } else if (Array.isArray(before) && Array.isArray(after) && before.length === after.length) {
    after.forEach((row, i) => pair(before[i], row, inRow(path, row), out))
  } else if (isObject(before) && isObject(after)) {
    for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) pair(before[key], after[key], inField(path, key), out)
  } else if (before !== after) {
    throw new Error(`Version 8: ${path} does not match between v7.ts and content.ts.`)
  }
}

const swapsFor = (before: unknown, after: unknown): Swaps => {
  const out: Swaps = { ar: new Map(), en: new Map() }
  pair(before, after, '', out)
  return out
}

/** The same value with every unchanged seeded text in its new wording. */
const reword = (value: unknown, path: string, texts: Map<string, string>): unknown => {
  if (typeof value === 'string') return texts.get(textKey(path, value)) ?? value
  if (Array.isArray(value)) return value.map((row) => reword(row, inRow(path, row), texts))
  if (isObject(value)) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, reword(v, inField(path, k), texts)]))
  return value
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

/** The fields of a saved document whose texts change, ready to save back in the same language. */
const reworded = (saved: object, texts: Map<string, string>) => {
  const data: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(saved)) {
    const next = reword(value, key, texts)
    if (!same(next, value)) data[key] = next
  }
  return data
}

/** A version of the copy, and the pictures it asks for by code (nothing is drawn). */
const read = async (build: typeof content | typeof contentV7) => {
  const pictures = new Map<string, PlaceholderSpec>()
  const copy = await build(async (spec) => {
    if (spec.slot) pictures.set(spec.slot, spec)
    return 0
  })
  return { ...copy, pictures }
}
type Copy = Awaited<ReturnType<typeof read>>

const section = (copy: Copy, type: string) => (copy.homepage.sections as Row[]).find((s) => s.blockType === type)!

const bySlug = <T extends { slug: string }>(before: T[], after: { slug: string }[]) =>
  new Map(before.map((b) => [b.slug, swapsFor(b, after.find((a) => a.slug === b.slug))]))

/** Both languages of every document of a collection. */
const findBoth = async (payload: Payload, collection: 'services' | 'sectors' | 'use-cases' | 'faqs' | 'pages' | 'media') => {
  const find = async (locale: Locale) =>
    (await payload.find({ collection, locale, depth: 0, pagination: false })).docs as unknown as Doc[]
  return { ar: await find('ar'), en: await find('en') }
}

export const rewriteDocs = async (
  payload: Payload,
  collection: 'services' | 'sectors' | 'use-cases' | 'faqs' | 'pages',
  swapsOf: (d: Doc) => Swaps | undefined,
) => {
  const docs = await findBoth(payload, collection)
  const changed = new Set<number>()
  for (const locale of locales) {
    for (const d of docs[locale]) {
      const swaps = swapsOf(d)
      const data = swaps ? reworded(d, swaps[locale]) : {}
      if (!Object.keys(data).length) continue
      await payload.update({ collection, id: d.id, locale, data: data as never, depth: 0 })
      changed.add(d.id)
    }
  }
  return changed.size
}

/** The homepage without the two changes that are more than new wording (see rewriteHomepage). */
const homepageTexts = (copy: Copy) => ({
  ...copy.homepage,
  sections: (copy.homepage.sections as Row[]).map((s) => {
    if (s.blockType === 'useCases') return { ...s, intro: undefined }
    if (s.blockType === 'stats') return { ...s, items: (s.items as Row[]).slice(0, 3) }
    return s
  }),
})

/**
 * The homepage. Two changes are more than new wording: the use cases get an intro, and the fourth
 * number becomes the three cities. It was the reply time, which the contact section still promises.
 */
const rewriteHomepage = async (payload: Payload, swaps: Swaps, before: Copy, after: Copy) => {
  const fourth = (copy: Copy) => (section(copy, 'stats').items as { value: string; suffix: Bi; label: Bi }[])[3]!
  const [replyTime, cities] = [fourth(before), fourth(after)]
  const useCases = { title: section(before, 'useCases').title as Bi, intro: section(after, 'useCases').intro as Bi }

  const find = async (locale: Locale) => (await payload.findGlobal({ slug: 'homepage', locale, depth: 0 })) as unknown as Record<string, unknown>
  const saved = { ar: await find('ar'), en: await find('en') }
  const sectionsOf = (locale: Locale) => (saved[locale].sections ?? []) as Row[]

  // The number is shared by both languages, so it changes only where both still read as seeded.
  const stillReplyTime = (locale: Locale) =>
    sectionsOf(locale)
      .filter((s) => s.blockType === 'stats')
      .flatMap((s) => (s.items ?? []) as Row[])
      .filter((i) => i.value === replyTime.value && i.suffix === replyTime.suffix[locale] && i.label === replyTime.label[locale])
      .map((i) => i.id)
  const inEnglish = stillReplyTime('en')
  const toCities = new Set(stillReplyTime('ar').filter((id) => inEnglish.includes(id)))

  let changed = false
  for (const locale of locales) {
    const data = reworded(saved[locale], swaps[locale])
    const sections = ((data.sections ?? sectionsOf(locale)) as Row[]).map((s, i) => {
      if (s.blockType === 'stats' && Array.isArray(s.items)) {
        const items = (s.items as Row[]).map((item) =>
          toCities.has(item.id) ? { ...item, value: cities.value, suffix: cities.suffix[locale], label: cities.label[locale] } : item,
        )
        return { ...s, items }
      }
      const seededUseCases = s.blockType === 'useCases' && sectionsOf(locale)[i]?.title === useCases.title[locale]
      return seededUseCases && empty(s.intro) ? { ...s, intro: useCases.intro[locale] } : s
    })
    if (!same(sections, sectionsOf(locale))) data.sections = sections
    if (!Object.keys(data).length) continue
    await payload.updateGlobal({ slug: 'homepage', locale, data: data as never, depth: 0 })
    changed = true
  }
  return changed
}

export const rewriteGlobal = async (payload: Payload, slug: 'homepage' | 'site-settings', swaps: Swaps) => {
  const find = (locale: Locale) => payload.findGlobal({ slug, locale, depth: 0 })
  const saved = { ar: await find('ar'), en: await find('en') }
  let changed = false
  for (const locale of locales) {
    const data = reworded(saved[locale], swaps[locale])
    if (!Object.keys(data).length) continue
    await payload.updateGlobal({ slug, locale, data: data as never, depth: 0 })
    changed = true
  }
  return changed
}

/** The About text of the first seed. No later version changed it, so a site from that time still has it. */
const firstAbout = {
  ar: doc([
    p('هاكزم (HAXM.AI) شركة ذكاء اصطناعي للأعمال. نبني مساعدات ذكية وأتمتة ولوحات بيانات تناسب طريقة عمل كل شركة.'),
    h('ماذا نفعل'),
    ul(['مساعدات ذكية تجيب من ملفات الشركة', 'أتمتة المهام المتكررة', 'لوحات بيانات وتقارير موحدة', 'نماذج ذكاء اصطناعي مخصصة']),
    h('المؤسس'),
    p('اكتب هنا نبذة قصيرة عن المؤسس وخبرته، وأضف صورتك الحقيقية من لوحة التحكم.'),
  ]),
  en: doc([
    p('HAXM.AI is an AI company for businesses. We build AI assistants, automation and dashboards that fit how each company actually works.'),
    h('What we do'),
    ul(['AI assistants that answer from company files', 'Automation of repetitive work', 'Unified dashboards and reports', 'Custom AI models']),
    h('Founder'),
    p('Write a short founder bio here, and add your real photo from the dashboard.'),
  ]),
}

type LexicalNode = { type?: string; tag?: string; format?: unknown; text?: string; children?: LexicalNode[] }
/** What a reader sees of a rich text: its blocks, words and formatting, without the editor's own bookkeeping. */
const outline = (node: LexicalNode | undefined): unknown =>
  node && [node.type, node.tag ?? null, node.format || 0, node.text ?? null, (node.children ?? []).map(outline)]
const readsTheSame = (a: unknown, b: unknown) =>
  same(outline((a as { root?: LexicalNode } | null)?.root), outline((b as { root?: LexicalNode } | null)?.root))

const rewritePages = async (payload: Payload, swaps: Map<string, Swaps>, before: Copy, after: Copy) => {
  type Page = { slug: string; content?: Record<Locale, RichText> }
  const richText = new Map((after.pages as Page[]).map((page) => {
    const old = (before.pages as Page[]).find((b) => b.slug === page.slug)?.content
    return [page.slug, { to: page.content, seeded: [old, page.slug === 'about' ? firstAbout : undefined] }]
  }))
  const docs = await findBoth(payload, 'pages')
  const changed = new Set<number>()
  for (const locale of locales) {
    for (const page of docs[locale]) {
      const texts = swaps.get(page.slug ?? '')
      if (!texts) continue
      const data = reworded(page, texts[locale])
      const rich = richText.get(page.slug!)
      if (rich?.to && rich.seeded.some((s) => s && readsTheSame(s[locale], page.content))) data.content = rich.to[locale]
      if (!Object.keys(data).length) continue
      await payload.update({ collection: 'pages', id: page.id, locale, data: data as never, depth: 0 })
      changed.add(page.id)
    }
  }
  return changed.size
}

/** The question about the cities, after the others. A site whose questions were all deleted stays without any. */
const addFaqs = async (payload: Payload, added: Copy['faqs']) => {
  const docs = await findBoth(payload, 'faqs')
  if (!docs.ar.length) return 0
  let last = Math.max(...docs.ar.map((d) => Number(d.order) || 0))
  let count = 0
  for (const faq of added) {
    if (locales.some((locale) => docs[locale].some((d) => d.question === faq.question[locale]))) continue
    await createBilingual(payload, 'faqs', { ...faq, order: ++last })
    count++
  }
  return count
}

/** Pictures of people, as their prompts in docs/image-prompts.md describe them. */
const photoAlts: Record<string, Bi> = {
  H01: t('زميلان في مكتب مضيء يبتسمان أمام جهاز لوحي', 'Two colleagues in a bright office smiling at a tablet'),
  H02: t('مدرّبة تشرح أداة جديدة لزميلين على حاسوب محمول', 'A trainer showing two colleagues a new tool on a laptop'),
  F01: t(
    'مهندسة تشرح حلًا لصاحب عمل على حاسوب محمول، وعلى الطاولة قهوة عربية وتمر',
    'An engineer walking a business owner through a solution on a laptop, with Arabic coffee and dates on the table',
  ),
  P01: t('ورشة عمل لرسم خطوات العمل بأوراق لاصقة على جدار زجاجي', 'A workshop mapping a work process with sticky notes on a glass wall'),
  'S01-C': t('موظف خدمة عملاء يستلم المحادثة من الوكيل ويكمل مع العميل', 'A customer service employee taking over a conversation from the agent'),
  'S02-C': t('موظفة تجد الإجابة في ثوانٍ، وخلفها رفوف ملفات قديمة', 'An employee finding the answer in seconds, with shelves of old files behind her'),
  'S03-C': t('محاسب يراجع الفاتورة الوحيدة التي نبّه إليها النظام', 'An accountant reviewing the one invoice the system flagged'),
  'S04-C': t('مديرة توافق على طلب من جهازها اللوحي', 'A manager approving a request on her tablet'),
  'S05-C': t('مدير يكتب سؤالًا على حاسوبه ويرى الإجابة رسمًا بيانيًا', 'An executive typing a question and seeing the answer as a chart'),
  'S06-C': t('مشرف وموظفة يلاحظان اتجاهًا في آراء العملاء على الشاشة', 'A supervisor and an agent spotting a trend in customer feedback'),
  'S07-B': t('مدير سوبرماركت يتابع المخزون في موسم رمضان', 'A supermarket manager checking stock during Ramadan'),
  'S08-B': t('محللة مخاطر تراجع تنبيهًا واحدًا وسببه', 'A risk analyst reviewing one alert and its reason'),
  'S09-C': t('مفتشة جودة بجانب خط إنتاج، وكاميرا صغيرة تعمل داخل المصنع', 'A quality inspector beside a production line, with a small camera working on site'),
  'S10-B': t('مهندس تقنية يعمل بجانب خوادم الشركة', 'An IT engineer working beside the company’s own servers'),
  T01: t('موظفة في متجر تجهّز طلبًا إلكترونيًا للشحن', 'A shop employee packing an online order'),
  T02: t('مهندس في محطة معالجة مياه يتابع القراءات على جهاز لوحي', 'An engineer checking readings on a tablet at a water treatment plant'),
  T03: t('موظفة استقبال في عيادة تساعد مراجعًا مسنًّا في موعده', 'A clinic receptionist helping an elderly patient with his appointment'),
  T04: t('مدرّب يساعد متدرّبًا على حاسوب محمول في قاعة تدريب', 'An instructor helping a trainee on a laptop in a training room'),
  T05: t('مشرف مستودع يمسح طردًا بجهاز ماسح محمول', 'A warehouse supervisor scanning a parcel with a handheld scanner'),
  T06: t('محامية تراجع عقدًا مع عميل في مكتب أنيق', 'A lawyer going through a contract with a client'),
  U01: t('عميل في مقهى يبتسم لرد فوري وصله على هاتفه', 'A customer in a café smiling at an instant reply on his phone'),
  U02: t('مديرون في اجتماع يتابعون لوحة معلومات موحدة على شاشة كبيرة', 'Managers in a meeting looking at one dashboard on a large screen'),
  U03: t('مختصة جودة تراجع مكالمة عميل بسماعات الرأس', 'A quality specialist reviewing a customer call with headphones'),
}

/** The description of a finished picture: the photo's own, or the 3D picture's without "Temporary abstract picture:". */
const finishedAlt = (spec: PlaceholderSpec, locale: Locale) => {
  const photo = photoAlts[spec.slot ?? '']
  if (photo) return photo[locale]
  const text = spec.alt[locale].replace(art('', '')[locale], '')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** Pictures that still have their seeded description: the real one once a picture was uploaded, or the new temporary one. */
const describePictures = async (payload: Payload, before: Copy, after: Copy) => {
  const docs = await findBoth(payload, 'media')
  const changed = new Set<number>()
  for (const locale of locales) {
    for (const d of docs[locale]) {
      const slot = String(d.slot ?? '')
      const [old, now] = [before.pictures.get(slot), after.pictures.get(slot)]
      if (!old || !now || d.alt !== old.alt[locale]) continue
      const alt = d.isPlaceholder ? now.alt[locale] : finishedAlt(old, locale)
      if (alt === d.alt) continue
      await payload.update({ collection: 'media', id: d.id, locale, data: { alt }, depth: 0 })
      changed.add(d.id)
    }
  }
  return changed.size
}

const tally = (n: number, name: string) => n > 0 && `${n} ${name}${n === 1 ? '' : 's'}`

export const upgradeV8 = async (payload: Payload) => {
  const [before, after] = [await read(contentV7), await read(content)]
  const swaps = {
    settings: swapsFor(before.settings, after.settings),
    homepage: swapsFor(homepageTexts(before), homepageTexts(after)),
    services: bySlug(before.services, after.services),
    sectors: swapsFor(before.sectors, after.sectors),
    useCases: swapsFor(before.useCases, after.useCases),
    faqs: swapsFor(before.faqs, after.faqs.slice(0, before.faqs.length)),
    pages: bySlug(before.pages, after.pages),
  }

  const done = [
    (await rewriteGlobal(payload, 'site-settings', swaps.settings)) && 'site settings',
    (await rewriteHomepage(payload, swaps.homepage, before, after)) && 'homepage',
    tally(await rewriteDocs(payload, 'services', (d) => swaps.services.get(d.slug ?? '')), 'service'),
    tally(await rewriteDocs(payload, 'sectors', () => swaps.sectors), 'sector'),
    tally(await rewriteDocs(payload, 'use-cases', () => swaps.useCases), 'use case'),
    tally(await rewriteDocs(payload, 'faqs', () => swaps.faqs), 'question'),
    tally(await addFaqs(payload, after.faqs.slice(before.faqs.length)), 'new question'),
    tally(await rewritePages(payload, swaps.pages, before, after), 'page'),
    tally(await describePictures(payload, before, after), 'picture description'),
  ].filter(Boolean)
  payload.logger.info(
    done.length ? `Version 8: new wording in ${done.join(', ')}. Texts an editor changed are left as they were.` : 'Version 8: no seeded text is left to reword.',
  )
}
