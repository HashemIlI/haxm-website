/**
 * Content version 12 (December 2026): titles and descriptions made for search engines.
 *
 * - The homepage and the site's default search texts say that HAXM.AI is an AI company and name Saudi
 *   Arabia: people search for a company, and the old title named only its field.
 * - About's title says what the company does, not only "About us".
 * - Each of the ten services gets a title and a description in the words people search for, and Privacy
 *   gets a description. Until now these fields were empty, so the results showed the service's name and
 *   the summary on its card.
 *
 * As in version 9, a text an editor changed stays as it is; the empty fields are filled only where the
 * service still has its seeded name, since the texts would not suit a service that was turned into another.
 *
 * The texts of the services and Privacy stand here and not in services.ts and content.ts, because v8.ts
 * compares those files with v7.ts and stops at a field that only one of them has. The seed fills them
 * from here too (fillSearchTexts).
 */
import type { Payload } from 'payload'

import { type Locale } from './bilingual'
import { services as seededServices } from './services'
import { type Bi, t } from './v2'
import { rewriteDocs, rewriteGlobal } from './v8'
import { type Change, swapsFor } from './v9'

/** What the homepage and Site settings said before, and the search texts that replace them. */
const siteTexts: Change[] = [
  [
    'metaTitle',
    t('هاكزم HAXM.AI · الذكاء الاصطناعي للأعمال في الرياض ومكة وجدة', 'HAXM.AI · Enterprise AI in Riyadh, Makkah and Jeddah'),
    t('هاكزم HAXM.AI · شركة ذكاء اصطناعي تخدم الرياض ومكة وجدة', 'HAXM.AI · AI company serving Riyadh, Makkah and Jeddah'),
  ],
  [
    'metaDescription',
    t(
      'هاكزم شركة حلول ذكاء اصطناعي للأعمال: وكلاء لخدمة العملاء، ومساعدات معرفة، وأتمتة للمستندات والعمليات، وتحليلات وتنبؤ، بالعربية أولًا في الرياض ومكة المكرمة وجدة.',
      'HAXM.AI delivers Arabic-first AI for business in Riyadh, Makkah and Jeddah: customer service agents, knowledge assistants, automation, analytics and private AI.',
    ),
    t(
      'هاكزم شركة حلول ذكاء اصطناعي للأعمال في السعودية: وكلاء لخدمة العملاء، ومساعدات معرفة، وأتمتة، وتحليلات وتنبؤ، بالعربية أولًا في الرياض ومكة المكرمة وجدة.',
      'HAXM.AI delivers Arabic-first AI for business in Saudi Arabia: AI agents, knowledge assistants, automation and analytics, in Riyadh, Makkah and Jeddah.',
    ),
  ],
]
const siteSettingsTexts: Change[] = siteTexts
const homepageTexts: Change[] = siteTexts.map(([path, from, to]) => [`seo.${path}`, from, to])

const about: Change[] = [
  ['seo.metaTitle', t('من نحن', 'About us'), t('من نحن: ذكاء اصطناعي للأعمال بالعربية أولًا', 'About us: Arabic-first AI for business')],
]

