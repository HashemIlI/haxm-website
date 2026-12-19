export const locales = ['ar', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'ar'

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value)
export const dirFor = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr')
export const otherLocale = (locale: Locale): Locale => (locale === 'ar' ? 'en' : 'ar')

/** The switcher shows the other language in its own script. */
export const localeNames: Record<Locale, string> = { ar: 'العربية', en: 'English' }

/**
 * A few fixed interface strings (screen-reader labels and fallbacks).
 * Everything a visitor reads in the page body comes from the CMS.
 */
export const ui = {
  ar: {
    menu: 'القائمة',
    close: 'إغلاق',
    skip: 'تخطَّ إلى المحتوى',
    whatsapp: 'تواصل عبر واتساب',
    switchLanguage: 'تغيير اللغة',
    send: 'إرسال',
    sending: 'جارٍ الإرسال…',
    typing: 'يكتب…',
    source: 'المصدر',
    backHome: 'العودة للرئيسية',
    notFound: 'الصفحة غير موجودة',
    required: 'هذا الحقل مطلوب',
    invalidEmail: 'اكتب بريدًا إلكترونيًا صحيحًا',
    emptyHomepage: 'لا يوجد محتوى بعد. افتح لوحة التحكم وأضف أقسام الصفحة الرئيسية، أو شغّل pnpm seed.',
    placeholderBadge: 'صورة مؤقتة',
  },
  en: {
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    whatsapp: 'Chat on WhatsApp',
    switchLanguage: 'Change language',
    send: 'Send',
    sending: 'Sending…',
    typing: 'Typing…',
    source: 'Source',
    backHome: 'Back to home',
    notFound: 'Page not found',
    required: 'This field is required',
    invalidEmail: 'Enter a valid email address',
    emptyHomepage: 'No content yet. Open the admin dashboard and add homepage sections, or run pnpm seed.',
    placeholderBadge: 'Placeholder image',
  },
} satisfies Record<Locale, Record<string, string>>
