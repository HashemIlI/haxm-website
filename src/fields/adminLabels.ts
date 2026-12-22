import type { Block, Config, Field } from 'payload'

/** A text for the dashboard in both of its languages. */
export type AdminText = { en: string; ar: string }

/**
 * Dashboard labels for fields that set none, by field name. Without them Payload makes an English
 * label from the name ("Anchor Id") and shows it in the Arabic dashboard too. A label set on the
 * field itself always wins: give a field its own label where its name means something else there.
 */
const fieldLabels: Record<string, AdminText> = {
  // Shared by many sections
  anchorId: { en: 'Section anchor', ar: 'معرّف القسم' },
  eyebrow: { en: 'Small label', ar: 'العنوان الصغير' },
  title: { en: 'Title', ar: 'العنوان' },
  intro: { en: 'Intro', ar: 'المقدمة' },
  label: { en: 'Text', ar: 'النص' },
  href: { en: 'Link', ar: 'الرابط' },
  text: { en: 'Text', ar: 'النص' },
  body: { en: 'Text', ar: 'النص' },
  description: { en: 'Description', ar: 'الوصف' },
  icon: { en: 'Icon', ar: 'الأيقونة' },
  image: { en: 'Image', ar: 'الصورة' },
  name: { en: 'Name', ar: 'الاسم' },
  limit: { en: 'How many to show', ar: 'عدد العناصر المعروضة' },
  layout: { en: 'Layout', ar: 'طريقة العرض' },
  value: { en: 'Value', ar: 'القيمة' },
  items: { en: 'Items', ar: 'العناصر' },
  points: { en: 'Points', ar: 'النقاط' },
  link: { en: 'Link', ar: 'الرابط' },
  links: { en: 'Links', ar: 'الروابط' },
  order: { en: 'Order', ar: 'الترتيب' },
  published: { en: 'Published', ar: 'منشور' },
  status: { en: 'Status', ar: 'الحالة' },
  question: { en: 'Question', ar: 'السؤال' },
  answer: { en: 'Answer', ar: 'الإجابة' },
  source: { en: 'Source', ar: 'المصدر' },
  quote: { en: 'Quote', ar: 'الاقتباس' },
  company: { en: 'Company', ar: 'الشركة' },
  email: { en: 'Email', ar: 'البريد الإلكتروني' },
  phone: { en: 'Phone number', ar: 'رقم الجوال' },
  message: { en: 'Message', ar: 'الرسالة' },
  service: { en: 'Service', ar: 'الخدمة' },
  location: { en: 'Service area', ar: 'مناطق الخدمة' },
  whatsapp: { en: 'WhatsApp', ar: 'واتساب' },
  sections: { en: 'Sections', ar: 'الأقسام' },
  seo: { en: 'Search engines', ar: 'محركات البحث' },
  metaTitle: { en: 'Title in search results', ar: 'العنوان في نتائج البحث' },
  metaDescription: { en: 'Description in search results', ar: 'الوصف في نتائج البحث' },
  ogImage: { en: 'Share image', ar: 'صورة المشاركة' },

  // Hero
  headline: { en: 'Headline', ar: 'العنوان الرئيسي' },
  subheadline: { en: 'Subheadline', ar: 'العنوان الفرعي' },
  highlights: { en: 'Short facts', ar: 'نقاط مختصرة' },
  tags: { en: 'Tags', ar: 'الوسوم' },
  sideCards: { en: 'Floating cards', ar: 'البطاقات العائمة' },
  showScrollCue: { en: 'Scroll arrow', ar: 'سهم التمرير' },

  // Live demo
  companyName: { en: 'Company name', ar: 'اسم الشركة' },
  disclaimer: { en: 'Demo notice', ar: 'تنبيه الديمو' },
  inputPlaceholder: { en: 'Hint in the question box', ar: 'التلميح داخل حقل السؤال' },
  greeting: { en: 'Greeting', ar: 'رسالة الترحيب' },
  fallbackAnswer: { en: 'Answer when nothing matches', ar: 'الرد عند عدم وجود إجابة' },
  knowledge: { en: 'Answers', ar: 'الإجابات' },
  keywords: { en: 'Keywords', ar: 'الكلمات المفتاحية' },

  // Other sections
  steps: { en: 'Steps', ar: 'الخطوات' },
  duration: { en: 'Duration', ar: 'المدة' },
  outcomeLabel: { en: 'Outcome heading', ar: 'عنوان النتيجة' },
  problemLabel: { en: 'Problem heading', ar: 'عنوان المشكلة' },
  solutionLabel: { en: 'Solution heading', ar: 'عنوان الحل' },
  resultLabel: { en: 'Result heading', ar: 'عنوان النتيجة' },
  imageCaption: { en: 'Image caption', ar: 'تعليق الصورة' },
  imageSide: { en: 'Image position', ar: 'مكان الصورة' },
  bullets: { en: 'Bullet points', ar: 'النقاط' },
  columns: { en: 'Columns', ar: 'عدد الأعمدة' },
  style: { en: 'Style', ar: 'الشكل' },
  prefix: { en: 'Before the number', ar: 'قبل الرقم' },
  suffix: { en: 'After the number', ar: 'بعد الرقم' },
  logo: { en: 'Logo', ar: 'الشعار' },
  scroll: { en: 'Slide the logos', ar: 'تحريك الشعارات' },
  role: { en: 'Role', ar: 'المنصب' },
  photo: { en: 'Photo', ar: 'الصورة الشخصية' },
  showWhatsApp: { en: 'WhatsApp button', ar: 'زر واتساب' },
  whatsAppLabel: { en: 'WhatsApp button text', ar: 'نص زر واتساب' },
  infoLabels: { en: 'Labels of your contact details', ar: 'عناوين بيانات التواصل' },
  labels: { en: 'Form texts', ar: 'نصوص النموذج' },
  submit: { en: 'Send button', ar: 'زر الإرسال' },
  success: { en: 'Message after sending', ar: 'الرسالة بعد الإرسال' },
  error: { en: 'Error message', ar: 'رسالة الخطأ' },

  // Collections
  slug: { en: 'Page address', ar: 'عنوان الصفحة في الرابط' },
  heroImage: { en: 'Top image', ar: 'الصورة العلوية' },
  content: { en: 'Page text', ar: 'نص الصفحة' },
  hideTitle: { en: 'Hide the title', ar: 'إخفاء العنوان' },
  showInFooter: { en: 'Show in footer', ar: 'إظهار في التذييل' },
  summary: { en: 'Summary', ar: 'الملخص' },
  outcome: { en: 'Outcome', ar: 'النتيجة' },
  proof: { en: 'Proof line', ar: 'سطر إثبات الخبرة' },
  size: { en: 'Card size', ar: 'حجم البطاقة' },
  tag: { en: 'Tag', ar: 'الوسم' },
  problem: { en: 'Problem', ar: 'المشكلة' },
  solution: { en: 'Solution', ar: 'الحل' },
  result: { en: 'Result', ar: 'النتيجة' },
  alt: { en: 'Alt text', ar: 'النص البديل' },
  isPlaceholder: { en: 'Placeholder image', ar: 'صورة مؤقتة' },
  locale: { en: 'Language', ar: 'اللغة' },
  notes: { en: 'Notes', ar: 'ملاحظات' },
  slot: { en: 'Picture code', ar: 'رمز الصورة' },
  deliverables: { en: 'What the service includes', ar: 'ما تشمله الخدمة' },
  examples: { en: 'Examples by sector', ar: 'أمثلة حسب القطاع' },
  gallery: { en: 'More pictures', ar: 'صور إضافية' },
  caption: { en: 'Caption', ar: 'التعليق' },
  faqs: { en: 'Questions', ar: 'الأسئلة' },
  art: { en: 'Abstract picture', ar: 'الصورة الفنية' },
  orbitTags: { en: 'Floating tags', ar: 'الوسوم العائمة' },

  // Site settings
  siteName: { en: 'Site name', ar: 'اسم الموقع' },
  tagline: { en: 'Tagline', ar: 'العبارة التعريفية' },
  logoOverride: { en: 'Replacement logo', ar: 'شعار بديل' },
  enabled: { en: 'Show the bar', ar: 'إظهار الشريط' },
  linkLabel: { en: 'Link text', ar: 'نص الرابط' },
  navLinks: { en: 'Menu links', ar: 'روابط القائمة' },
  headerCta: { en: 'Header button', ar: 'زر الشريط العلوي' },
  whatsappNumber: { en: 'WhatsApp number', ar: 'رقم واتساب' },
  whatsappMessage: { en: 'WhatsApp message', ar: 'رسالة واتساب' },
  showFloatingWhatsApp: { en: 'Floating WhatsApp button', ar: 'زر واتساب العائم' },
  socialLinks: { en: 'Social accounts', ar: 'حسابات التواصل الاجتماعي' },
  platform: { en: 'Platform', ar: 'المنصة' },
  url: { en: 'Address (URL)', ar: 'الرابط' },
  footerText: { en: 'Footer text', ar: 'نص التذييل' },
  footerColumns: { en: 'Footer columns', ar: 'أعمدة التذييل' },
  showPagesInFooter: { en: 'List pages in the footer', ar: 'عرض الصفحات في التذييل' },
  pagesColumnTitle: { en: 'Pages column title', ar: 'عنوان عمود الصفحات' },
  contactColumnTitle: { en: 'Contact column title', ar: 'عنوان عمود التواصل' },
  googleVerification: { en: 'Google verification code', ar: 'رمز التحقق من Google' },
  bingVerification: { en: 'Bing verification code', ar: 'رمز التحقق من Bing' },
  bottomLinks: { en: 'Bottom line links', ar: 'روابط السطر الأخير' },
  copyright: { en: 'Copyright line', ar: 'سطر حقوق النشر' },
  contentVersion: { en: 'Content version', ar: 'إصدار المحتوى' },
}

