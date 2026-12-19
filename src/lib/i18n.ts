export const locales = ['ar', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'ar'

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value)
export const dirFor = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr')
export const otherLocale = (locale: Locale): Locale => (locale === 'ar' ? 'en' : 'ar')

/** The switcher shows the other language in its own script. */
export const localeNames: Record<Locale, string> = { ar: 'العربية', en: 'English' }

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
  builtOn: 'مبني على',
  outcome: 'النتيجة',
  step: 'الخطوة',
  sources: 'ملفات الشركة',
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
  builtOn: 'Built on',
  outcome: 'Outcome',
  step: 'Step',
  sources: 'Company files',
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
