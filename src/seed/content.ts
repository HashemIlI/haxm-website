/**
 * The site copy, Arabic and English (content version 8, December 2026). The seed fills a new site
 * with it, and v8.ts gives an existing site the same wording wherever a seeded text is unchanged.
 * Everything here becomes editable in the dashboard; this file is only the starting point, and a
 * change here reaches an existing site only through a new step in upgrade.ts.
 * Rules from the brand plan: no invented clients, logos, numbers or testimonials. The tone, the
 * terms and the service area (Riyadh, Makkah and Jeddah) are in CLAUDE.md, "Content rules".
 */
import { doc, h, p, ul } from './lexical'
import type { PlaceholderSpec } from './media'
import { services as serviceTexts } from './services'
import { heroPhoto, logoStripBlock, t } from './v2'
import { ctaArt, existingSlots, heroArt, serviceData, servicesPageArt } from './v4'

type ImageFn = (spec: PlaceholderSpec) => Promise<number>

export const content = async (image: ImageFn) => {
  const [t1, t2, t3, t4, t5, t6] = existingSlots.sectors
  const [u1, u2, u3] = existingSlots.useCases
  const img = {
    heroArt: await image(heroArt),
    retail: await image({ label: 'Retail and e-commerce', alt: t('قطاع التجزئة والتجارة الإلكترونية', 'Retail and e-commerce sector'), slot: t1 }),
    utilities: await image({ label: 'Utilities and water', alt: t('قطاع المرافق والمياه', 'Utilities and water sector'), slot: t2 }),
    health: await image({ label: 'Healthcare', alt: t('قطاع الرعاية الصحية', 'Healthcare sector'), slot: t3 }),
    education: await image({ label: 'Education and training', alt: t('قطاع التعليم والتدريب', 'Education and training sector'), slot: t4 }),
    logistics: await image({ label: 'Logistics', alt: t('قطاع النقل والخدمات اللوجستية', 'Logistics sector'), slot: t5 }),
    services: await image({ label: 'Professional services', alt: t('قطاع الخدمات المهنية', 'Professional services sector'), slot: t6 }),
    ucSupport: await image({ label: 'Support assistant', alt: t('مساعد خدمة العملاء أثناء العمل', 'Customer support assistant in use'), slot: u1 }),
    ucOps: await image({ label: 'Unified operations report', alt: t('تقرير تشغيلي موحد', 'Unified operations report'), slot: u2 }),
    ucCalls: await image({ label: 'Call review', alt: t('مراجعة المكالمات الصوتية', 'Call review'), slot: u3 }),
    founder: await image({ label: 'Founder photo', alt: t('صورة المؤسس', 'Founder photo'), size: { width: 1000, height: 1200 }, slot: existingSlots.founder }),
    people: await image({
      ...heroPhoto,
      alt: t('صورة مؤقتة: جلسة تدريب لفريق عمل في مكتب', 'Temporary picture: a team training session in an office'),
      slot: existingSlots.heroPhoto,
    }),
    servicesPage: await image(servicesPageArt),
    cta: await image(ctaArt),
  }

  const services = []
  for (const s of serviceTexts) services.push(await serviceData(s, image))

  const sectors = [
    {
      name: t('التجزئة والتجارة الإلكترونية', 'Retail and e-commerce'),
      description: t('خدمة عملاء آلية بالعربية، وتقارير موحدة للمبيعات والمخزون.', 'Automated customer service in Arabic, with unified sales and stock reporting.'),
      icon: 'shopping',
      image: img.retail,
      order: 1,
    },
    {
      name: t('المرافق والمياه', 'Utilities and water'),
      description: t('تقارير تشغيلية موحدة من مصادر متعددة، ومتابعة مستمرة لمؤشرات الأداء.', 'Unified operational reporting from multiple sources, with continuous KPI tracking.'),
      icon: 'droplets',
      image: img.utilities,
      order: 2,
    },
    {
      name: t('الرعاية الصحية', 'Healthcare'),
      description: t('أتمتة المهام الإدارية، والرد على الاستفسارات المتكررة للمراجعين.', 'Automation of administrative tasks and answers to routine patient enquiries.'),
      icon: 'heart-pulse',
      image: img.health,
      order: 3,
    },
    {
      name: t('التعليم والتدريب', 'Education and training'),
      description: t('مساعدات تعليمية بالعربية، وتقييم آلي للمقابلات والتدريب.', 'Arabic learning assistants, and automated assessment of interviews and training.'),
      icon: 'graduation',
      image: img.education,
      order: 4,
    },
    {
      name: t('النقل والخدمات اللوجستية', 'Transport and logistics'),
      description: t('لوحات لمتابعة الشحنات، وتحديثات آلية تصل إلى العملاء.', 'Shipment tracking dashboards and automated updates for customers.'),
      icon: 'truck',
      image: img.logistics,
      order: 5,
    },
    {
      name: t('الخدمات المهنية', 'Professional services'),
      description: t('بحث فوري في العقود والمستندات الداخلية، مع توثيق المصدر.', 'Instant search across contracts and internal documents, with the source cited.'),
      icon: 'building',
      image: img.services,
      order: 6,
    },
  ]

  const useCases = [
    {
      title: t('مساعد خدمة عملاء يستند إلى سياسات الشركة', 'A support assistant grounded in company policies'),
      tag: t('خدمة العملاء', 'Customer service'),
      problem: t(
        'يجيب فريق الدعم عن الأسئلة نفسها يوميًا، وتختلف الإجابة من موظف إلى آخر.',
        'The support team answers the same questions every day, and the answers vary from one employee to another.',
      ),
      solution: t(
        'مساعد يبحث في سياسات الشركة وأدلتها، ويجيب بالعربية مع ذكر المصدر، ويحوّل الحالات المعقدة إلى موظف مختص.',
        'An assistant searches the company’s policies and guides, answers in Arabic with the source, and refers complex cases to a specialist.',
      ),
      result: t(
        'إجابات موحدة على مدار الساعة، ووقت أطول للفريق في الحالات التي تتطلب خبرته.',
        'Consistent answers around the clock, and more time for the team on the cases that need their expertise.',
      ),
      image: img.ucSupport,
      order: 1,
    },
    {
      title: t('تقرير تشغيلي موحد بدل عشرات الملفات', 'One operations report in place of dozens of files'),
      tag: t('تحليلات البيانات', 'Data analytics'),
      problem: t(
        'يرسل كل فرع ملف Excel بصيغة مختلفة، ويستغرق إعداد التقرير الأسبوعي أيامًا.',
        'Each branch submits an Excel file in its own format, and the weekly report takes days to compile.',
      ),
      solution: t(
        'نوحّد الملفات في قاعدة بيانات واحدة، ونبني لوحة معلومات على Power BI تُحدَّث تلقائيًا.',
        'We consolidate the files into a single dataset and build a Power BI dashboard that refreshes automatically.',
      ),
      result: t('تطّلع الإدارة على الأرقام نفسها في الوقت نفسه.', 'Management works from the same figures at the same time.'),
      image: img.ucOps,
      order: 2,
    },
    {
      title: t('تقييم جودة المكالمات بالعربية', 'Call quality review in Arabic'),
      tag: t('صوت العميل', 'Voice of customer'),
      problem: t('المراجعة اليدوية لجودة المكالمات بطيئة، ولا تغطي سوى عينة محدودة.', 'Manual call quality review is slow and covers only a limited sample.'),
      solution: t(
        'نموذج يحوّل المكالمات إلى نص، ويستخرج النقاط المهمة، ويوثّق كل ملاحظة بمقطعها من المكالمة.',
        'A model transcribes the calls, extracts the key points and supports every finding with evidence from the call itself.',
      ),
      result: t('مراجعة أوسع وأسرع، تستند إلى أدلة واضحة.', 'Broader, faster review based on clear evidence.'),
      image: img.ucCalls,
      order: 3,
    },
  ]

  const faqs = [
    {
      q: t('هل تدعم حلولكم اللغة العربية؟', 'Do your solutions support Arabic?'),
      a: t(
        'نعم. نصمّم الحلول بالعربية أولًا، وتعمل بالإنجليزية كذلك، ونختبرها على اللهجات السعودية وغيرها من اللهجات الشائعة بين عملائك.',
        'Yes. We design in Arabic first, with English supported as well, and test on Saudi dialects and the other dialects your customers use.',
      ),
    },
    {
      q: t('أين تُحفظ بيانات مؤسستنا؟', 'Where is our data stored?'),
      a: t(
        'نتفق معك على مكان الحفظ قبل بدء المشروع: على خوادمك أو في سحابة تختارها. ويمكن تشغيل النماذج داخل بيئتك دون إرسال البيانات إلى أي جهة خارجية.',
        'We agree on this before the project begins: on your servers or in a cloud you choose. Models can also run inside your environment, with no data sent to any outside party.',
      ),
    },
    {
      q: t('كم يستغرق تنفيذ المشروع؟', 'How long does a project take?'),
      a: t(
        'تعتمد المدة على نطاق المشروع. نبدأ عادةً بنسخة أولى محدودة النطاق تختبرها على بياناتك، ثم نوسّعها على مراحل متفق عليها.',
        'It depends on the scope. We usually begin with a focused first version that you test on your own data, then extend it in agreed stages.',
      ),
    },
    {
      q: t('هل نحتاج إلى فريق تقني داخلي؟', 'Do we need an in-house technical team?'),
      a: t(
        'لا. نتولى البناء والتشغيل، وندرّب فريقك على الاستخدام، ونواصل تقديم الدعم بعد الإطلاق.',
        'No. We handle development and launch, train your team and continue to provide support afterwards.',
      ),
    },
    {
      q: t('كيف نبدأ؟', 'How do we get started?'),
      a: t(
        'احجز استشارة مجانية مدتها 30 دقيقة. نناقش احتياجك، ثم نقدّم لك مقترحًا واضحًا قبل أي التزام.',
        'Book a free 30-minute consultation. We discuss what you need, then propose a clear solution before any commitment.',
      ),
    },
    {
      q: t('هل تتكامل الحلول مع أنظمتنا الحالية؟', 'Do your solutions integrate with our current systems?'),
      a: t(
        'نعم. نربط الحل بالأنظمة والملفات التي تستخدمها اليوم بدلًا من استبدالها.',
        'Yes. We connect to the systems and files you already use instead of replacing them.',
      ),
    },
    {
      q: t('في أي المدن تقدّمون خدماتكم؟', 'Which cities do you serve?'),
      a: t(
        'نقدّم خدماتنا في الرياض ومكة المكرمة وجدة. أخبرنا بمدينتك عند حجز الاستشارة، ونتفق معك على طريقة العمل المناسبة لفريقك.',
        'We serve Riyadh, Makkah and Jeddah. Tell us your city when you book a consultation, and we will agree on the way of working that suits your team.',
      ),
    },
  ].map((f, i) => ({ question: f.q, answer: f.a, order: i + 1 }))

  const pages = [
    {
      slug: 'about',
      title: t('من نحن', 'About us'),
      showInFooter: true,
      heroImage: img.founder,
      content: {
        __bi: true as const,
        ar: doc([
          p(
            'هاكزم (HAXM.AI) شركة متخصصة في حلول الذكاء الاصطناعي للأعمال. نصمّم وننفّذ وكلاء الذكاء الاصطناعي وحلول الأتمتة والتحليلات بالعربية أولًا، للشركات والجهات الحكومية في الرياض ومكة المكرمة وجدة.',
          ),
          h('نهجنا'),
          p('نؤمن بأن قيمة الذكاء الاصطناعي تُقاس بأثره في العمل اليومي. لذلك نبدأ من احتياج محدد، ونبني نسخة أولى تُختبر على بيانات فعلية، ثم نربطها بأنظمتك ونقيس نتائجها.'),
          h('ما نقدّمه'),
          ul([
            'وكلاء الذكاء الاصطناعي لخدمة العملاء، ومساعدات المعرفة المؤسسية',
            'أتمتة المستندات والعمليات وسير العمل',
            'تحليلات البيانات والتقارير والتنبؤ بالطلب',
            'تحليل المكالمات والرؤية الحاسوبية وكشف الاحتيال',
            'ذكاء اصطناعي خاص داخل بيئتك',
          ]),
          h('التزاماتنا'),
          ul([
            'اتفاقية عدم إفصاح قبل مشاركة أي ملف',
            'اتفاق على مكان حفظ البيانات قبل بدء المشروع',
            'تدريب فريقك ومواصلة الدعم بعد الإطلاق',
            'تواصل مباشر مع المهندس المسؤول عن مشروعك',
          ]),
          h('مناطق الخدمة'),
          p('نقدّم خدماتنا في الرياض ومكة المكرمة وجدة.'),
        ]),
        en: doc([
          p(
            'HAXM.AI specialises in artificial intelligence for business. We design and deploy Arabic-first AI agents, automation and analytics for companies and government entities in Riyadh, Makkah and Jeddah.',
          ),
          h('Our approach'),
          p(
            'We believe the value of AI is measured by its effect on everyday work. We start from a specific need, build a first version that is tested on real data, then connect it to your systems and measure the results.',
          ),
          h('What we offer'),
          ul([
            'AI agents for customer service and enterprise knowledge assistants',
            'Document, workflow and process automation',
            'Data analytics, reporting and demand forecasting',
            'Call analytics, computer vision and fraud detection',
            'Private AI in your environment',
          ]),
          h('Our commitments'),
          ul([
            'A non-disclosure agreement signed before you share any files',
            'Agreement on where your data is stored before the project begins',
            'Training for your team and continued support after launch',
            'Direct access to the engineer responsible for your project',
          ]),
          h('Service area'),
          p('We serve organisations in Riyadh, Makkah and Jeddah.'),
        ]),
      },
      seo: {
        metaTitle: t('من نحن: ذكاء اصطناعي للأعمال بالعربية أولًا', 'About us: Arabic-first AI for business'),
        metaDescription: t(
          'تعرّف على هاكزم، شركة حلول الذكاء الاصطناعي للأعمال، ومنهجيتها والتزاماتها تجاه عملائها في الرياض ومكة المكرمة وجدة.',
          'HAXM.AI designs and deploys Arabic-first AI for business in Riyadh, Makkah and Jeddah. Learn about our approach and our commitments.',
        ),
      },
    },
    {
      slug: 'services',
      title: t('خدمات الذكاء الاصطناعي في [الرياض ومكة وجدة]', 'AI services in [Riyadh, Makkah and Jeddah]'),
      intro: t(
        'خدمات متخصصة للشركات والجهات الحكومية، من خدمة العملاء بالعربية إلى المستندات والتحليلات والذكاء الاصطناعي الخاص. توضّح كل صفحة المخرجات ومراحل التنفيذ.',
        'Specialised services for companies and government entities, from Arabic customer service to documents, analytics and private AI. Each page sets out the deliverables and how we work.',
      ),
      heroImage: img.servicesPage,
      showInFooter: false,
      seo: {
        metaTitle: t('خدمات الذكاء الاصطناعي في الرياض ومكة وجدة', 'AI services in Riyadh, Makkah and Jeddah'),
        metaDescription: t(
          'وكلاء لخدمة العملاء، ومساعد للمعرفة، وأتمتة للمستندات والعمليات، وتحليلات وتنبؤ، وذكاء اصطناعي خاص، للشركات والجهات في الرياض ومكة المكرمة وجدة.',
          'AI customer service, knowledge assistants, document and workflow automation, analytics, forecasting and private AI for organisations in Riyadh, Makkah and Jeddah.',
        ),
      },
      sections: [
        {
          blockType: 'cta',
          anchorId: 'cta',
          title: t('نساعدك على اختيار [الخدمة المناسبة]', 'We help you choose [the right service]'),
          intro: t(
            'في استشارة مجانية مدتها 30 دقيقة، نراجع أولوياتك ونقترح من أين تبدأ.',
            'In a free 30-minute consultation, we review your priorities and recommend where to start.',
          ),
          primary: { label: t('احجز استشارة مجانية', 'Book a free consultation'), href: '/#contact' },
          showWhatsApp: true,
          whatsAppLabel: t('تواصل عبر واتساب', 'Contact us on WhatsApp'),
          image: img.cta,
        },
      ],
    },
    {
      slug: 'privacy',
      title: t('سياسة الخصوصية', 'Privacy policy'),
      showInFooter: true,
      content: {
        __bi: true as const,
        ar: doc([
          p('توضّح هذه الصفحة البيانات التي نجمعها عبر الموقع، وكيف نستخدمها، وكيف تطلب حذفها.'),
          h('البيانات التي نجمعها'),
          p(
            'عند إرسال نموذج التواصل نحفظ الاسم والبريد الإلكتروني واسم الجهة ورقم الجوال والخدمة المطلوبة ونص الرسالة، ونستخدمها للرد على طلبك فقط.',
          ),
          h('مشاركة البيانات'),
          p('لا نبيع بياناتك، ولا نشاركها مع أي طرف لأغراض تسويقية.'),
          h('التواصل وحذف البيانات'),
          p(
            'لطلب حذف بياناتك أو الاستفسار عنها، اتصل بنا على الرقم الموضّح أسفل هذه الصفحة، أو راسلنا عبر واتساب، أو اكتب لنا من خلال نموذج التواصل في الموقع.',
          ),
        ]),
        en: doc([
          p('This page explains what information we collect through the site, how we use it and how to ask us to delete it.'),
          h('Information we collect'),
          p(
            'When you submit the contact form, we store your name, email address, organisation, phone number, the service you are interested in and your message. We use them only to respond to your request.',
          ),
          h('How information is shared'),
          p('We do not sell your data or share it with any party for marketing purposes.'),
          h('Contact and deletion'),
          p(
            'To request the deletion of your data, or to ask about it, call us on the number at the bottom of this page, message us on WhatsApp or write to us through the contact form on the site.',
          ),
        ]),
      },
    },
  ]

  const settings = {
    siteName: t('هاكزم', 'HAXM.AI'),
    tagline: t('ذكاء مصمَّم للأعمال', 'Intelligence Built for Business'),
    announcement: {
      enabled: true,
      text: t(
        'جديد: عرض تجريبي لمساعد يجيب بالعربية من ملفات شركة، مباشرة على الموقع.',
        'New: a live demo of an assistant that answers in Arabic from company files.',
      ),
      linkLabel: t('جرّب الآن', 'Try it now'),
      href: '#demo',
    },
    navLinks: [
      { label: t('الخدمات', 'Services'), href: '/services' },
      { label: t('العرض التجريبي', 'Live demo'), href: '#demo' },
      { label: t('منهجيتنا', 'Our approach'), href: '#how-we-work' },
      { label: t('القطاعات', 'Sectors'), href: '#sectors' },
      { label: t('الأسئلة الشائعة', 'FAQ'), href: '#faq' },
    ],
    headerCta: { label: t('احجز استشارة', 'Book a consultation'), href: '#contact' },
    // The phone and WhatsApp numbers come from src/seed/v10.ts. The email and social links are filled in the dashboard
    // (Site settings > Contact).
    // They are left out here so `pnpm seed:force` never wipes them.
    whatsappMessage: t('مرحبًا، أرغب في معرفة المزيد عن خدمات هاكزم.', 'Hello, I would like to know more about HAXM.AI’s services.'),
    showFloatingWhatsApp: true,
    location: t('الرياض ومكة المكرمة وجدة، المملكة العربية السعودية', 'Riyadh, Makkah and Jeddah, Saudi Arabia'),
    footerText: t(
      'وكلاء ذكاء اصطناعي وأتمتة وتحليلات بالعربية أولًا، للشركات والجهات الحكومية في المملكة.',
      'Arabic-first AI agents, automation and analytics for companies and government entities in Saudi Arabia.',
    ),
    footerColumns: [
      {
        title: t('الخدمات', 'Services'),
        links: [
          { label: t('وكلاء خدمة العملاء', 'AI customer service'), href: '/services/customer-service-agents' },
          { label: t('مساعد المعرفة', 'Knowledge assistant'), href: '/services/knowledge-assistant' },
          { label: t('أتمتة المستندات', 'Document automation'), href: '/services/document-automation' },
          { label: t('التحليلات والتقارير', 'Analytics and reporting'), href: '/services/data-analytics' },
          { label: t('جميع الخدمات', 'All services'), href: '/services' },
        ],
      },
      {
        title: t('استكشف', 'Explore'),
        links: [
          { label: t('العرض التجريبي', 'Live demo'), href: '#demo' },
          { label: t('منهجيتنا', 'Our approach'), href: '#how-we-work' },
          { label: t('القطاعات', 'Sectors'), href: '#sectors' },
          { label: t('الأسئلة الشائعة', 'FAQ'), href: '#faq' },
        ],
      },
    ],
    showPagesInFooter: true,
    pagesColumnTitle: t('الشركة', 'Company'),
    contactColumnTitle: t('تواصل معنا', 'Contact us'),
    bottomLinks: [{ label: t('سياسة الخصوصية', 'Privacy policy'), href: '/privacy' }],
    copyright: t('هاكزم HAXM.AI', 'HAXM.AI'),
    metaTitle: t('هاكزم HAXM.AI · شركة ذكاء اصطناعي تخدم الرياض ومكة وجدة', 'HAXM.AI · AI company serving Riyadh, Makkah and Jeddah'),
    metaDescription: t(
      'هاكزم شركة حلول ذكاء اصطناعي للأعمال في السعودية: وكلاء لخدمة العملاء، ومساعدات معرفة، وأتمتة، وتحليلات وتنبؤ، بالعربية أولًا في الرياض ومكة المكرمة وجدة.',
      'HAXM.AI delivers Arabic-first AI for business in Saudi Arabia: AI agents, knowledge assistants, automation and analytics, in Riyadh, Makkah and Jeddah.',
    ),
  }

  const homepage = {
    sections: [
      {
        blockType: 'hero',
        anchorId: 'top',
        eyebrow: t('حلول الذكاء الاصطناعي للمؤسسات', 'Enterprise AI solutions'),
        headline: t('ذكاء [مصمَّم] للأعمال', 'Intelligence [built] for business'),
        subheadline: t(
          'نصمّم وننفّذ وكلاء الذكاء الاصطناعي وحلول الأتمتة والتحليلات، بالعربية أولًا ووفق طريقة عمل مؤسستك، في الرياض ومكة المكرمة وجدة.',
          'We design and deploy Arabic-first AI agents, automation and analytics around the way your organisation works, in Riyadh, Makkah and Jeddah.',
        ),
        primary: { label: t('احجز استشارة مجانية', 'Book a free consultation'), href: '#contact' },
        secondary: { label: t('جرّب العرض التجريبي', 'Try the live demo'), href: '#demo' },
        visual: 'orbit',
        art: img.heroArt,
        orbitTags: [
          { label: t('وكلاء خدمة العملاء', 'AI customer service'), href: '/services/customer-service-agents' },
          { label: t('مساعد المعرفة', 'Knowledge assistant'), href: '/services/knowledge-assistant' },
          { label: t('أتمتة المستندات', 'Document automation'), href: '/services/document-automation' },
          { label: t('تحليل المكالمات', 'Call analytics'), href: '/services/voice-of-customer' },
          { label: t('التنبؤ بالطلب', 'Demand forecasting'), href: '/services/forecasting' },
          { label: t('ذكاء اصطناعي خاص', 'Private AI'), href: '/services/private-ai' },
        ],
        // The picture and the assistant window are kept for the hero's other visuals, if an editor switches to one.
        image: img.people,
        showScrollCue: true,
        console: {
          title: t('مساعد هاكزم', 'HAXM.AI assistant'),
          status: t('متصل', 'Online'),
          question: t('ما المدة المتاحة لاسترجاع المنتج؟', 'How many days do I have to return a product?'),
          answer: t(
            'يمكنك استرجاع المنتج خلال 14 يومًا من تاريخ الاستلام، بشرط أن يكون في عبوته الأصلية ومعه الفاتورة.',
            'You can return it within 14 days of delivery, provided it is in its original packaging with the invoice.',
          ),
          source: t('سياسة الاسترجاع، صفحة 2', 'Returns policy, page 2'),
          tags: [
            { text: t('بالعربية والإنجليزية', 'Arabic and English') },
            { text: t('من ملفاتك المعتمدة', 'From your approved files') },
            { text: t('موثّقة بالمصدر', 'Source cited') },
          ],
          sideCards: [
            { label: t('اللغة', 'Language'), value: t('العربية أولًا', 'Arabic-first') },
            { label: t('مكان حفظ البيانات', 'Data location'), value: t('على خوادمك', 'On your servers') },
          ],
        },
        highlights: [
          { text: t('العربية أولًا', 'Arabic-first') },
          { text: t('بياناتك تحت سيطرتك', 'Data under your control') },
          { text: t('من النسخة الأولى إلى التشغيل', 'From pilot to production') },
        ],
      },
      { ...logoStripBlock, title: t('التقنيات التي نعمل بها', 'Technologies we work with') },
      {
        blockType: 'problem',
        anchorId: 'problem',
        eyebrow: t('التحدي', 'The challenge'),
        title: t('العمل الروتيني يستهلك [وقت فريقك]', 'Routine work is consuming [your team’s time]'),
        intro: t('أربعة تحديات تتكرر في المؤسسات باختلاف قطاعاتها وأحجامها.', 'Four challenges that recur in organisations of every size and sector.'),
        items: [
          {
            icon: 'search',
            title: t('معرفة يصعب الوصول إليها', 'Knowledge that is hard to reach'),
            description: t(
              'السياسات والأدلة موزعة بين ملفات كثيرة، فيلجأ الموظف إلى سؤال زملائه بدل الرجوع إلى المصدر.',
              'Policies and guides are spread across many files, so employees ask a colleague instead of checking the source.',
            ),
          },
          {
            icon: 'workflow',
            title: t('مهام يدوية متكررة', 'Repetitive manual tasks'),
            description: t(
              'نقل البيانات بين الأنظمة وكتابة رسائل المتابعة يدويًا، يومًا بعد يوم.',
              'Data is copied between systems and follow-ups are written by hand, day after day.',
            ),
          },
          {
            icon: 'chart',
            title: t('تقارير متأخرة ومتفرقة', 'Late and fragmented reports'),
            description: t(
              'البيانات في عشرات ملفات Excel، والقرار ينتظر أيامًا حتى يكتمل التقرير.',
              'Data sits in dozens of Excel files, and decisions wait days for a complete report.',
            ),
          },
          {
            icon: 'languages',
            title: t('أدوات لم تُصمَّم للعربية', 'Tools not designed for Arabic'),
            description: t(
              'حلول جاهزة بُنيت للإنجليزية أولًا، بينما يتواصل عملاؤك بالعربية ولهجاتها.',
              'Off-the-shelf products are built for English first, while your customers communicate in Arabic and its dialects.',
            ),
          },
        ],
      },
      {
        // Numbers taken from promises already on the site: no invented results.
        blockType: 'stats',
        anchorId: 'numbers',
        items: [
          { value: '2', label: t('لغتان في كل حل: العربية والإنجليزية', 'Languages in every solution: Arabic and English') },
          { value: '10', label: t('خدمات متخصصة، من خدمة العملاء إلى الرؤية الحاسوبية', 'Specialised services, from customer service to computer vision') },
          { value: '30', suffix: t('دقيقة', 'min'), label: t('استشارة مجانية لدراسة احتياجك', 'Free consultation to understand your needs') },
          { value: '3', suffix: t('مدن', 'cities'), label: t('نقدّم فيها خدماتنا: الرياض ومكة المكرمة وجدة', 'Our service area: Riyadh, Makkah and Jeddah') },
        ],
      },
      {
        blockType: 'imageText',
        anchorId: 'people',
        eyebrow: t('الإنسان أولًا', 'People first'),
        title: t('فريقك يتخذ القرار، و[الذكاء الاصطناعي] يتولى المهام الروتينية', 'Your team makes the decisions, [AI] handles the routine'),
        intro: t(
          'نصمّم حلولًا تعزّز قدرات موظفيك ولا تحل محلهم: تتولى البحث وإدخال البيانات والمتابعة، ويبقى القرار والعلاقة مع العميل لفريقك.',
          'Our solutions strengthen your people rather than replace them: they take on searching, data entry and follow-up, while decisions and customer relationships stay with your team.',
        ),
        image: img.people,
        imageSide: 'start',
        bullets: [
          { text: t('تدريب عملي لفريقك على كل حل', 'Hands-on training for your team on every solution') },
          { text: t('موافقة بشرية على كل خطوة مهمة', 'Human approval for every important step') },
          { text: t('واجهات عربية واضحة وسهلة الاستخدام', 'Clear, easy-to-use Arabic interfaces') },
        ],
        primary: { label: t('استكشف خدماتنا', 'Explore our services'), href: '/services' },
      },
      {
        blockType: 'services',
        anchorId: 'services',
        eyebrow: t('خدماتنا', 'Our services'),
        title: t('حلول متخصصة [بنتائج واضحة]', 'Specialised solutions with [clear outcomes]'),
        intro: t(
          'من خدمة العملاء وأتمتة المستندات إلى التحليلات والذكاء الاصطناعي الخاص. توضّح صفحة كل خدمة المخرجات ومراحل التنفيذ وأمثلة التطبيق.',
          'From customer service and document automation to analytics and private AI. Each service page sets out what is included, how it is delivered and examples by sector.',
        ),
        limit: 0,
        layout: 'grid',
        outcomeLabel: t('النتيجة', 'Outcome'),
      },
      {
        blockType: 'liveDemo',
        // Hidden for now at the owner's request (December 2026): untick "Hide this section" to show it,
        // and the links that point at it (menu, buttons, footer, announcement bar) show with it.
        hidden: true,
        anchorId: 'demo',
        eyebrow: t('عرض تجريبي', 'Live demo'),
        title: t('مساعد يجيب [بالعربية] من ملفات الشركة', 'An assistant that answers [in Arabic] from company files'),
        intro: t(
          'اسأل عن الاسترجاع أو التوصيل أو الضمان، ولاحظ كيف يجيب المساعد ويوثّق إجابته بالمصدر.',
          'Ask about returns, delivery or the warranty, and see how the assistant answers and cites its source.',
        ),
        companyName: t('مساعد شركة رواء للتجارة (شركة افتراضية)', 'Rawa Trading assistant (fictional company)'),
        disclaimer: t(
          'عرض تجريبي بإجابات معدّة مسبقًا لشركة افتراضية. أما النسخة الفعلية فتعمل على ملفات مؤسستك.',
          'A demonstration with pre-written answers for a fictional company. The real version works from your own files.',
        ),
        inputPlaceholder: t('اكتب سؤالك هنا…', 'Type your question…'),
        greeting: t('أهلًا بك في رواء للتجارة. كيف يمكنني مساعدتك اليوم؟', 'Welcome to Rawa Trading. How can I help you today?'),
        fallbackAnswer: t(
          'لم أجد إجابة عن هذا السؤال في ملفات الشركة. سأحوّلك إلى أحد موظفي خدمة العملاء.',
          'I could not find an answer to that in the company files. I will pass your question to a member of the support team.',
        ),
        knowledge: [
          {
            question: t('ما سياسة الاسترجاع؟', 'What is your returns policy?'),
            keywords: t('استرجاع, ارجاع, استبدال, رجوع, ترجيع', 'return, refund, exchange, returns'),
            answer: t(
              'يمكنك استرجاع المنتج خلال 14 يومًا من الاستلام، بشرط أن يكون في عبوته الأصلية ومعه الفاتورة. ويُعاد المبلغ إلى وسيلة الدفع نفسها خلال 5 أيام عمل.',
              'You can return a product within 14 days of delivery, provided it is in its original packaging with the invoice. Refunds are made to the original payment method within 5 working days.',
            ),
            source: t('سياسة الاسترجاع، صفحة 2', 'Returns policy, page 2'),
          },
          {
            question: t('كم يستغرق التوصيل؟', 'How long does delivery take?'),
            keywords: t('توصيل, شحن, مدة, وصول, يوصل', 'delivery, shipping, ship, arrive'),
            answer: t(
              'يستغرق التوصيل داخل المدينة من يوم إلى يومَي عمل، وإلى بقية المدن من 3 إلى 5 أيام عمل.',
              'Delivery takes 1 to 2 working days within the city, and 3 to 5 working days to other cities.',
            ),
            source: t('دليل الشحن والتوصيل', 'Shipping and delivery guide'),
          },
          {
            question: t('ما مدة الضمان؟', 'How long is the warranty?'),
            keywords: t('ضمان, صيانة, عطل, كفالة', 'warranty, repair, broken, guarantee'),
            answer: t(
              'مدة الضمان على الأجهزة الإلكترونية سنتان، ويشمل عيوب الصناعة. احتفظ بالفاتورة، وتواصل معنا عند حدوث أي عطل.',
              'Electronics carry a two-year warranty against manufacturing defects. Please keep your invoice and contact us if a fault occurs.',
            ),
            source: t('شروط الضمان، البند 3', 'Warranty terms, section 3'),
          },
          {
            question: t('ما مواعيد العمل؟', 'What are your working hours?'),
            keywords: t('مواعيد, ساعات, دوام, مفتوح, وقت', 'hours, open, time, working'),
            answer: t(
              'خدمة العملاء متاحة من الأحد إلى الخميس من 9 صباحًا حتى 9 مساءً، والسبت من 1 ظهرًا حتى 9 مساءً.',
              'Customer service is available Sunday to Thursday, 9 am to 9 pm, and Saturday 1 pm to 9 pm.',
            ),
            source: t('معلومات التواصل', 'Contact information'),
          },
          {
            question: t('ما طرق الدفع المتاحة؟', 'Which payment methods do you accept?'),
            keywords: t('دفع, فيزا, مدى, كاش, تقسيط, سداد', 'pay, payment, card, cash, installments'),
            answer: t(
              'نقبل البطاقات البنكية والدفع عند الاستلام، ويتوفر التقسيط للطلبات التي تزيد على 1000 ريال.',
              'We accept bank cards and cash on delivery. Instalments are available on orders above SAR 1,000.',
            ),
            source: t('الأسئلة الشائعة عن الدفع', 'Payment FAQ'),
          },
        ],
      },
      {
        blockType: 'howWeWork',
        anchorId: 'how-we-work',
        eyebrow: t('منهجية العمل', 'Our approach'),
        title: t('من فهم الاحتياج إلى [قياس الأثر]', 'From understanding the need to [measuring the impact]'),
        intro: t('أربع مراحل بمخرجات محددة، تتابع فيها تقدّم المشروع خطوة بخطوة.', 'Four stages with defined outputs, so you can follow the progress of your project at every step.'),
        steps: [
          {
            icon: 'search',
            title: t('التحليل', 'Understand'),
            description: t(
              'نناقش احتياجك، ونراجع بياناتك وطريقة العمل الحالية، ونتفق على معايير النجاح.',
              'We discuss your needs, review your data and current processes, and agree on success criteria.',
            ),
          },
          {
            icon: 'layers',
            title: t('البناء', 'Build'),
            description: t('نبني نسخة أولى محدودة النطاق تختبرها على بياناتك الفعلية.', 'We build a focused first version that you test on your own data.'),
          },
          {
            icon: 'rocket',
            title: t('التشغيل', 'Launch'),
            description: t('نربط الحل بأنظمتك وندرّب فريقك على استخدامه.', 'We integrate the solution with your systems and train your team to use it.'),
          },
          {
            icon: 'gauge',
            title: t('القياس', 'Measure'),
            description: t(
              'نقيس النتائج وفق المعايير المتفق عليها، ونواصل تطوير الحل.',
              'We measure the results against the agreed criteria and continue to improve the solution.',
            ),
          },
        ],
      },
      {
        blockType: 'sectors',
        anchorId: 'sectors',
        eyebrow: t('القطاعات', 'Sectors'),
        title: t('حلول تلائم [طبيعة قطاعك]', 'Solutions shaped around [your sector]'),
        intro: t('نكيّف كل حل مع إجراءات القطاع ومتطلباته والأنظمة المستخدمة فيه.', 'Each solution is adapted to the procedures, requirements and systems of your sector.'),
        limit: 0,
      },
      {
        blockType: 'useCases',
        anchorId: 'use-cases',
        eyebrow: t('حالات الاستخدام', 'Use cases'),
        title: t('تطبيقات [عملية] لحلولنا', 'Our solutions [in practice]'),
        intro: t('أمثلة توضح التحدي والحل والنتيجة المتوقعة.', 'Examples that set out the challenge, the solution and the expected result.'),
        limit: 0,
        problemLabel: t('التحدي', 'Challenge'),
        solutionLabel: t('الحل', 'Solution'),
        resultLabel: t('النتيجة المتوقعة', 'Expected result'),
      },
      {
        blockType: 'whyUs',
        anchorId: 'why-us',
        eyebrow: t('لماذا هاكزم', 'Why HAXM.AI'),
        title: t('شريك تقني يفهم [سوقك ولغتك]', 'A technology partner that understands your [market and language]'),
        image: img.founder,
        points: [
          {
            title: t('العربية أولًا', 'Arabic-first'),
            description: t('نصمّم حلولنا بالعربية منذ البداية، لا بترجمة لاحقة.', 'We design our solutions in Arabic from the outset, not as a later translation.'),
          },
          {
            title: t('خبرة عملية', 'Practical experience'),
            description: t(
              'نفّذنا مساعدات ذكية وحلول أتمتة ولوحات معلومات ونماذج صوتية، ونوظّف هذه الخبرة في كل مشروع.',
              'We have built AI assistants, automation, dashboards and audio models, and we bring that experience to every project.',
            ),
          },
          {
            title: t('بياناتك تحت سيطرتك', 'Your data under your control'),
            description: t(
              'يمكن تشغيل النماذج على خوادمك، دون إرسال بياناتك إلى أي جهة خارجية.',
              'Models can run on your own servers, with no data sent to any outside party.',
            ),
          },
          {
            title: t('تواصل مباشر مع المهندسين', 'Direct access to engineers'),
            description: t(
              'تتواصل مع المهندس المسؤول عن مشروعك مباشرة، دون وسطاء.',
              'You deal directly with the engineer responsible for your project, with no intermediaries.',
            ),
          },
        ],
      },
      {
        blockType: 'trust',
        anchorId: 'trust',
        eyebrow: t('الأمن والحوكمة', 'Security and governance'),
        title: t('أنت من يحدد [مكان حفظ بياناتك] ومن يطّلع عليها', 'You decide [where your data is stored] and who can access it'),
        points: [
          {
            icon: 'server',
            title: t('على خوادمك أو سحابتك', 'On your servers or in your cloud'),
            description: t('نتفق على مكان حفظ البيانات قبل بدء المشروع.', 'We agree on where data is stored before the project begins.'),
          },
          {
            icon: 'lock',
            title: t('صلاحيات وصول محددة', 'Defined access rights'),
            description: t('يطّلع كل مستخدم على ما يخص دوره فقط.', 'Each user sees only what their role requires.'),
          },
          {
            icon: 'search',
            title: t('إجابات موثّقة بالمصدر', 'Answers with cited sources'),
            description: t('يوضّح المساعد الملف الذي استند إليه في كل إجابة.', 'The assistant shows the file behind every answer.'),
          },
          {
            icon: 'handshake',
            title: t('اتفاقية عدم إفصاح', 'Non-disclosure agreement'),
            description: t('نوقّع اتفاقية عدم الإفصاح قبل أن تشاركنا أي ملف.', 'We sign an NDA before you share any files.'),
          },
        ],
      },
      {
        blockType: 'faq',
        anchorId: 'faq',
        eyebrow: t('الأسئلة الشائعة', 'FAQ'),
        title: t('إجابات عن [أبرز الأسئلة]', 'Answers to [common questions]'),
        limit: 0,
        primary: { label: t('لديك سؤال آخر؟ تواصل معنا', 'Ask another question'), href: '#contact' },
      },
      {
        blockType: 'cta',
        anchorId: 'cta',
        title: t('ابدأ [بخطوة واضحة] نحو الذكاء الاصطناعي', 'Take [a clear first step] with AI'),
        intro: t(
          'احجز استشارة مجانية مدتها 30 دقيقة، نناقش فيها احتياجك ونقترح حلًا مناسبًا لمؤسستك.',
          'Book a free 30-minute consultation. We will discuss your needs and propose a solution that suits your organisation.',
        ),
        primary: { label: t('احجز استشارة مجانية', 'Book a free consultation'), href: '#contact' },
        secondary: { label: t('جرّب العرض التجريبي', 'Try the live demo'), href: '#demo' },
        showWhatsApp: true,
        whatsAppLabel: t('تواصل عبر واتساب', 'Contact us on WhatsApp'),
        image: img.cta,
      },
      {
        blockType: 'contact',
        anchorId: 'contact',
        eyebrow: t('تواصل معنا', 'Contact us'),
        title: t('ناقش [مشروعك] معنا', 'Discuss [your project] with us'),
        intro: t('أخبرنا باحتياجك، وسنرد عليك خلال يوم عمل واحد.', 'Tell us what you need and we will reply within one working day.'),
        labels: {
          name: t('الاسم', 'Name'),
          company: t('الشركة أو الجهة', 'Company or organisation'),
          email: t('البريد الإلكتروني', 'Email'),
          phone: t('رقم الجوال', 'Phone number'),
          service: t('الخدمة المطلوبة', 'Service of interest'),
          message: t('كيف يمكننا مساعدتك؟', 'How can we help?'),
          submit: t('أرسل طلبك', 'Send your request'),
          success: t(
            'شكرًا لك. وصلنا طلبك، وسنرد عليك خلال يوم عمل واحد.',
            'Thank you. We have received your request and will reply within one working day.',
          ),
          error: t('تعذّر إرسال الطلب. يُرجى المحاولة مرة أخرى بعد قليل.', 'We could not send your request. Please try again in a few minutes.'),
        },
      },
    ],
    seo: { metaTitle: settings.metaTitle, metaDescription: settings.metaDescription },
  }

  return { services, sectors, useCases, faqs, pages, settings, homepage }
}