/** Titles and descriptions for the ten services, by slug: what each one offers, in the words people search for. */
const serviceTexts: Record<string, { title: Bi; description: Bi }> = {
  'customer-service-agents': {
    title: t('وكيل ذكاء اصطناعي لخدمة العملاء عبر واتساب', 'Arabic AI customer service agents for WhatsApp'),
    description: t(
      'وكلاء ذكاء اصطناعي يجيبون عملاءك باللهجة السعودية عبر واتساب والموقع والهاتف على مدار الساعة، من مصادرك المعتمدة، مع تحويل الحالات المعقدة إلى فريقك.',
      'AI agents that answer your customers in Saudi dialect on WhatsApp, your website and the phone, from your approved content, and hand complex cases to your team.',
    ),
  },
  'knowledge-assistant': {
    title: t('مساعد المعرفة المؤسسية بالذكاء الاصطناعي', 'Enterprise AI knowledge assistant in Arabic'),
    description: t(
      'مساعد يجيب موظفيك بالعربية والإنجليزية من سياسات المؤسسة وعقودها وأدلتها، مع ذكر الملف والصفحة والالتزام بصلاحيات كل موظف، ويمكن تشغيله على خوادمك.',
      'An assistant that answers employees from your policies, contracts and guides in Arabic and English, cites the file and page, and respects access rights.',
    ),
  },
  'document-automation': {
    title: t('أتمتة المستندات والفواتير بالذكاء الاصطناعي', 'Arabic document and invoice automation with AI'),
    description: t(
      'استخراج بيانات الفواتير والعقود والنماذج العربية والإنجليزية آليًا، والتحقق منها، وإرسالها إلى النظام المحاسبي أو ERP، مع مراجعة بشرية عند الحاجة.',
      'Extract data from Arabic and English invoices, contracts and forms, check it and send it to your accounting or ERP system, with human review where needed.',
    ),
  },
  'workflow-agents': {
    title: t('أتمتة العمليات وسير العمل بالذكاء الاصطناعي', 'AI workflow and business process automation'),
    description: t(
      'نؤتمت الأعمال المتكررة بين البريد وأنظمة المبيعات والمحاسبة وجداول البيانات: وكلاء يقرؤون الطلبات ويحدّثون الأنظمة، وتبقى القرارات المهمة بيد موظفيك.',
      'Automate recurring work across email, CRM, accounting and spreadsheets. AI agents read requests and update your systems, and your staff approve what matters.',
    ),
  },
  'data-analytics': {
    title: t('تحليل البيانات ولوحات Power BI بالذكاء الاصطناعي', 'AI data analytics and Power BI dashboards'),
    description: t(
      'نوحّد بيانات أنظمتك وملفات Excel في لوحات معلومات Power BI أو لوحات مخصصة تُحدَّث تلقائيًا، ثم تسأل بياناتك بالعربية وتحصل على الإجابة بالأرقام.',
      'Unify data from your systems and Excel files in Power BI or custom dashboards that refresh automatically, then ask questions in Arabic and get the figures.',
    ),
  },
  'voice-of-customer': {
    title: t('تحليل مكالمات مركز الاتصال بالذكاء الاصطناعي', 'Arabic call centre analytics and transcription'),
    description: t(
      'تفريغ المكالمات العربية باللهجات السعودية والخليجية والمصرية، وتحليل أسباب الشكاوى ومستوى الرضا وجودة الخدمة، مع دليل من المكالمة نفسها لكل نتيجة.',
      'Transcribe Arabic calls in Saudi, Gulf and Egyptian dialects, and see why customers complain, how satisfied they are and whether service steps were followed.',
    ),
  },
  forecasting: {
    title: t('التنبؤ بالطلب والمبيعات بالذكاء الاصطناعي', 'AI demand forecasting for sales and inventory'),
    description: t(
      'توقّع الطلب والمبيعات واحتياج المخزون لكل فرع ومنتج، مع مراعاة مواسم رمضان والحج والأعياد والعروض، وتفسير واضح لكل توقع، والقرار النهائي لك.',
      'Forecast demand, sales and stock by branch and product, with seasons such as Ramadan, Hajj and Eid built in, and see the reason behind every forecast.',
    ),
  },
  'risk-compliance': {
    title: t('كشف الاحتيال وإدارة المخاطر بالذكاء الاصطناعي', 'AI fraud detection, risk and compliance'),
    description: t(
      'نراقب المعاملات والمطالبات فور حدوثها ونرصد الأنماط غير المعتادة مع تفسير كل تنبيه، ونقارن العقود والسياسات بالمتطلبات التنظيمية لتحديد الفجوات.',
      'Monitor transactions, claims and contracts as they occur, flag unusual patterns with the reason for every alert, and find the gaps in contracts and policies.',
    ),
  },
  'computer-vision': {
    title: t('الرؤية الحاسوبية للمصانع والمواقع والمتاجر', 'Computer vision for factories, sites and retail'),
    description: t(
      'استفد من كاميراتك الحالية في فحص المنتجات وعدّ الزوار والمخزون والتحقق من معدات السلامة وقراءة العدادات واللوحات، مع تنبيهات فورية ومعالجة داخل موقعك.',
      'Use your existing cameras to inspect products, count visitors and stock, check safety equipment and read meters and plates, with instant on-site alerts.',
    ),
  },
  'private-ai': {
    title: t('نماذج ذكاء اصطناعي خاصة على خوادمك داخل المملكة', 'On-premises private AI and LLMs in Saudi Arabia'),
    description: t(
      'تشغيل النماذج اللغوية المفتوحة مثل LLaMA وQwen على خوادمك أو في سحابة داخل المملكة، مع تكييفها مع بياناتك وضبط الصلاحيات والمراقبة، وتبقى بياناتك لديك.',
      'Run open models such as LLaMA and Qwen on your own servers or a cloud inside Saudi Arabia, adapted to your data, with access control and monitoring.',
    ),
  },
}

