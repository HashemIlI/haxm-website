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
  chatLog: 'محادثة العرض التجريبي',
  backHome: 'العودة إلى الصفحة الرئيسية',
  notFound: 'الصفحة غير موجودة',
  required: 'هذا الحقل مطلوب',
  invalidEmail: 'أدخل عنوان بريد إلكتروني صحيحًا',
  formName: 'الاسم',
  formCompany: 'الشركة أو الجهة',
  formEmail: 'البريد الإلكتروني',
  formPhone: 'رقم الجوال',
  formService: 'الخدمة المطلوبة',
  formMessage: 'كيف يمكننا مساعدتك؟',
  formSuccess: 'شكرًا لك. وصلنا طلبك، وسنرد عليك خلال يوم عمل واحد.',
  formError: 'تعذّر إرسال الطلب. يُرجى المحاولة مرة أخرى بعد قليل.',
  formTooMany: 'أرسلت عدة رسائل خلال وقت قصير. يُرجى الانتظار بضع دقائق ثم المحاولة مرة أخرى.',
  problem: 'التحدي',
  solution: 'الحل',
  result: 'النتيجة المتوقعة',
  emptyHomepage: 'لا يوجد محتوى بعد. افتح لوحة التحكم وأضف أقسام الصفحة الرئيسية، أو شغّل pnpm seed.',
  placeholderBadge: 'صورة مؤقتة',
  scrollCue: 'مرّر للمزيد',
  learnMore: 'اعرف المزيد',
  emailLabel: 'البريد الإلكتروني',
  phoneLabel: 'رقم الجوال',
  whatsappLabel: 'واتساب',
  locationLabel: 'مناطق الخدمة',
  contactColumn: 'تواصل معنا',
  pagesColumn: 'الشركة',
  outcome: 'النتيجة',
  sources: 'ملفات الشركة',
  allServices: 'جميع الخدمات',
  servicesTitle: 'الخدمات',
  serviceLabel: 'الخدمة',
  deliverables: 'ما تشمله الخدمة',
  howItWorks: 'مراحل التنفيذ',
  examples: 'أمثلة حسب القطاع',
  serviceQuestions: 'أسئلة عن هذه الخدمة',
  relatedServices: 'خدمات ذات صلة',
  home: 'الرئيسية',
  breadcrumb: 'مسار التنقل',
  serviceCtaTitle: 'ناقش هذه الخدمة [مع فريقنا]',
  serviceCtaText: 'أخبرنا باحتياجك، وسنوضح لك في استشارة مجانية مدى ملاءمة الخدمة وخطوات البدء.',
  requestService: 'اطلب هذه الخدمة',
  videoTitle: 'شاهد [كيف تعمل الخدمة]',
  watchVideo: 'شاهد الفيديو',
  playVideo: 'شغّل الفيديو',
  watchAgain: 'إعادة المشاهدة',
  videoBadge: 'فيديو',
  videoInOther: 'هذا الفيديو بالإنجليزية',
}

type UiStrings = Record<keyof typeof ar, string>

const en: UiStrings = {
  siteTitle: 'HAXM.AI · Intelligence Built for Business',
  menu: 'Menu',
  close: 'Close',
  skip: 'Skip to content',
  mainNav: 'Main',
  footerNav: 'Footer',
  whatsapp: 'Contact us on WhatsApp',
  switchLanguage: 'Change language',
  send: 'Send',
  sending: 'Sending…',
  typing: 'Typing…',
  source: 'Source',
  chatInput: 'Type your question',
  chatLog: 'Demo conversation',
  backHome: 'Back to homepage',
  notFound: 'Page not found',
  required: 'This field is required',
  invalidEmail: 'Enter a valid email address',
  formName: 'Name',
  formCompany: 'Company or organisation',
  formEmail: 'Email',
  formPhone: 'Phone number',
  formService: 'Service of interest',
  formMessage: 'How can we help?',
  formSuccess: 'Thank you. We have received your request and will reply within one working day.',
  formError: 'We could not send your request. Please try again in a few minutes.',
  formTooMany: 'You have sent several messages in a short time. Please wait a few minutes and try again.',
  problem: 'Challenge',
  solution: 'Solution',
  result: 'Expected result',
  emptyHomepage: 'No content yet. Open the admin dashboard and add homepage sections, or run pnpm seed.',
  placeholderBadge: 'Placeholder image',
  scrollCue: 'Scroll for more',
  learnMore: 'Learn more',
  emailLabel: 'Email',
  phoneLabel: 'Phone',
  whatsappLabel: 'WhatsApp',
  locationLabel: 'Service area',
  contactColumn: 'Contact us',
  pagesColumn: 'Company',
  outcome: 'Outcome',
  sources: 'Company files',
  allServices: 'All services',
  servicesTitle: 'Services',
  serviceLabel: 'Service',
  deliverables: 'What the service includes',
  howItWorks: 'How we deliver it',
  examples: 'Examples by sector',
  serviceQuestions: 'Questions about this service',
  relatedServices: 'Related services',
  home: 'Home',
  breadcrumb: 'Breadcrumb',
  serviceCtaTitle: 'Discuss this service [with our team]',
  serviceCtaText: 'Tell us what you need. In a free consultation, we will explain how the service fits and how to begin.',
  requestService: 'Request this service',
  videoTitle: 'See [how it works]',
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
