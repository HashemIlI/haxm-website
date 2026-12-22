/**
 * Content version 9 (December 2026): two small changes of wording, after reading how other companies
 * in Saudi Arabia describe the same work.
 *
 * - The approach says that the criteria of success are agreed in the first stage, and that the results
 *   are measured against them in the last one.
 * - In Arabic the cities are «مناطق الخدمة», because «نطاق الخدمة» is the usual name for what a service
 *   includes. The label beside the forms is a built-in text (src/lib/i18n.ts), so it needs no step.
 *
 * As in version 8, a text changes only where it is still exactly as seeded, in each language on its own.
 */
import type { Payload } from 'payload'

import { type Bi, t } from './v2'
import { rewriteDocs, rewriteGlobal, type Swaps, textKey } from './v8'

/** Where a text sits, what version 8 wrote there and what it says now. */
export type Change = [path: string, from: Bi, to: Bi]

const homepage: Change[] = [
  [
    'sections.howWeWork.steps.description',
    t(
      'نناقش احتياجك، ونراجع بياناتك وطريقة العمل الحالية.',
      'We discuss your needs and review your data and current processes.',
    ),
    t(
      'نناقش احتياجك، ونراجع بياناتك وطريقة العمل الحالية، ونتفق على معايير النجاح.',
      'We discuss your needs, review your data and current processes, and agree on success criteria.',
    ),
  ],
  [
    'sections.howWeWork.steps.description',
    t(
      'نتابع النتائج معك، ونطوّر الحل بناءً عليها.',
      'We track the results with you and improve the solution accordingly.',
    ),
    t(
      'نقيس النتائج وفق المعايير المتفق عليها، ونواصل تطوير الحل.',
      'We measure the results against the agreed criteria and continue to improve the solution.',
    ),
  ],
  [
    'sections.stats.items.label',
    t('نطاق خدماتنا: الرياض ومكة المكرمة وجدة', 'Our service area: Riyadh, Makkah and Jeddah'),
    t('نقدّم فيها خدماتنا: الرياض ومكة المكرمة وجدة', 'Our service area: Riyadh, Makkah and Jeddah'),
  ],
]

const about: Change[] = [
  [
    'content.root.children.children.text',
    t('نطاق خدماتنا', 'Service area'),
    t('مناطق الخدمة', 'Service area'),
  ],
]

export const swapsFor = (changes: Change[]): Swaps => ({
  ar: new Map(changes.map(([path, from, to]) => [textKey(path, from.ar), to.ar])),
  en: new Map(changes.map(([path, from, to]) => [textKey(path, from.en), to.en])),
})

export const upgradeV9 = async (payload: Payload) => {
  const [onHomepage, onAbout] = [swapsFor(homepage), swapsFor(about)]
  const done = [
    (await rewriteGlobal(payload, 'homepage', onHomepage)) && 'homepage',
    (await rewriteDocs(payload, 'pages', (d) => (d.slug === 'about' ? onAbout : undefined))) > 0 && 'About page',
  ].filter(Boolean)
  payload.logger.info(
    done.length
      ? `Version 9: new wording in ${done.join(' and ')}. Texts an editor changed are left as they were.`
      : 'Version 9: no seeded text is left to reword.',
  )
}
