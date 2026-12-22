/**
 * Content added with the second design (December 2026). Used by the seed for new
 * sites, and by upgrade.ts to bring an existing site up to date without touching
 * anything an editor has changed.
 */
export type Bi = { __bi: true; ar: string; en: string }
export const t = (ar: string, en: string): Bi => ({ __bi: true, ar, en })

/**
 * 2: second design (new sections, assistant window, footer columns).
 * 3: a temporary people photo behind the hero's assistant window, where the hero has no picture yet.
 * 4: service pages: ten services, the services page, the floating-services hero, picture codes (src/seed/v4.ts).
 * 5: daytime design: the temporary pictures are redrawn in light colours.
 * 6: the live demo is hidden for now, at the owner's request (December 2026); it is not deleted.
 * 7: the dashboard opens texts in English first (the owner's request, December 2026); the content is unchanged.
 * 8: a more professional wording, and a service area of Riyadh, Makkah and Jeddah (the owner's request,
 *    December 2026): src/seed/v8.ts. The texts in this file and in v4.ts are what the earlier versions
 *    wrote, and v8.ts still looks for them: the current copy is in content.ts and services.ts.
 * 9: two small changes of wording: criteria of success in the approach, and «مناطق الخدمة» for the service
 *    area in Arabic (src/seed/v9.ts).
 * 10: the company's number, for calls and for WhatsApp (src/seed/v10.ts).
 * 11: the privacy page without its draft notice, and with the phone, WhatsApp and the contact form in place
 *    of an email (src/seed/v11.ts).
 * 12: titles and descriptions made for search engines, on the homepage, About, the ten services and
 *    Privacy (src/seed/v12.ts).
 */
export const CONTENT_VERSION = 12

/** Version 3: the temporary photo of people at work behind the hero's assistant window. */
export const heroPhoto = {
  label: 'Hero photo people at work',
  alt: t(
    'صورة مؤقتة لأشخاص في بيئة عمل، تُستبدل بصورة حقيقية لفريقك أو لعملاء في مكتب',
    'Temporary picture of people at work, to be replaced with a real photo of your team or clients in an office',
  ),
  size: { width: 1000, height: 1200 },
}

export const heroV2 = {
  headline: t('ذكاء [مصمَّم] للأعمال', 'Intelligence [built] for business'),
  visual: 'console',
  showScrollCue: true,
  console: {
    title: t('مساعد هاكزم', 'HAXM Assistant'),
    status: t('متصل', 'Online'),
    question: t('كم يوم عندي لاسترجاع المنتج؟', 'How many days do I have to return a product?'),
    answer: t(
      'عندك 14 يومًا من تاريخ الاستلام، بشرط أن يكون المنتج في عبوته الأصلية مع الفاتورة.',
      'You have 14 days from delivery, as long as the product is in its original packaging with the invoice.',
    ),
    source: t('سياسة الاسترجاع، صفحة 2', 'Returns policy, page 2'),
    tags: [{ text: t('عربي وإنجليزي', 'Arabic and English') }, { text: t('من ملفاتك', 'From your files') }, { text: t('بمصدر واضح', 'With a clear source') }],
    sideCards: [
      { label: t('اللغة', 'Language'), value: t('العربية أولًا', 'Arabic-first') },
      { label: t('مكان البيانات', 'Where data lives'), value: t('على خوادمك', 'On your servers') },
    ],
  },
}