type RowLabels = { singular: AdminText; plural: AdminText }

const rows = (singular: AdminText, plural: AdminText): RowLabels => ({ singular, plural })
const linkRows = rows({ en: 'Link', ar: 'رابط' }, { en: 'Links', ar: 'الروابط' })
const pointRows = rows({ en: 'Point', ar: 'نقطة' }, { en: 'Points', ar: 'النقاط' })

/** Names for the rows of list fields ("Step 01"), by field name, for lists that set none. */
const rowLabels: Record<string, RowLabels> = {
  items: rows({ en: 'Item', ar: 'عنصر' }, { en: 'Items', ar: 'العناصر' }),
  highlights: rows({ en: 'Fact', ar: 'نقطة' }, { en: 'Short facts', ar: 'نقاط مختصرة' }),
  tags: rows({ en: 'Tag', ar: 'وسم' }, { en: 'Tags', ar: 'الوسوم' }),
  sideCards: rows({ en: 'Card', ar: 'بطاقة' }, { en: 'Cards', ar: 'البطاقات' }),
  knowledge: rows({ en: 'Answer', ar: 'إجابة' }, { en: 'Answers', ar: 'الإجابات' }),
  steps: rows({ en: 'Step', ar: 'خطوة' }, { en: 'Steps', ar: 'الخطوات' }),
  points: pointRows,
  bullets: pointRows,
  navLinks: linkRows,
  links: linkRows,
  bottomLinks: linkRows,
  socialLinks: rows({ en: 'Account', ar: 'حساب' }, { en: 'Accounts', ar: 'الحسابات' }),
  footerColumns: rows({ en: 'Column', ar: 'عمود' }, { en: 'Columns', ar: 'الأعمدة' }),
  deliverables: rows({ en: 'Item', ar: 'عنصر' }, { en: 'What the service includes', ar: 'ما تشمله الخدمة' }),
  examples: rows({ en: 'Example', ar: 'مثال' }, { en: 'Examples', ar: 'الأمثلة' }),
  gallery: rows({ en: 'Picture', ar: 'صورة' }, { en: 'Pictures', ar: 'الصور' }),
  faqs: rows({ en: 'Question', ar: 'سؤال' }, { en: 'Questions', ar: 'الأسئلة' }),
  orbitTags: rows({ en: 'Tag', ar: 'وسم' }, { en: 'Tags', ar: 'الوسوم' }),
}

