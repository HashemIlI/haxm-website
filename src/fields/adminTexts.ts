import type { AdminText } from './adminLabels'

/**
 * Texts of the dashboard's own panels (the welcome panel, section row labels, links to lists).
 * Field names and help texts live with the fields; see adminLabels.ts.
 */
export const adminTexts = {
  hidden: { en: 'Hidden', ar: 'مخفي' },
  untitled: { en: 'No title yet', ar: 'بدون عنوان بعد' },
  welcomeTitle: { en: 'Welcome to the HAXM.AI dashboard', ar: 'أهلًا بك في لوحة تحكم هاكزم' },
  welcomeIntro: {
    en: 'Everything on the site is edited here, in English and Arabic. Texts open in English; to edit the Arabic, pick العربية from the language menu at the top of the page. Your choice stays on every page until you pick English again.',
    ar: 'كل ما في الموقع يُعدَّل من هنا بالإنجليزية والعربية. تفتح النصوص بالإنجليزية، ولتعديل العربية اختر «العربية» من قائمة اللغة أعلى الصفحة. يبقى اختيارك في كل الصفحات حتى تختار الإنجليزية من جديد.',
  },
  homepage: { en: 'Homepage', ar: 'الصفحة الرئيسية' },
  homepageHint: {
    en: 'The sections of the homepage: their texts, pictures, order and which ones show.',
    ar: 'أقسام الصفحة الرئيسية: نصوصها وصورها وترتيبها وما يظهر منها.',
  },
  settings: { en: 'Site settings', ar: 'إعدادات الموقع' },
  settingsHint: {
    en: 'Menu, header button, phone, email, WhatsApp, social links, footer and the small interface texts.',
    ar: 'القائمة وزر الرأس ورقم الجوال والبريد وواتساب وروابط التواصل والتذييل ونصوص الواجهة الصغيرة.',
  },
  pages: { en: 'Pages', ar: 'الصفحات' },
  pagesHint: { en: 'About, privacy policy and any other page.', ar: 'من نحن وسياسة الخصوصية وأي صفحة أخرى.' },
  content: { en: 'Services, sectors and FAQs', ar: 'الخدمات والقطاعات والأسئلة' },
  contentHint: {
    en: 'Services (each with its own page, and a video if you add one), sectors, use cases and questions.',
    ar: 'الخدمات (لكل خدمة صفحتها الخاصة، وفيديو إن أضفته) والقطاعات وحالات الاستخدام والأسئلة.',
  },
  media: { en: 'Pictures', ar: 'الصور' },
  mediaHint: {
    en: 'Upload photos and replace the temporary pictures. Each one has a code, shown on its badge on the site.',
    ar: 'ارفع الصور واستبدل الصور المؤقتة. لكل صورة مؤقتة رمز يظهر على شارتها في الموقع.',
  },
  placeholdersLeft: { en: 'temporary pictures to replace', ar: 'صورة مؤقتة تنتظر الاستبدال' },
  leads: { en: 'Client messages', ar: 'رسائل العملاء' },
  leadsHint: { en: 'What visitors send through the contact form.', ar: 'ما يرسله الزوار من نموذج التواصل.' },
  newLeads: { en: 'new', ar: 'جديدة' },
  viewSite: { en: 'Open the site', ar: 'افتح الموقع' },
  tipsTitle: { en: 'Good to know', ar: 'معلومات تفيدك' },
  tipPreview: {
    en: 'While editing the homepage or a page, open "Live Preview" at the top to see the site beside the form. It refreshes each time you save.',
    ar: 'أثناء تعديل الصفحة الرئيسية أو أي صفحة، افتح «معاينة مباشرة» في الأعلى لترى الموقع بجانب الحقول. تتحدّث المعاينة كلما ضغطت حفظ.',
  },
  tipSections: {
    en: 'Each section of the homepage is a row: click it to open it, drag it to move it, and tick "Hide this section" to take it off the site without deleting it.',
    ar: 'كل قسم في الصفحة الرئيسية صف مستقل: اضغط عليه لفتحه، واسحبه لتغيير مكانه، وضع علامة على «إخفاء هذا القسم» لإزالته من الموقع دون حذفه.',
  },
  tipPhotos: {
    en: 'Pictures can be made with AI, people included, or be your own photos. Don’t present an AI picture as a real person such as the founder, and keep text out of pictures. Write the alt text in both languages.',
    ar: 'يمكن أن تكون الصور مولّدة بالذكاء الاصطناعي، بما فيها صور الأشخاص، أو من صورك الخاصة. لا تُقدَّم صورة مولّدة على أنها شخص حقيقي مثل المؤسس، ولا توضع كتابة داخل الصور. واكتب وصف الصورة باللغتين.',
  },
  tipVideos: {
    en: 'A service can have a video in English and one in Arabic: open the service, go to its Video tab and press Add new. Visitors see the one in the language of the page.',
    ar: 'يمكن أن يكون للخدمة فيديو بالإنجليزية وآخر بالعربية: افتح الخدمة، واذهب إلى تبويب «الفيديو»، واضغط «أضف جديد». يرى الزائر الفيديو بلغة الصفحة.',
  },
  videoNoService: { en: 'No service: not shown on the site', ar: 'بلا خدمة: لا يظهر في الموقع' },
  videoNeedsService: { en: 'Choose the service whose page shows this video.', ar: 'اختر الخدمة التي ستعرض صفحتُها هذا الفيديو.' },
  videoNeedsLanguage: { en: 'Choose the language spoken in the video.', ar: 'اختر لغة الكلام في الفيديو.' },
  passwordTooShort: { en: 'Use a password of at least 12 characters.', ar: 'استخدم كلمة مرور من 12 حرفًا على الأقل.' },
  passwordRule: { en: 'Password (at least 12 characters)', ar: 'كلمة المرور (12 حرفًا على الأقل)' },
  editServices: { en: 'Edit the services', ar: 'تعديل الخدمات' },
  editSectors: { en: 'Edit the sectors', ar: 'تعديل القطاعات' },
  editUseCases: { en: 'Edit the use cases', ar: 'تعديل حالات الاستخدام' },
  editFaqs: { en: 'Edit the questions', ar: 'تعديل الأسئلة' },
  listHint: {
    en: 'This section shows the published items of this list, in their order. Their texts and pictures are edited there.',
    ar: 'يعرض هذا القسم العناصر المنشورة من هذه القائمة بترتيبها. نصوصها وصورها تُعدَّل هناك.',
  },
} satisfies Record<string, AdminText>

export type AdminTextKey = keyof typeof adminTexts

/** Picks the dashboard language's version of a text (Arabic unless the dashboard is in English). */
export const pick = (text: AdminText, language: string) => (language === 'en' ? text.en : text.ar)
