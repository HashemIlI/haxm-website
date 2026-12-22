import type { GlobalConfig } from 'payload'

import { loggedIn } from '../access'
import type { AdminText } from '../fields/adminLabels'
import { searchTexts } from '../fields/seo'
import { formatVerification, validateHref, validatePhone, validateVerification, validateWebUrl } from '../fields/validate'
import { ui, type UiStrings } from '../lib/i18n'
import { socialPlatforms } from '../lib/social'

const hrefHelp: AdminText = {
  en: '#services, /about or https://…',
  ar: '\u200E#services\u200F أو \u200E/about\u200F أو \u200Ehttps://…',
}

const linkRow = (help: AdminText = hrefHelp) => ({
  type: 'row' as const,
  fields: [
    { name: 'label', type: 'text' as const, localized: true, required: true, admin: { width: '50%' } },
    { name: 'href', type: 'text' as const, required: true, validate: validateHref, admin: { width: '50%', description: help } },
  ],
})

/** Where each interface text appears, as its name in the dashboard. */
const uiLabels: Record<keyof UiStrings, AdminText> = {
  siteTitle: { en: 'Browser tab title (when the page sets none)', ar: 'عنوان تبويب المتصفح (إن لم تحدده الصفحة)' },
  menu: { en: 'Menu button (phones)', ar: 'زر القائمة (الجوال)' },
  close: { en: 'Close menu button (phones)', ar: 'زر إغلاق القائمة (الجوال)' },
  skip: { en: 'Skip to content link (keyboard)', ar: 'رابط التخطي إلى المحتوى (لوحة المفاتيح)' },
  mainNav: { en: 'Main menu name (screen readers)', ar: 'اسم القائمة الرئيسية (قارئ الشاشة)' },
  footerNav: { en: 'Footer links name (screen readers)', ar: 'اسم روابط التذييل (قارئ الشاشة)' },
  whatsapp: { en: 'WhatsApp button', ar: 'زر واتساب' },
  switchLanguage: { en: 'Language switch name (screen readers)', ar: 'اسم مبدّل اللغة (قارئ الشاشة)' },
  send: { en: 'Send button', ar: 'زر الإرسال' },
  sending: { en: 'Send button while sending', ar: 'زر الإرسال أثناء الإرسال' },
  typing: { en: 'Demo: typing indicator', ar: 'الديمو: مؤشر الكتابة' },
  source: { en: 'Demo and hero chat: source label', ar: 'الديمو ومحادثة الواجهة: عنوان المصدر' },
  chatInput: { en: 'Demo: question box name', ar: 'الديمو: اسم حقل السؤال' },
  chatLog: { en: 'Demo: conversation name (screen readers)', ar: 'الديمو: اسم المحادثة (قارئ الشاشة)' },
  backHome: { en: '404 page: back to home button', ar: 'صفحة 404: زر العودة للرئيسية' },
  notFound: { en: '404 page: title', ar: 'صفحة 404: العنوان' },
  required: { en: 'Form: empty required field', ar: 'النموذج: حقل مطلوب فارغ' },
  invalidEmail: { en: 'Form: wrong email address', ar: 'النموذج: بريد إلكتروني غير صحيح' },
  formName: { en: 'Form: name field', ar: 'النموذج: حقل الاسم' },
  formCompany: { en: 'Form: company field', ar: 'النموذج: حقل الشركة' },
  formEmail: { en: 'Form: email field', ar: 'النموذج: حقل البريد الإلكتروني' },
  formPhone: { en: 'Form: phone field', ar: 'النموذج: حقل الهاتف' },
  formService: { en: 'Form: service field', ar: 'النموذج: حقل الخدمة' },
  formMessage: { en: 'Form: message field', ar: 'النموذج: حقل الرسالة' },
  formSuccess: { en: 'Form: message after sending', ar: 'النموذج: الرسالة بعد الإرسال' },
  formError: { en: 'Form: sending failed', ar: 'النموذج: فشل الإرسال' },
  formTooMany: { en: 'Form: too many messages in a short time', ar: 'النموذج: رسائل كثيرة في وقت قصير' },
  problem: { en: 'Use cases: problem heading', ar: 'حالات الاستخدام: عنوان المشكلة' },
  solution: { en: 'Use cases: solution heading', ar: 'حالات الاستخدام: عنوان الحل' },
  result: { en: 'Use cases: result heading', ar: 'حالات الاستخدام: عنوان النتيجة' },
  emptyHomepage: { en: 'Homepage with no sections', ar: 'الصفحة الرئيسية بدون أقسام' },
  placeholderBadge: { en: 'Badge on placeholder images', ar: 'شارة الصور المؤقتة' },
  scrollCue: { en: 'Hero: scroll arrow', ar: 'الواجهة: سهم التمرير' },
  learnMore: { en: 'Card link with no text', ar: 'رابط البطاقة بدون نص' },
  emailLabel: { en: 'Contact: email label', ar: 'التواصل: عنوان البريد' },
  phoneLabel: { en: 'Contact: phone label', ar: 'التواصل: عنوان رقم الجوال' },
  whatsappLabel: { en: 'Contact: WhatsApp label', ar: 'التواصل: عنوان واتساب' },
  locationLabel: { en: 'Contact: service area label', ar: 'التواصل: عنوان مناطق الخدمة' },
  contactColumn: { en: 'Footer: contact column title', ar: 'التذييل: عنوان عمود التواصل' },
  pagesColumn: { en: 'Footer: pages column title', ar: 'التذييل: عنوان عمود الصفحات' },
  outcome: { en: 'Services: outcome heading', ar: 'الخدمات: عنوان النتيجة' },
  sources: { en: 'Demo: company files heading', ar: 'الديمو: عنوان ملفات الشركة' },
  allServices: { en: 'Services: link to all services', ar: 'الخدمات: رابط كل الخدمات' },
  servicesTitle: { en: 'Services page: title when no page is set, and in the breadcrumb', ar: 'صفحة الخدمات: العنوان إن لم تُنشأ لها صفحة، وفي مسار التنقل' },
  serviceLabel: { en: 'Service page: small label before the number', ar: 'صفحة الخدمة: النص الصغير قبل الرقم' },
  deliverables: { en: 'Service page: "What the service includes" heading', ar: 'صفحة الخدمة: عنوان «ما تشمله الخدمة»' },
  howItWorks: { en: 'Service page: steps heading', ar: 'صفحة الخدمة: عنوان الخطوات' },
  examples: { en: 'Service page: examples heading', ar: 'صفحة الخدمة: عنوان الأمثلة' },
  serviceQuestions: { en: 'Service page: questions heading', ar: 'صفحة الخدمة: عنوان الأسئلة' },
  relatedServices: { en: 'Service page: other services heading', ar: 'صفحة الخدمة: عنوان الخدمات الأخرى' },
  home: { en: 'Breadcrumb: homepage link', ar: 'مسار التنقل: رابط الرئيسية' },
  breadcrumb: { en: 'Breadcrumb name (screen readers)', ar: 'اسم مسار التنقل (قارئ الشاشة)' },
  serviceCtaTitle: { en: 'Service page: title beside the form ([brackets] highlight)', ar: 'صفحة الخدمة: العنوان بجانب النموذج ([الأقواس] للإبراز)' },
  serviceCtaText: { en: 'Service page: text beside the form', ar: 'صفحة الخدمة: النص بجانب النموذج' },
  requestService: { en: 'Service page: main button', ar: 'صفحة الخدمة: الزر الرئيسي' },
  videoTitle: { en: 'Service page: video heading ([brackets] highlight)', ar: 'صفحة الخدمة: عنوان الفيديو ([الأقواس] للإبراز)' },
  watchVideo: { en: 'Service page: button that plays the video', ar: 'صفحة الخدمة: الزر الذي يشغّل الفيديو' },
  playVideo: { en: 'Video: play button', ar: 'الفيديو: زر التشغيل' },
  watchAgain: { en: 'Video: button at the end to watch again', ar: 'الفيديو: زر المشاهدة مرة أخرى في النهاية' },
  videoBadge: { en: 'Service cards: badge when the service has a video', ar: 'بطاقات الخدمات: شارة الخدمة التي لها فيديو' },
  videoInOther: { en: 'Video: note when the video is in the other language', ar: 'الفيديو: ملاحظة عندما يكون الفيديو باللغة الأخرى' },
}