/** Section titles that get a coloured word, applied only where the old text is still unchanged. */
export const titleUpdates: { blockType: string; field: 'title' | 'headline'; from: Bi; to: Bi }[] = [
  { blockType: 'hero', field: 'headline', from: t('ذكاء مصمَّم للأعمال', 'Intelligence Built for Business'), to: heroV2.headline },
  {
    blockType: 'problem',
    field: 'title',
    from: t('وقت فريقك يضيع في أعمال يمكن أن تتم وحدها', 'Your team loses time on work that could run itself'),
    to: t('وقت فريقك يضيع في أعمال [يمكن أن تتم وحدها]', 'Your team loses time on work that [could run itself]'),
  },
  {
    blockType: 'services',
    field: 'title',
    from: t('أربع خدمات، كل واحدة بنتيجة واضحة', 'Four services, each with a clear outcome'),
    to: t('أربع خدمات، كل واحدة [بنتيجة واضحة]', 'Four services, each with a [clear outcome]'),
  },
  {
    blockType: 'liveDemo',
    field: 'title',
    from: t('مساعد يجيب بالعربية من ملفات شركة', 'An assistant that answers in Arabic from company files'),
    to: t('مساعد يجيب [بالعربية] من ملفات شركة', 'An assistant that answers [in Arabic] from company files'),
  },
  {
    blockType: 'sectors',
    field: 'title',
    from: t('قطاعات نعمل معها', 'Sectors we work with'),
    to: t('قطاعات [نعمل معها]', 'Sectors [we work with]'),
  },
  {
    blockType: 'useCases',
    field: 'title',
    from: t('كيف يبدو الحل على أرض الواقع', 'What it looks like in practice'),
    to: t('كيف يبدو الحل [على أرض الواقع]', 'What it looks like [in practice]'),
  },
  {
    blockType: 'whyUs',
    field: 'title',
    from: t('شريك تقني يفهم سوقك ولغتك', 'A technical partner who knows your market and language'),
    to: t('شريك تقني يفهم [سوقك ولغتك]', 'A technical partner who knows your [market and language]'),
  },
  {
    blockType: 'trust',
    field: 'title',
    from: t('أنت تقرر أين تُحفظ بياناتك ومن يراها', 'You decide where your data lives and who sees it'),
    to: t('أنت تقرر [أين تُحفظ بياناتك] ومن يراها', 'You decide [where your data lives] and who sees it'),
  },
  {
    blockType: 'cta',
    field: 'title',
    from: t('عندك عمل متكرر أو بيانات متفرقة؟', 'Got repetitive work or scattered data?'),
    to: t('عندك عمل متكرر أو [بيانات متفرقة]؟', 'Got repetitive work or [scattered data]?'),
  },
]

/** The tools the team builds with (true for the projects behind each service). */
export const logoStripBlock = {
  blockType: 'logoStrip',
  anchorId: 'stack',
  title: t('التقنيات التي نبني بها', 'The tools we build with'),
  scroll: true,
  items: ['Python', 'PyTorch', 'TensorFlow', 'FastAPI', 'LLaMA', 'Ollama', 'Qdrant', 'n8n', 'Power BI', 'PostgreSQL', 'React'].map((name) => ({ name })),
}

/** Numbers taken from promises already on the site: no invented results. */
export const statsBlock = {
  blockType: 'stats',
  anchorId: 'numbers',
  items: [
    { value: '2', label: t('لغتان في كل حل: العربية والإنجليزية', 'Languages in every solution: Arabic and English') },
    { value: '4', label: t('خدمات، كل واحدة مبنية على مشروع نفذناه', 'Services, each built on a project we delivered') },
    { value: '30', suffix: t('دقيقة', 'min'), label: t('استشارة مجانية لنفهم مشكلتك', 'Free consultation to understand your problem') },
    { value: '1', suffix: t('يوم عمل', 'working day'), label: t('أقصى وقت للرد على رسالتك', 'At most to reply to your message') },
  ],
}

export const faqButton = { label: t('سؤالك مش هنا؟ اسألنا', 'Question not here? Ask us'), href: '#contact' }
export const ctaSecondary = { label: t('جرّب الديمو', 'Try the live demo'), href: '#demo' }
export const servicesOutcomeLabel = t('ما الذي تحصل عليه', 'What you get')

export const settingsV2 = {
  announcement: {
    enabled: true,
    text: t('جديد: جرّب مساعدًا يجيب بالعربية من ملفات شركة، مباشرة من الموقع.', 'New: try an assistant that answers in Arabic from company files, right on the site.'),
    linkLabel: t('جرّب الآن', 'Try it now'),
    href: '#demo',
  },
  footerColumns: [
    {
      title: t('الخدمات', 'Services'),
      links: [
        { label: t('مساعدات ذكية', 'AI assistants'), href: '#services' },
        { label: t('أتمتة العمل', 'Automation'), href: '#services' },
        { label: t('لوحات البيانات', 'Dashboards'), href: '#services' },
        { label: t('نماذج مخصصة', 'Custom models'), href: '#services' },
      ],
    },
    {
      title: t('استكشف', 'Explore'),
      links: [
        { label: t('جرّب الديمو', 'Live demo'), href: '#demo' },
        { label: t('طريقة العمل', 'How we work'), href: '#how-we-work' },
        { label: t('القطاعات', 'Sectors'), href: '#sectors' },
        { label: t('الأسئلة الشائعة', 'FAQ'), href: '#faq' },
      ],
    },
  ],
  showPagesInFooter: true,
  pagesColumnTitle: t('الشركة', 'Company'),
  contactColumnTitle: t('تواصل', 'Contact'),
  bottomLinks: [{ label: t('سياسة الخصوصية', 'Privacy policy'), href: '/privacy' }],
}