type Editable = Record<string, unknown> & { name?: string; type?: string }

const withLabels = (fields: Field[]): Field[] =>
  fields.map((field) => {
    const f: Editable = { ...(field as unknown as Editable) }
    if (f.name && f.label === undefined && fieldLabels[f.name]) f.label = fieldLabels[f.name]
    if (f.type === 'array' && f.name && f.labels === undefined && rowLabels[f.name]) f.labels = rowLabels[f.name]
    if (Array.isArray(f.fields)) f.fields = withLabels(f.fields as Field[])
    if (Array.isArray(f.tabs)) {
      f.tabs = (f.tabs as { fields: Field[] }[]).map((tab) => ({ ...tab, fields: withLabels(tab.fields) }))
    }
    if (Array.isArray(f.blocks)) {
      f.blocks = (f.blocks as Block[]).map((block) => ({ ...block, fields: withLabels(block.fields) }))
    }
    return f as unknown as Field
  })

/** Payload plugin: fills in the dashboard labels above for every collection, global and section. */
export const adminLabels = (config: Config): Config => ({
  ...config,
  collections: config.collections?.map((collection) => ({ ...collection, fields: withLabels(collection.fields) })),
  globals: config.globals?.map((global) => ({ ...global, fields: withLabels(global.fields) })),
})
