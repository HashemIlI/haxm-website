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
  // Said of every refused sign-in, so it tells nobody whether the address has an account.
  signInRefused: {
    en: 'The email or password is incorrect. After 5 wrong tries an account is locked for 10 minutes.',
    ar: 'البريد الإلكتروني أو كلمة المرور غير صحيحة. بعد 5 محاولات خاطئة يُقفل الحساب 10 دقائق.',
  },
  // "Forgot password": the page that asks for the link, and what it says afterwards.
  forgotIntro: {
    en: 'Write the email you sign in with. You will get a message with a link to choose a new password.',
    ar: 'اكتب البريد الإلكتروني الذي تسجّل الدخول به، وستصلك رسالة فيها رابط لاختيار كلمة مرور جديدة.',
  },
  forgotSend: { en: 'Send the link', ar: 'إرسال الرابط' },
  forgotSending: { en: 'Sending…', ar: 'جارٍ الإرسال…' },
  forgotSentTitle: { en: 'Check your email', ar: 'راجع بريدك الإلكتروني' },
  forgotSent: {
    en: 'If this email has an account, the message will arrive within a few minutes. If you don’t see it, look in Spam. The link works once, for one hour.',
    ar: 'إذا كان لهذا البريد حساب، فستصلك الرسالة خلال دقائق. إن لم تجدها، فابحث في مجلد الرسائل غير المرغوب فيها (Spam). يعمل الرابط مرة واحدة خلال ساعة.',
  },
  forgotAgain: { en: 'Send it again', ar: 'إرسال الرابط مرة أخرى' },
  forgotTooMany: { en: 'Too many tries. Wait 10 minutes, then try again.', ar: 'محاولات كثيرة. انتظر 10 دقائق ثم حاول مرة أخرى.' },
  forgotNotSent: {
    en: 'The message could not be sent. Try again in a few minutes. If it keeps failing, check SMTP_USER and SMTP_PASSWORD on Vercel: changing the password of a Google account cancels the app password made for the site.',
    ar: 'تعذّر إرسال الرسالة. حاول مرة أخرى بعد دقائق. إذا تكرر ذلك، فراجع SMTP_USER وSMTP_PASSWORD على Vercel: تغيير كلمة مرور حساب Google يُلغي كلمة مرور التطبيق التي أُنشئت للموقع.',
  },
  emailOffTitle: { en: '“Forgot password” is not switched on yet', ar: 'ميزة «نسيت كلمة المرور» غير مفعّلة بعد' },
  emailOff: {
    en: 'The site needs a Gmail address to send the link from. On Vercel, open the site’s project › Settings › Environment Variables and add SMTP_USER (the Gmail address) and SMTP_PASSWORD (an app password made for it at myaccount.google.com/apppasswords, not its usual password). Then redeploy.',
    ar: 'يحتاج الموقع إلى عنوان Gmail يرسل الرابط منه. على Vercel، افتح مشروع الموقع › Settings › Environment Variables، وأضف SMTP_USER (عنوان Gmail) وSMTP_PASSWORD (كلمة مرور تطبيق تُنشأ له من myaccount.google.com/apppasswords، وليست كلمة مروره المعتادة)، ثم أعد النشر (Redeploy).',
  },
  // The message itself (src/lib/resetEmail.ts) and the page its link opens.
  resetFrom: { en: 'HAXM.AI', ar: 'هاكزم' },
  resetSubject: { en: 'Reset your HAXM.AI dashboard password', ar: 'إعادة تعيين كلمة مرور لوحة تحكم هاكزم' },
  resetTitle: { en: 'Choose a new password', ar: 'اختر كلمة مرور جديدة' },
  resetIntro: {
    en: 'We received a request to reset the password of your account on the HAXM.AI dashboard. Press the button to choose a new one of at least 12 characters.',
    ar: 'وصلنا طلب لإعادة تعيين كلمة مرور حسابك في لوحة تحكم هاكزم. اضغط الزر لاختيار كلمة مرور جديدة من 12 حرفًا على الأقل.',
  },
  resetButton: { en: 'Choose a new password', ar: 'اختيار كلمة مرور جديدة' },
  resetOnce: {
    en: 'The link works once, for one hour. If you asked for it more than once, only the newest message works.',
    ar: 'يعمل الرابط مرة واحدة خلال ساعة. وإذا طلبته أكثر من مرة، فلا يعمل إلا رابط أحدث رسالة.',
  },
  resetIgnore: {
    en: 'If you did not ask for it, ignore this message: your password stays as it is.',
    ar: 'إذا لم تطلب ذلك، فتجاهل هذه الرسالة، وستبقى كلمة مرورك كما هي.',
  },
  resetCopy: { en: 'If the button does not open, copy this address into your browser:', ar: 'إذا لم يفتح الزر، فانسخ هذا العنوان إلى المتصفح:' },
  resetLinkExpired: {
    en: 'This link has expired or was already used. Ask for a new one from “Forgot password?” on the sign-in page.',
    ar: 'انتهت صلاحية هذا الرابط أو سبق استخدامه. اطلب رابطًا جديدًا من «هل نسيت كلمة المرور؟» في صفحة تسجيل الدخول.',
  },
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