/** Every fixed interface text on the site, editable here. Empty fields use the default shown in grey. */
const uiTextFields = (Object.keys(ui.en) as (keyof UiStrings)[]).map((key) => ({
  name: key,
  type: 'text' as const,
  localized: true,
  label: uiLabels[key],
  admin: { placeholder: `${ui.en[key]} / ${ui.ar[key]}` },
}))

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: { en: 'Site settings', ar: 'إعدادات الموقع' },
  admin: { group: { en: 'Site', ar: 'الموقع' } },
  access: { read: loggedIn },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Brand', ar: 'الهوية' },
          fields: [
            {
              name: 'siteName',
              type: 'text',
              localized: true,
              defaultValue: 'HAXM.AI',
              admin: {
                description: {
                  en: 'Used after page titles in the browser tab, in shared links and in the copyright line.',
                  ar: 'يظهر بعد عنوان الصفحة في تبويب المتصفح وفي الروابط المشاركة وفي سطر حقوق النشر.',
                },
              },
            },
            {
              name: 'tagline',
              type: 'text',
              localized: true,
              admin: {
                description: {
                  en: 'Shown large at the end of the footer, as a sign-off.',
                  ar: 'تظهر بخط كبير في نهاية التذييل كخاتمة للصفحة.',
                },
              },
            },
            {
              name: 'logoOverride',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: {
                  en: 'Leave empty to use the official brand-kit logo: English on English pages, Arabic on Arabic pages, dark letters in the light header and light letters in the dark footer. An uploaded logo shows in both places, so pick one that reads on light and on dark.',
                  ar: 'اتركه فارغًا لاستخدام الشعار الرسمي من دليل الهوية: الإنجليزي في الصفحات الإنجليزية والعربي في العربية، بحروف داكنة في رأس الصفحة الفاتح وفاتحة في التذييل الداكن. الشعار المرفوع يظهر في المكانين، فاختر شعارًا يُقرأ على الفاتح والداكن.',
                },
              },
            },
            {
              name: 'announcement',
              type: 'group',
              label: { en: 'Announcement bar', ar: 'شريط الإعلان' },
              admin: {
                description: {
                  en: 'A thin bar above the menu for news or an offer. While the section its link points at is hidden, the bar is hidden too.',
                  ar: 'شريط رفيع فوق القائمة لخبر أو عرض. ويختفي الشريط ما دام القسم الذي يشير إليه رابطه مخفيًا.',
                },
              },
              fields: [
                { name: 'enabled', type: 'checkbox', defaultValue: false },
                { name: 'text', type: 'text', localized: true },
                {
                  type: 'row',
                  fields: [
                    { name: 'linkLabel', type: 'text', localized: true, admin: { width: '50%' } },
                    { name: 'href', type: 'text', validate: validateHref, admin: { width: '50%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Navigation', ar: 'القائمة' },
          fields: [
            {
              name: 'navLinks',
              type: 'array',
              maxRows: 8,
              admin: {
                description: {
                  en: 'The menu at the top. Drag to reorder. Five or six links read best.',
                  ar: 'القائمة في الأعلى. اسحب لتغيير الترتيب. خمسة أو ستة روابط هي الأنسب.',
                },
              },
              fields: [linkRow({ en: '#services or /about', ar: '\u200E#services\u200F أو \u200E/about' })],
            },
            {
              name: 'headerCta',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', localized: true, admin: { width: '50%' } },
                    {
                      name: 'href',
                      type: 'text',
                      validate: validateHref,
                      admin: { width: '50%', description: { en: '#contact or /about', ar: '\u200E#contact\u200F أو \u200E/about' } },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Contact', ar: 'التواصل' },
          fields: [
            {
              name: 'email',
              type: 'email',
              admin: {
                description: {
                  en: 'Shown beside the contact forms and in the footer. Leave it empty until the company has one.',
                  ar: 'يظهر بجانب نماذج التواصل وفي أسفل الموقع. اتركه فارغًا إلى أن يكون للشركة بريد.',
                },
              },
            },
            {
              name: 'phone',
              type: 'text',
              validate: validatePhone,
              admin: {
                description: {
                  en: 'Shown beside the contact forms and in the footer; pressing it starts a call. Type it as 05XXXXXXXX, and the site shows it as +966 5X XXX XXXX.',
                  ar: 'يظهر بجانب نماذج التواصل وفي أسفل الموقع، والضغط عليه يبدأ الاتصال. اكتبه بصيغة 05XXXXXXXX، وسيظهر في الموقع بالصيغة الدولية \u200E+966 5X XXX XXXX\u200E.',
                },
              },
            },
            {
              name: 'whatsappNumber',
              type: 'text',
              validate: validatePhone,
              admin: {
                description: {
                  en: 'The number that receives WhatsApp messages, e.g. 05XXXXXXXX. Leave it empty to hide WhatsApp.',
                  ar: 'الرقم الذي يستقبل رسائل واتساب، مثل 05XXXXXXXX. اتركه فارغًا لإخفاء واتساب.',
                },
              },
            },
            {
              name: 'whatsappMessage',
              type: 'text',
              localized: true,
              admin: { description: { en: 'Prefilled message.', ar: 'رسالة جاهزة تظهر للزائر عند فتح المحادثة.' } },
            },
            { name: 'showFloatingWhatsApp', type: 'checkbox', defaultValue: true },
            {
              name: 'location',
              type: 'text',
              localized: true,
              admin: {
                description: {
                  en: 'The cities you serve, or your office address. Shown beside the contact forms and in the footer.',
                  ar: 'المدن التي تخدمها، أو عنوان مكتبك. يظهر بجانب نماذج التواصل وفي أسفل الموقع.',
                },
              },
            },
            {
              name: 'socialLinks',
              type: 'array',
              admin: {
                description: {
                  en: 'Shown in the footer. Once an account is open, add a row for it: choose the network and paste the link of the account.',
                  ar: 'تظهر في أسفل الموقع. بعد فتح أي حساب أضف له صفًا: اختر المنصة، والصق رابط الحساب.',
                },
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      type: 'select',
                      required: true,
                      options: Object.entries(socialPlatforms).map(([value, label]) => ({ label, value })),
                      admin: { width: '30%' },
                    },
                    { name: 'url', type: 'text', required: true, validate: validateWebUrl, admin: { width: '70%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Footer', ar: 'التذييل' },
          fields: [
            { name: 'footerText', type: 'textarea', localized: true },
            {
              name: 'footerColumns',
              type: 'array',
              maxRows: 4,
              admin: {
                description: { en: 'Columns of links in the footer, each with its own title.', ar: 'أعمدة روابط في التذييل، لكل عمود عنوانه.' },
              },
              fields: [
                { name: 'title', type: 'text', localized: true, required: true },
                { name: 'links', type: 'array', fields: [linkRow()] },
              ],
            },
            {
              name: 'showPagesInFooter',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description: {
                  en: 'Also list the pages marked "Show in footer" (About, Privacy…).',
                  ar: 'اعرض أيضًا الصفحات المحدد لها «إظهار في التذييل» (من نحن، الخصوصية…).',
                },
              },
            },
            {
              name: 'pagesColumnTitle',
              type: 'text',
              localized: true,
              admin: {
                condition: (data) => data?.showPagesInFooter !== false,
                description: { en: 'Empty uses the interface text.', ar: 'إذا تُرك فارغًا يُستخدم نص الواجهة.' },
              },
            },
            {
              name: 'contactColumnTitle',
              type: 'text',
              localized: true,
              admin: { description: { en: 'Empty uses the interface text.', ar: 'إذا تُرك فارغًا يُستخدم نص الواجهة.' } },
            },
            {
              name: 'bottomLinks',
              type: 'array',
              admin: {
                description: { en: 'Small links on the last line, e.g. Privacy, Terms.', ar: 'روابط صغيرة في السطر الأخير، مثل الخصوصية والشروط.' },
              },
              fields: [linkRow()],
            },
            {
              name: 'copyright',
              type: 'text',
              localized: true,
              admin: { description: { en: 'The year is added automatically.', ar: 'تُضاف السنة تلقائيًا.' } },
            },
          ],
        },
        {
          label: { en: 'Search engines', ar: 'محركات البحث' },
          description: {
            en: 'What search engines and social apps show for the homepage, and for any page that leaves its own fields empty.',
            ar: 'ما تعرضه محركات البحث وتطبيقات التواصل للصفحة الرئيسية، ولأي صفحة تُركت حقولها فارغة.',
          },
          fields: [
            ...searchTexts({ nameAdded: false }),
            {
              name: 'ogImage',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: {
                  en: 'Shown when a link to the site is shared. Leave empty to use the brand-kit og-image.png.',
                  ar: 'تظهر عند مشاركة رابط الموقع. اتركها فارغة لاستخدام صورة og-image.png من دليل الهوية.',
                },
              },
            },
            {
              name: 'googleVerification',
              type: 'text',
              validate: validateVerification,
              hooks: { beforeValidate: [formatVerification] },
              admin: {
                description: {
                  en: 'Shows Google that the site is yours. In Google Search Console, add the address of the site as a "URL prefix", open "HTML tag", paste the tag here and save, then press Verify there. After that you can send it the sitemap (sitemap.xml) and follow how the site does in the results.',
                  ar: 'يثبت لـ Google أن الموقع لك. في Google Search Console أضف عنوان الموقع بطريقة «بادئة عنوان URL»، وافتح «علامة HTML»، والصق العلامة هنا واحفظ، ثم اضغط «تحقُّق» هناك. بعدها يمكنك إرسال خريطة الموقع (sitemap.xml) ومتابعة ظهور الموقع في النتائج.',
                },
              },
            },
            {
              name: 'bingVerification',
              type: 'text',
              validate: validateVerification,
              hooks: { beforeValidate: [formatVerification] },
              admin: {
                description: {
                  en: 'Shows Bing that the site is yours; Yahoo uses its results too. In Bing Webmaster Tools, add the site, choose "HTML Meta Tag", paste the tag here and save, then press Verify there.',
                  ar: 'يثبت لـ Bing أن الموقع لك، ونتائج Bing تظهر في Yahoo أيضًا. في Bing Webmaster Tools أضف الموقع واختر «HTML Meta Tag»، والصق العلامة هنا واحفظ، ثم اضغط «Verify» هناك.',
                },
              },
            },
          ],
        },
        {
          label: { en: 'Interface texts', ar: 'نصوص الواجهة' },
          description: {
            en: 'Small fixed texts: buttons, form messages, labels for screen readers, the 404 page. Leave a field empty to keep the default shown in grey.',
            ar: 'النصوص الصغيرة الثابتة: الأزرار، رسائل النموذج، تسميات قارئ الشاشة، صفحة 404. اترك الحقل فارغًا لاستخدام النص الافتراضي الظاهر بالرمادي.',
          },
          fields: [{ name: 'uiTexts', type: 'group', label: false, fields: uiTextFields }],
        },
      ],
    },
    {
      name: 'contentVersion',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: { en: 'Used by site updates. Leave as is.', ar: 'تستخدمه تحديثات الموقع. اتركه كما هو.' },
      },
    },
  ],
}
