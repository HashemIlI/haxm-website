/** English first: it is the site's default language (December 2026, the owner's request). */
export const locales = ['en', 'ar'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'en'

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value)
export const dirFor = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr')
export const otherLocale = (locale: Locale): Locale => (locale === 'ar' ? 'en' : 'ar')

/** The language switch shows both languages, each in its own script. */
export const localeShortNames: Record<Locale, string> = { en: 'EN', ar: 'عربي' }

/**
 * A few fixed interface strings: screen-reader labels, system messages and the
 * fallbacks used when a label is left empty in the dashboard.
 * Everything a visitor reads in the page body comes from the CMS.
 */
const ar = {
  siteTitle: 'هاكزم HAXM.AI · ذكاء مصمَّم للأعمال',
  menu: 'القائمة',
  close: 'إغلاق',
  skip: 'تخطَّ إلى المحتوى',
  mainNav: 'القائمة الرئيسية',
  footerNav: 'روابط الموقع',
  whatsapp: 'تواصل عبر واتساب',
  switchLanguage: 'تغيير اللغة',
  send: 'إرسال',
  sending: 'جارٍ الإرسال…',
  typing: 'يكتب…',
  source: 'المصدر',
  chatInput: 'اكتب سؤالك',
  chatLog: 'محادثة الديمو',
  backHome: 'العودة للرئيسية',
  notFound: 'الصفحة غير موجودة',
  required: 'هذا الحقل مطلوب',
  invalidEmail: 'اكتب بريدًا إلكترونيًا صحيحًا',
  formName: 'الاسم',
  formCompany: 'الشركة',
  formEmail: 'البريد الإلكتروني',
  formPhone: 'رقم الهاتف',
  formService: 'الخدمة التي تهمك',
  formMessage: 'رسالتك',
  formSuccess: 'وصلتنا رسالتك، وسنتواصل معك قريبًا.',
  formError: 'حدث خطأ أثناء الإرسال. حاول مرة أخرى.',
  formTooMany: 'وصلتنا رسائل كثيرة منك في وقت قصير. حاول مرة أخرى بعد قليل.',
  problem: 'المشكلة',
  solution: 'الحل',
  result: 'النتيجة',
  emptyHomepage: 'لا يوجد محتوى بعد. افتح لوحة التحكم وأضف أقسام الصفحة الرئيسية، أو شغّل pnpm seed.',
  placeholderBadge: 'صورة مؤقتة',
  scrollCue: 'مرّر لتعرف أكثر',
  learnMore: 'اعرف أكثر',
  emailLabel: 'البريد الإلكتروني',
  whatsappLabel: 'واتساب',
  locationLabel: 'المكان',
  contactColumn: 'تواصل',
  pagesColumn: 'الشركة',
  outcome: 'النتيجة',
  sources: 'ملفات الشركة',
  allServices: 'كل الخدمات',
  servicesTitle: 'الخدمات',
  serviceLabel: 'الخدمة',
  deliverables: 'ماذا تحصل عليه',
  howItWorks: 'كيف ننفذها',
  examples: 'أمثلة حسب القطاع',
  serviceQuestions: 'أسئلة عن هذه الخدمة',
  relatedServices: 'خدمات قد تهمك',
  home: 'الرئيسية',
  breadcrumb: 'مسار التنقل',
  serviceCtaTitle: 'هل تناسب هذه الخدمة [شركتك]؟',
  serviceCtaText: 'احكِ لنا عن عملك، ونقترح عليك في استشارة مجانية من أين تبدأ.',
  requestService: 'اطلب هذه الخدمة',
  videoTitle: 'شاهد [كيف تعمل]',
  watchVideo: 'شاهد الفيديو',
  playVideo: 'شغّل الفيديو',
  watchAgain: 'شاهده مرة أخرى',
  videoBadge: 'فيديو',
  videoInOther: 'هذا الفيديو بالإنجليزية',
}

type UiStrings = Record<keyof typeof ar, string>

const en: UiStrings = {
  siteTitle: 'HAXM.AI — Intelligence Built for Business',
  menu: 'Menu',
  close: 'Close',
  skip: 'Skip to content',
  mainNav: 'Main',
  footerNav: 'Footer',
  whatsapp: 'Chat on WhatsApp',
  switchLanguage: 'Change language',
  send: 'Send',
  sending: 'Sending…',
  typing: 'Typing…',
  source: 'Source',
  chatInput: 'Type your question',
  chatLog: 'Demo conversation',
  backHome: 'Back to home',
  notFound: 'Page not found',
  required: 'This field is required',
  invalidEmail: 'Enter a valid email address',
  formName: 'Name',
  formCompany: 'Company',
  formEmail: 'Email',
  formPhone: 'Phone',
  formService: 'Service you’re interested in',
  formMessage: 'Your message',
  formSuccess: 'Thanks, we got your message and will be in touch soon.',
  formError: 'Something went wrong. Please try again.',
  formTooMany: 'We received several messages from you in a short time. Please try again in a few minutes.',
  problem: 'Problem',
  solution: 'Solution',
  result: 'Result',
  emptyHomepage: 'No content yet. Open the admin dashboard and add homepage sections, or run pnpm seed.',
  placeholderBadge: 'Placeholder image',
  scrollCue: 'Scroll to know more',
  learnMore: 'Learn more',
  emailLabel: 'Email',
  whatsappLabel: 'WhatsApp',
  locationLabel: 'Location',
  contactColumn: 'Contact',
  pagesColumn: 'Company',
  outcome: 'Outcome',
  sources: 'Company files',
  allServices: 'All services',
  servicesTitle: 'Services',
  serviceLabel: 'Service',
  deliverables: 'What you get',
  howItWorks: 'How we deliver it',
  examples: 'Examples by sector',
  serviceQuestions: 'Questions about this service',
  relatedServices: 'Related services',
  home: 'Home',
  breadcrumb: 'Breadcrumb',
  serviceCtaTitle: 'Is this service right for [your company]?',
  serviceCtaText: 'Tell us about your work, and in a free consultation we’ll suggest where to start.',
  requestService: 'Request this service',
  videoTitle: 'See it [in action]',
  watchVideo: 'Watch the video',
  playVideo: 'Play the video',
  watchAgain: 'Watch again',
  videoBadge: 'Video',
  videoInOther: 'This video is in Arabic',
}

/** The interface texts for a page: the dashboard's text where one is set, otherwise the default above. */
export const uiWith = (locale: Locale, overrides?: Partial<Record<string, string | null | undefined>> | null): UiStrings => {
  const base = ui[locale]
  if (!overrides) return base
  const out = { ...base }
  for (const key of Object.keys(base) as (keyof UiStrings)[]) {
    const v = overrides[key]
    if (typeof v === 'string' && v.trim()) out[key] = v
  }
  return out
}

export type { UiStrings }

/** Both languages must define the same keys (enforced by the UiStrings type). */
export const ui: Record<Locale, UiStrings> = { ar, en }