const privacyDescription = t(
  'البيانات التي تجمعها هاكزم عبر هذا الموقع، وكيف تُستخدم وتُحفظ، وكيف تطلب حذف بياناتك أو الاستفسار عنها.',
  'What information HAXM.AI collects through this site, how it is used, and how to ask for your data to be deleted or to enquire about it.',
)

const empty = (v: unknown) => v === undefined || v === null || v === ''

/** The names of the services as seeded, by slug. */
const seededNames = new Map(seededServices.map((s) => [s.slug, s.title]))

/** Fills the empty search texts of the services that still have their seeded name, and of Privacy. */
export const fillSearchTexts = async (payload: Payload) => {
  const locales: Locale[] = ['ar', 'en']
  const services = new Set<number | string>()
  for (const locale of locales) {
    const docs = (await payload.find({ collection: 'services', locale, depth: 0, pagination: false })).docs
    for (const doc of docs) {
      const texts = doc.slug ? serviceTexts[doc.slug] : undefined
      if (!texts || doc.title !== seededNames.get(doc.slug as string)?.[locale]) continue
      const seo = (doc.seo ?? {}) as { metaTitle?: string | null; metaDescription?: string | null }
      const patch: { metaTitle?: string; metaDescription?: string } = {}
      if (empty(seo.metaTitle)) patch.metaTitle = texts.title[locale]
      if (empty(seo.metaDescription)) patch.metaDescription = texts.description[locale]
      if (!Object.keys(patch).length) continue
      await payload.update({ collection: 'services', id: doc.id, locale, data: { seo: { ...seo, ...patch } } as never, depth: 0 })
      services.add(doc.id)
    }
  }
  let privacy = false
  for (const locale of locales) {
    const page = (await payload.find({ collection: 'pages', locale, depth: 0, pagination: false, where: { slug: { equals: 'privacy' } } })).docs[0]
    if (!page) continue
    const seo = (page.seo ?? {}) as { metaDescription?: string | null }
    if (!empty(seo.metaDescription)) continue
    await payload.update({ collection: 'pages', id: page.id, locale, data: { seo: { ...seo, metaDescription: privacyDescription[locale] } } as never, depth: 0 })
    privacy = true
  }
  return { services: services.size, privacy }
}

export const upgradeV12 = async (payload: Payload) => {
  const onSettings = swapsFor(siteSettingsTexts)
  const onHomepage = swapsFor(homepageTexts)
  const onAbout = swapsFor(about)
  const settingsChanged = await rewriteGlobal(payload, 'site-settings', onSettings)
  const homepageChanged = await rewriteGlobal(payload, 'homepage', onHomepage)
  const aboutChanged = await rewriteDocs(payload, 'pages', (d) => (d.slug === 'about' ? onAbout : undefined))
  const { services, privacy } = await fillSearchTexts(payload)

  const done = [
    (settingsChanged || homepageChanged) && 'homepage and default search texts',
    aboutChanged && 'About title',
    services && `${services} service${services === 1 ? '' : 's'}`,
    privacy && 'Privacy page',
  ].filter(Boolean)
  payload.logger.info(
    done.length
      ? `Version 12: search titles and descriptions for ${done.join(', ')}. Texts an editor changed are left as they were.`
      : 'Version 12: search titles and descriptions were already set.',
  )
}
