/**
 * First draft of the site copy, Arabic first. Everything here becomes editable
 * in the dashboard after `pnpm seed`; this file is only the starting point.
 * Rule from the brand plan: no invented clients, logos, numbers or testimonials.
 */
import { doc, h, p, ul } from './lexical'
import {
  type Bi,
  CONTENT_VERSION,
  ctaSecondary,
  faqButton,
  heroPhoto,
  heroV2,
  logoStripBlock,
  servicesOutcomeLabel,
  settingsV2,
  statsBlock,
  t,
  titleUpdates,
} from './v2'

export type { Bi }

/** The second-design title for a section, with its coloured words. */
const titled = (blockType: string, fallback: Bi) => titleUpdates.find((u) => u.blockType === blockType)?.to ?? fallback

type ImageFn = (label: string, alt: Bi, size?: { width: number; height: number }) => Promise<number>

export const content = async (image: ImageFn) => {
  const img = {
    rag: await image('AI assistant screenshot', t('لقطة شاشة لمساعد ذكي يجيب من ملفات الشركة', 'Screenshot of an AI assistant answering from company files')),
    automation: await image('Automation workflow', t('مخطط سير عمل آلي', 'Automated workflow diagram')),
    dashboard: await image('Dashboard screenshot', t('لوحة بيانات تشغيلية ببيانات تجريبية', 'Operations dashboard with sample data')),
    models: await image('Custom AI model', t('نموذج ذكاء اصطناعي مخصص للصوت والصورة', 'Custom AI model for audio and vision')),
    retail: await image('Retail and e-commerce', t('قطاع التجزئة والتجارة الإلكترونية', 'Retail and e-commerce sector')),
    utilities: await image('Utilities and water', t('قطاع المرافق والمياه', 'Utilities and water sector')),
    health: await image('Healthcare', t('قطاع الرعاية الصحية', 'Healthcare sector')),
    education: await image('Education and training', t('قطاع التعليم والتدريب', 'Education and training sector')),
    logistics: await image('Logistics', t('قطاع النقل والخدمات اللوجستية', 'Logistics sector')),
    services: await image('Professional services', t('قطاع الخدمات المهنية', 'Professional services sector')),
    ucSupport: await image('Support assistant', t('مساعد خدمة العملاء أثناء العمل', 'Customer support assistant in use')),
    ucOps: await image('Unified operations report', t('تقرير تشغيلي موحد', 'Unified operations report')),
    ucCalls: await image('Call review', t('مراجعة المكالمات الصوتية', 'Call review')),
    founder: await image('Founder photo', t('صورة المؤسس', 'Founder photo'), { width: 1000, height: 1200 }),
    heroPhoto: await image(heroPhoto.label, heroPhoto.alt, heroPhoto.size),
  }

  const services = [
    {
      title: t('مساعدات ذكية من ملفات شركتك', 'AI assistants that answer from your files'),
      summary: t(
        'مساعد يجيب عملاءك وموظفيك بالعربية والإنجليزية من سياساتك وأدلتك وملفاتك، ويذكر مصدر كل إجابة.',
        'An assistant that answers customers and staff in Arabic and English from your policies, manuals and files, and cites the source of every answer.',
      ),
      outcome: t('ردود أسرع وأدق، وضغط أقل على فريق الدعم.', 'Faster, more accurate answers and less load on your support team.'),
      proof: t('مبني على خبرة SupportFlow AI', 'Built on our work on SupportFlow AI'),
      icon: 'bot',
      image: img.rag,
      size: 'wide',
      order: 1,
    },
    {
      title: t('أتمتة العمل المتكرر', 'Workflow automation'),
      summary: t(
        'نربط أدواتك ببعضها ونحوّل المهام اليدوية المتكررة إلى سير عمل يعمل وحده.',
        'We connect your tools and turn repetitive manual tasks into workflows that run on their own.',
      ),
      outcome: t('وقت فريقك يذهب للعمل المهم.', 'Your team’s time goes to the work that matters.'),
      proof: t('مبني على خبرة AI Support Brain', 'Built on our work on AI Support Brain'),
      icon: 'workflow',
      image: img.automation,
      order: 2,
    },
    {
      title: t('لوحات بيانات وتقارير موحدة', 'Data and dashboards'),
      summary: t(
        'نجمع بياناتك المتفرقة في ملفات وأنظمة كثيرة في تقرير واحد واضح يتحدّث تلقائيًا.',
        'We bring data scattered across many files and systems into one clear report that updates itself.',
      ),
      outcome: t('قرارات مبنية على أرقام محدّثة.', 'Decisions based on up-to-date numbers.'),
      proof: t('مبني على خبرتنا في لوحات البيانات والتقارير', 'Built on our work on dashboards and reporting'),
      icon: 'chart',
      image: img.dashboard,
      order: 3,
    },
    {
      title: t('نماذج ذكاء اصطناعي مخصصة', 'Custom AI models'),
      summary: t(
        'نماذج مدرّبة على بياناتك لتحليل الصوت والصورة والتنبؤ، تُبنى لمشكلة محددة عندك.',
        'Models trained on your data for audio, vision and forecasting, built for one specific problem.',
      ),
      outcome: t('حل مصمم لحالتك، لا أداة عامة.', 'A solution shaped to your case, not a generic tool.'),
      proof: t('مبني على خبرة InterviewIQ وArabic Audio Intelligence', 'Built on our work on InterviewIQ and Arabic Audio Intelligence'),
      icon: 'brain',
      image: img.models,
      size: 'wide',
      order: 4,
    },
  ]

  const sectors = [
    { name: t('التجزئة والتجارة الإلكترونية', 'Retail and e-commerce'), description: t('مساعد للرد على العملاء، وتقارير مبيعات ومخزون موحدة.', 'Customer assistants and unified sales and stock reports.'), icon: 'shopping', image: img.retail, order: 1 },
    { name: t('المرافق والمياه', 'Utilities and water'), description: t('تقارير تشغيلية موحدة من مصادر كثيرة، ومتابعة المؤشرات.', 'Unified operations reports from many sources, and KPI tracking.'), icon: 'droplets', image: img.utilities, order: 2 },
    { name: t('الرعاية الصحية', 'Healthcare'), description: t('أتمتة المهام الإدارية والرد على الاستفسارات المتكررة.', 'Automating admin work and answering repeated enquiries.'), icon: 'heart-pulse', image: img.health, order: 3 },
    { name: t('التعليم والتدريب', 'Education and training'), description: t('مساعدات تعليمية بالعربية وتقييم آلي للمقابلات والتدريب.', 'Arabic learning assistants and automated interview and training review.'), icon: 'graduation', image: img.education, order: 4 },
    { name: t('النقل والخدمات اللوجستية', 'Logistics'), description: t('لوحات متابعة الشحنات وأتمتة التحديثات للعملاء.', 'Shipment dashboards and automated customer updates.'), icon: 'truck', image: img.logistics, order: 5 },
    { name: t('الخدمات المهنية', 'Professional services'), description: t('البحث في العقود والمستندات الداخلية في ثوانٍ.', 'Searching contracts and internal documents in seconds.'), icon: 'building', image: img.services, order: 6 },
  ]

  const useCases = [
    {
      title: t('مساعد خدمة عملاء يجيب من سياسات الشركة', 'A support assistant that answers from company policies'),
      tag: t('مساعدات ذكية', 'AI assistants'),
      problem: t('فريق الدعم يجيب على الأسئلة نفسها كل يوم، والإجابة تختلف من موظف لآخر.', 'The support team answers the same questions every day, and answers vary from person to person.'),
      solution: t('مساعد يبحث في سياسات الشركة وأدلتها، ويجيب بالعربية ويذكر المصدر، ويحوّل الحالات الصعبة لموظف.', 'An assistant searches the company’s policies and guides, answers in Arabic with the source, and hands hard cases to a person.'),
      result: t('إجابات موحدة على مدار الساعة، والفريق يتفرغ للحالات التي تحتاجه.', 'Consistent answers around the clock, and the team focuses on cases that need it.'),
      image: img.ucSupport,
      order: 1,
    },
    {
      title: t('تقرير تشغيلي واحد بدل عشرات الملفات', 'One operations report instead of dozens of files'),
      tag: t('لوحات بيانات', 'Dashboards'),
      problem: t('كل فرع يرسل ملف Excel بشكل مختلف، وتجميع التقرير الأسبوعي يأخذ أيامًا.', 'Each branch sends an Excel file in its own format, and building the weekly report takes days.'),
      solution: t('نوحّد الملفات في قاعدة بيانات واحدة، ونبني لوحة Power BI تتحدّث تلقائيًا.', 'We merge the files into one dataset and build a Power BI dashboard that refreshes itself.'),
      result: t('الإدارة ترى الأرقام نفسها في الوقت نفسه.', 'Management sees the same numbers at the same time.'),
      image: img.ucOps,
      order: 2,
    },
    {
      title: t('مراجعة مكالمات العملاء بالعربية', 'Reviewing customer calls in Arabic'),
      tag: t('نماذج مخصصة', 'Custom models'),
      problem: t('مراجعة جودة المكالمات يدويًا بطيئة، ولا تغطي إلا عينة صغيرة.', 'Manual call quality review is slow and covers only a small sample.'),
      solution: t('نموذج يحوّل المكالمات إلى نص، ويستخرج النقاط المهمة، ويوضح الدليل من المكالمة نفسها.', 'A model transcribes calls, pulls out the key points and shows the evidence from the call itself.'),
      result: t('مراجعة أوسع وأسرع، مبنية على دليل واضح.', 'Wider, faster review based on clear evidence.'),
      image: img.ucCalls,
      order: 3,
    },
  ]

  const faqs = [
    { q: t('هل تعمل الحلول باللغة العربية؟', 'Do your solutions work in Arabic?'), a: t('نعم. نبني بالعربية أولًا، ونفهم اللهجات الشائعة في مصر والخليج، ونضيف الإنجليزية عند الحاجة.', 'Yes. We build Arabic-first, handle the common dialects of Egypt and the Gulf, and add English where needed.') },
    { q: t('أين تُحفظ بيانات شركتي؟', 'Where is my company’s data stored?'), a: t('نتفق معك على مكان الحفظ قبل البدء: على خوادمك، أو في سحابة تختارها. ويمكن تشغيل النماذج محليًا دون إرسال البيانات لأي جهة خارجية.', 'We agree on it with you before we start: on your servers or in a cloud you choose. Models can also run locally without sending data to any outside service.') },
    { q: t('كم يستغرق تنفيذ المشروع؟', 'How long does a project take?'), a: t('يعتمد على حجم المشروع. نبدأ عادةً بنسخة أولى صغيرة تجربها بسرعة، ثم نطوّرها على مراحل.', 'It depends on the scope. We usually start with a small first version you can try quickly, then grow it in stages.') },
    { q: t('هل أحتاج فريقًا تقنيًا داخل الشركة؟', 'Do I need an in-house tech team?'), a: t('لا. نتولى البناء والتشغيل، وندرّب فريقك على الاستخدام، ونبقى معك للدعم.', 'No. We handle the build and launch, train your team to use it, and stay on for support.') },
    { q: t('كيف تبدأ؟', 'How do we start?'), a: t('احجز استشارة مجانية، نسمع منك المشكلة، ونقترح حلًا واضحًا قبل أي التزام.', 'Book a free consultation. We listen to the problem and propose a clear solution before any commitment.') },
    { q: t('هل يمكن ربط الحل بأنظمتنا الحالية؟', 'Can it connect to our current systems?'), a: t('نعم، نربط الحل بالأنظمة والملفات التي تستخدمها بالفعل بدل استبدالها.', 'Yes. We connect to the systems and files you already use instead of replacing them.') },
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
          p('هاكزم (HAXM.AI) شركة ذكاء اصطناعي للأعمال. نبني مساعدات ذكية وأتمتة ولوحات بيانات تناسب طريقة عمل كل شركة.'),
          h('ماذا نفعل'),
          ul(['مساعدات ذكية تجيب من ملفات الشركة', 'أتمتة المهام المتكررة', 'لوحات بيانات وتقارير موحدة', 'نماذج ذكاء اصطناعي مخصصة']),
          h('المؤسس'),
          p('اكتب هنا نبذة قصيرة عن المؤسس وخبرته، وأضف صورتك الحقيقية من لوحة التحكم.'),
        ]),
        en: doc([
          p('HAXM.AI is an AI company for businesses. We build AI assistants, automation and dashboards that fit how each company actually works.'),
          h('What we do'),
          ul(['AI assistants that answer from company files', 'Automation of repetitive work', 'Unified dashboards and reports', 'Custom AI models']),
          h('Founder'),
          p('Write a short founder bio here, and add your real photo from the dashboard.'),
        ]),
      },
      seo: { metaTitle: t('من نحن', 'About us'), metaDescription: t('تعرّف على هاكزم وما نبنيه للشركات.', 'Learn about HAXM.AI and what we build for businesses.') },
    },
    {
      slug: 'privacy',
      title: t('سياسة الخصوصية', 'Privacy policy'),
      showInFooter: true,
      content: {
        __bi: true as const,
        ar: doc([
          p('مسودة: راجع هذا النص مع مختص قبل نشر الموقع.'),
          h('البيانات التي نجمعها'),
          p('عند إرسال نموذج التواصل نحفظ الاسم والبريد الإلكتروني والشركة ورقم الهاتف والرسالة، ونستخدمها للرد عليك فقط.'),
          h('مشاركة البيانات'),
          p('لا نبيع بياناتك ولا نشاركها مع أي طرف لأغراض تسويقية.'),
          h('التواصل'),
          p('لطلب حذف بياناتك تواصل معنا عبر البريد الإلكتروني الموضح في الموقع.'),
        ]),
        en: doc([
          p('Draft: review this text with a professional before the site goes live.'),
          h('What we collect'),
          p('When you send the contact form we store your name, email, company, phone number and message, and use them only to reply to you.'),
          h('Sharing'),
          p('We do not sell your data or share it with anyone for marketing.'),
          h('Contact'),
          p('To ask us to delete your data, contact us at the email shown on the site.'),
        ]),
      },
    },
  ]

  const settings = {
    siteName: t('هاكزم', 'HAXM.AI'),
    tagline: t('ذكاء مصمَّم للأعمال', 'Intelligence Built for Business'),
    navLinks: [
      { label: t('الخدمات', 'Services'), href: '#services' },
      { label: t('جرّب الديمو', 'Live demo'), href: '#demo' },
      { label: t('طريقة العمل', 'How we work'), href: '#how-we-work' },
      { label: t('القطاعات', 'Sectors'), href: '#sectors' },
      { label: t('الأسئلة', 'FAQ'), href: '#faq' },
    ],
    headerCta: { label: t('احجز استشارة', 'Book a consultation'), href: '#contact' },
    // Email, WhatsApp number and social links are filled in the dashboard (Site settings > Contact).
    // They are left out here so `pnpm seed:force` never wipes them.
    whatsappMessage: t('مرحبًا، أريد أن أعرف أكثر عن حلول هاكزم.', 'Hi, I’d like to know more about HAXM.AI.'),
    showFloatingWhatsApp: true,
    location: t('الرياض، المملكة العربية السعودية · القاهرة، مصر', 'Riyadh, Saudi Arabia · Cairo, Egypt'),
    footerText: t('مساعدات ذكية وأتمتة ولوحات بيانات للشركات في مصر والخليج.', 'AI assistants, automation and dashboards for companies in Egypt and the Gulf.'),
    copyright: t('هاكزم HAXM.AI', 'HAXM.AI'),
    ...settingsV2,
    contentVersion: CONTENT_VERSION,
    metaTitle: t('هاكزم HAXM.AI · ذكاء مصمَّم للأعمال', 'HAXM.AI — Intelligence Built for Business'),
    metaDescription: t(
      'هاكزم تبني مساعدات ذكية تجيب من ملفات شركتك، وأتمتة للعمل المتكرر، ولوحات بيانات موحدة، بالعربية أولًا.',
      'HAXM.AI builds AI assistants that answer from your company files, workflow automation and unified dashboards, Arabic-first.',
    ),
  }

  const homepage = {
    sections: [
      {
        blockType: 'hero',
        anchorId: 'top',
        eyebrow: t('هاكزم · HAXM.AI', 'HAXM.AI · هاكزم'),
        headline: heroV2.headline,
        subheadline: t('مساعدات ذكية وأتمتة ولوحات بيانات تناسب طريقة عمل شركتك فعلًا.', 'AI assistants, automation and dashboards that fit how your company actually works.'),
        primary: { label: t('احجز استشارة مجانية', 'Book a free consultation'), href: '#contact' },
        secondary: { label: t('جرّب الديمو', 'Try the live demo'), href: '#demo' },
        visual: heroV2.visual,
        image: img.heroPhoto,
        showScrollCue: heroV2.showScrollCue,
        console: heroV2.console,
        highlights: [
          { text: t('العربية أولًا', 'Arabic-first') },
          { text: t('بياناتك تبقى عندك', 'Your data stays yours') },
          { text: t('من الفكرة إلى التشغيل', 'From idea to launch') },
        ],
      },
      logoStripBlock,
      {
        blockType: 'problem',
        anchorId: 'problem',
        eyebrow: t('المشكلة', 'The problem'),
        title: titled('problem', t('وقت فريقك يضيع في أعمال يمكن أن تتم وحدها', 'Your team loses time on work that could run itself')),
        intro: t('أغلب الشركات التي نتحدث معها تواجه المشاكل نفسها:', 'Most companies we talk to face the same problems:'),
        items: [
          { icon: 'search', title: t('المعلومة موجودة لكن لا أحد يجدها', 'The answer exists, but nobody can find it'), description: t('سياسات وأدلة وملفات كثيرة، والموظف يسأل زميله بدل أن يبحث.', 'Many policies, guides and files, so staff ask a colleague instead of searching.') },
          { icon: 'workflow', title: t('مهام يدوية تتكرر كل يوم', 'Manual tasks repeated every day'), description: t('نسخ ولصق بين الأنظمة، ورسائل متابعة تُكتب يدويًا.', 'Copying between systems and writing follow-ups by hand.') },
          { icon: 'chart', title: t('التقارير متأخرة ومتفرقة', 'Reports are late and scattered'), description: t('بيانات في عشرات ملفات Excel، والقرار ينتظر أيامًا.', 'Data spread over dozens of Excel files, and decisions wait for days.') },
          { icon: 'languages', title: t('أدوات لا تفهم العربية', 'Tools that don’t understand Arabic'), description: t('حلول جاهزة مصممة للإنجليزية، وعملاؤك يكتبون بالعربية.', 'Off-the-shelf tools built for English, while your customers write in Arabic.') },
        ],
      },
      statsBlock,
      {
        blockType: 'services',
        anchorId: 'services',
        eyebrow: t('الخدمات', 'Services'),
        title: titled('services', t('أربع خدمات، كل واحدة بنتيجة واضحة', 'Four services, each with a clear outcome')),
        intro: t('كل خدمة مبنية على مشروع نفذناه بالفعل.', 'Each service is built on a project we have already delivered.'),
        limit: 0,
        layout: 'tabs',
        outcomeLabel: servicesOutcomeLabel,
      },
      {
        blockType: 'liveDemo',
        anchorId: 'demo',
        eyebrow: t('جرّب بنفسك', 'Try it yourself'),
        title: titled('liveDemo', t('مساعد يجيب بالعربية من ملفات شركة', 'An assistant that answers in Arabic from company files')),
        intro: t('اسأل عن الاسترجاع أو التوصيل أو الضمان، وشاهد كيف يجيب المساعد ويذكر المصدر.', 'Ask about returns, delivery or warranty, and see how the assistant answers and cites its source.'),
        companyName: t('مساعد شركة رواء للتجارة (شركة وهمية)', 'Rawa Trading assistant (fictional company)'),
        disclaimer: t('ديمو تجريبي بإجابات مكتوبة مسبقًا لشركة وهمية. النسخة الحقيقية تعمل على ملفات شركتك.', 'A demo with pre-written answers for a fictional company. The real version runs on your own files.'),
        inputPlaceholder: t('اكتب سؤالك هنا…', 'Type your question…'),
        greeting: t('أهلًا بك في رواء للتجارة. كيف أقدر أساعدك اليوم؟', 'Welcome to Rawa Trading. How can I help you today?'),
        fallbackAnswer: t('لم أجد إجابة لهذا السؤال في ملفات الشركة. سأحوّله لأحد موظفي خدمة العملاء.', 'I couldn’t find an answer to that in the company files. I’ll pass it to a member of the support team.'),
        knowledge: [
          {
            question: t('ما سياسة الاسترجاع؟', 'What is your returns policy?'),
            keywords: t('استرجاع, ارجاع, استبدال, رجوع, ترجيع', 'return, refund, exchange, returns'),
            answer: t('يمكنك استرجاع المنتج خلال 14 يومًا من الاستلام بشرط أن يكون في عبوته الأصلية مع الفاتورة. يُرد المبلغ لنفس وسيلة الدفع خلال 5 أيام عمل.', 'You can return a product within 14 days of delivery if it is in its original packaging with the invoice. The refund goes back to the same payment method within 5 working days.'),
            source: t('سياسة الاسترجاع، صفحة 2', 'Returns policy, page 2'),
          },
          {
            question: t('كم يستغرق التوصيل؟', 'How long does delivery take?'),
            keywords: t('توصيل, شحن, مدة, وصول, يوصل', 'delivery, shipping, ship, arrive'),
            answer: t('التوصيل داخل المدينة خلال يوم إلى يومين عمل، وإلى باقي المدن خلال 3 إلى 5 أيام عمل.', 'Delivery within the city takes 1 to 2 working days, and 3 to 5 working days to other cities.'),
            source: t('دليل الشحن والتوصيل', 'Shipping and delivery guide'),
          },
          {
            question: t('ما مدة الضمان؟', 'How long is the warranty?'),
            keywords: t('ضمان, صيانة, عطل, كفالة', 'warranty, repair, broken, guarantee'),
            answer: t('الأجهزة الإلكترونية عليها ضمان سنتين ضد عيوب الصناعة. احتفظ بالفاتورة وتواصل معنا عند أي عطل.', 'Electronics have a two-year warranty against manufacturing defects. Keep your invoice and contact us if anything goes wrong.'),
            source: t('شروط الضمان، البند 3', 'Warranty terms, section 3'),
          },
          {
            question: t('ما مواعيد العمل؟', 'What are your working hours?'),
            keywords: t('مواعيد, ساعات, دوام, مفتوح, وقت', 'hours, open, time, working'),
            answer: t('خدمة العملاء متاحة من الأحد إلى الخميس من 9 صباحًا حتى 9 مساءً، والسبت من 1 ظهرًا حتى 9 مساءً.', 'Customer service is available Sunday to Thursday, 9 am to 9 pm, and Saturday 1 pm to 9 pm.'),
            source: t('معلومات التواصل', 'Contact information'),
          },
          {
            question: t('ما طرق الدفع المتاحة؟', 'Which payment methods do you accept?'),
            keywords: t('دفع, فيزا, مدى, كاش, تقسيط, سداد', 'pay, payment, card, cash, installments'),
            answer: t('نقبل البطاقات البنكية والدفع عند الاستلام، والتقسيط متاح للطلبات فوق 1000 ريال.', 'We accept bank cards and cash on delivery, and instalments are available on orders above 1,000 SAR.'),
            source: t('الأسئلة الشائعة عن الدفع', 'Payment FAQ'),
          },
        ],
      },
      {
        blockType: 'howWeWork',
        anchorId: 'how-we-work',
        eyebrow: t('طريقة العمل', 'How we work'),
        title: t('نفهم ← نبني ← نشغّل ← نقيس', 'Understand → Build → Launch → Measure'),
        intro: t('أربع خطوات واضحة، وتعرف في كل خطوة أين وصلنا.', 'Four clear steps, and you always know where we are.'),
        steps: [
          { icon: 'search', title: t('نفهم', 'Understand'), description: t('نسمع منك المشكلة ونراجع بياناتك وطريقة العمل الحالية.', 'We listen to the problem and review your data and current way of working.') },
          { icon: 'layers', title: t('نبني', 'Build'), description: t('نبني نسخة أولى صغيرة تجربها على بياناتك الحقيقية.', 'We build a small first version you can try on your real data.') },
          { icon: 'rocket', title: t('نشغّل', 'Launch'), description: t('نربطها بأنظمتك وندرّب فريقك على استخدامها.', 'We connect it to your systems and train your team.') },
          { icon: 'gauge', title: t('نقيس', 'Measure'), description: t('نتابع النتائج معك ونطوّر الحل بناءً عليها.', 'We track results with you and improve the solution based on them.') },
        ],
      },
      {
        blockType: 'sectors',
        anchorId: 'sectors',
        eyebrow: t('القطاعات', 'Sectors'),
        title: titled('sectors', t('قطاعات نعمل معها', 'Sectors we work with')),
        intro: t('الحلول نفسها تتكيف مع طبيعة كل قطاع.', 'The same building blocks adapt to each sector.'),
        limit: 0,
      },
      {
        blockType: 'useCases',
        anchorId: 'use-cases',
        eyebrow: t('حالات استخدام', 'Use cases'),
        title: titled('useCases', t('كيف يبدو الحل على أرض الواقع', 'What it looks like in practice')),
        limit: 0,
        problemLabel: t('المشكلة', 'Problem'),
        solutionLabel: t('الحل', 'Solution'),
        resultLabel: t('النتيجة', 'Result'),
      },
      {
        blockType: 'whyUs',
        anchorId: 'why-us',
        eyebrow: t('لماذا هاكزم', 'Why HAXM.AI'),
        title: titled('whyUs', t('شريك تقني يفهم سوقك ولغتك', 'A technical partner who knows your market and language')),
        image: img.founder,
        points: [
          { title: t('العربية أولًا', 'Arabic-first'), description: t('نبني بالعربية من البداية، لا ترجمة لاحقة.', 'We build in Arabic from day one, not as a later translation.') },
          { title: t('مبني على مشاريع حقيقية', 'Built on real projects'), description: t('كل خدمة نقدمها نفذناها قبل ذلك ونعرف تفاصيلها.', 'Every service we offer is something we have built before.') },
          { title: t('بياناتك تبقى عندك', 'Your data stays yours'), description: t('يمكن تشغيل النماذج على خوادمك دون إرسال بياناتك لأي جهة.', 'Models can run on your own servers without sending your data anywhere.') },
          { title: t('تتعامل مع من يبني', 'You talk to the people who build'), description: t('فريق صغير، وتواصل مباشر مع المهندس المسؤول عن مشروعك.', 'A small team, with direct contact with the engineer on your project.') },
        ],
      },
      {
        blockType: 'trust',
        anchorId: 'trust',
        eyebrow: t('بياناتك في أمان', 'Data and trust'),
        title: titled('trust', t('أنت تقرر أين تُحفظ بياناتك ومن يراها', 'You decide where your data lives and who sees it')),
        points: [
          { icon: 'server', title: t('على خوادمك أو سحابتك', 'Your servers or your cloud'), description: t('نتفق على مكان الحفظ قبل أن نبدأ.', 'We agree on where data is stored before we start.') },
          { icon: 'lock', title: t('صلاحيات واضحة', 'Clear access'), description: t('كل مستخدم يرى ما يخصه فقط.', 'Each user sees only what they should.') },
          { icon: 'search', title: t('كل إجابة بمصدرها', 'Every answer has a source'), description: t('المساعد يوضح من أي ملف جاءت الإجابة.', 'The assistant shows which file an answer came from.') },
          { icon: 'handshake', title: t('اتفاقية سرية', 'Confidentiality agreement'), description: t('نوقّع اتفاقية سرية قبل أن تشاركنا أي ملف.', 'We sign an NDA before you share any files.') },
        ],
      },
      {
        blockType: 'faq',
        anchorId: 'faq',
        eyebrow: t('أسئلة شائعة', 'FAQ'),
        title: t('أسئلة يسألها عملاؤنا', 'Questions clients ask us'),
        limit: 0,
        primary: faqButton,
      },
      {
        blockType: 'cta',
        anchorId: 'cta',
        title: titled('cta', t('عندك عمل متكرر أو بيانات متفرقة؟', 'Got repetitive work or scattered data?')),
        intro: t('احجز استشارة مجانية لمدة 30 دقيقة، ونقترح عليك حلًا واضحًا.', 'Book a free 30-minute consultation and we’ll propose a clear solution.'),
        primary: { label: t('احجز استشارة مجانية', 'Book a free consultation'), href: '#contact' },
        secondary: ctaSecondary,
        showWhatsApp: true,
        whatsAppLabel: t('تواصل عبر واتساب', 'Chat on WhatsApp'),
      },
      {
        blockType: 'contact',
        anchorId: 'contact',
        eyebrow: t('تواصل معنا', 'Contact'),
        title: t('احكِ لنا عن مشكلتك', 'Tell us about your problem'),
        intro: t('نرد خلال يوم عمل واحد.', 'We reply within one working day.'),
        labels: {
          name: t('الاسم', 'Name'),
          company: t('الشركة', 'Company'),
          email: t('البريد الإلكتروني', 'Email'),
          phone: t('رقم الهاتف', 'Phone'),
          service: t('الخدمة التي تهمك', 'Service you’re interested in'),
          message: t('رسالتك', 'Your message'),
          submit: t('أرسل الرسالة', 'Send message'),
          success: t('وصلتنا رسالتك، وسنتواصل معك قريبًا.', 'Thanks, we got your message and will be in touch soon.'),
          error: t('حدث خطأ أثناء الإرسال. حاول مرة أخرى أو تواصل عبر واتساب.', 'Something went wrong. Please try again or reach us on WhatsApp.'),
        },
      },
    ],
    seo: {
      metaTitle: t('هاكزم HAXM.AI · ذكاء مصمَّم للأعمال', 'HAXM.AI — Intelligence Built for Business'),
      metaDescription: settings.metaDescription,
    },
  }

  return { services, sectors, useCases, faqs, pages, settings, homepage }
}
