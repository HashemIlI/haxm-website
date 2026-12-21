/**
 * The ten services as the site describes them now (content version 8, December 2026). Used by the
 * seed for new sites, and by v8.ts to give existing ones the new wording. How they read before is
 * kept in v4.ts (`services4`): v8.ts pairs the two row by row, so a service keeps its place, and a
 * list keeps its number of rows, unless v8.ts changes with it.
 *
 * Rules from the brand plan still hold: no invented clients, numbers or results. A "proof" line
 * is only set where an earlier project really backs the service.
 *
 * Keep the summaries short (about 90 characters): a service card shows three lines, also on a phone.
 */
import { t } from './v2'
import { art, item, type ServiceSeed, slots } from './v4'

export const services: ServiceSeed[] = [
  {
    slug: 'customer-service-agents',
    order: 1,
    icon: 'headset',
    size: 'wide',
    title: t('وكلاء الذكاء الاصطناعي لخدمة العملاء', 'AI agents for customer service'),
    summary: t(
      'وكيل يخدم عملاءك باللهجة السعودية عبر واتساب والموقع والهاتف، ويحوّل الحالات المعقدة إلى فريقك.',
      'Serves customers on WhatsApp, web and phone in Saudi dialect, and escalates to your team.',
    ),
    outcome: t(
      'إجابات فورية على مدار الساعة، وفريق يتفرغ للحالات التي تتطلب خبرته.',
      'Immediate answers around the clock, and a team free to focus on the cases that need its expertise.',
    ),
    proof: t('تستند إلى خبرتنا في تطوير SupportFlow AI', 'Built on our experience developing SupportFlow AI'),
    headline: t('خدمة عملاء [على مدار الساعة]، بلهجة عملائك', 'Customer service [around the clock], in your customers’ own dialect'),
    intro: t(
      'نطوّر وكيلًا يفهم أسئلة عملائك كما يطرحونها، ويجيب من سياساتك وأسعارك وأدلتك المعتمدة فقط، مع ذكر المصدر. وعند الحاجة إلى موظف، تنتقل المحادثة كاملة إليه دون أن يكرر العميل ما قاله.',
      'We develop an agent that understands your customers’ questions as they ask them and answers only from your approved policies, prices and guides, citing the source. When a person is needed, the full conversation is handed over, so customers never have to repeat themselves.',
    ),
    highlights: [t('اللهجة السعودية', 'Saudi dialect'), t('واتساب والموقع', 'WhatsApp and web'), t('تحويل إلى موظف', 'Human handover'), t('إجابات موثّقة', 'Sourced answers')],
    deliverables: [
      item(
        t('وكيل محادثة على قنواتك', 'A chat agent on your channels'),
        t('يعمل على واتساب للأعمال وموقعك وتطبيقك، بالمعرفة نفسها والأسلوب نفسه.', 'Available on WhatsApp Business, your website and your app, with the same knowledge and tone of voice.'),
      ),
      item(
        t('إجابات من مصادرك المعتمدة', 'Answers from approved sources'),
        t('يستند إلى سياساتك والأسئلة الشائعة وأدلة المنتجات، ولا يجيب بما ليس فيها.', 'Draws on your policies, FAQs and product guides, and does not answer beyond them.'),
      ),
      item(
        t('تنفيذ الطلبات البسيطة', 'Fulfilment of simple requests'),
        t('تتبّع الطلبات، وحجز المواعيد، وفتح التذاكر، وتحديث البيانات، بعد الربط بأنظمتك.', 'Order tracking, appointment booking, ticket creation and detail updates, once connected to your systems.'),
      ),
      item(
        t('لوحة متابعة للمحادثات', 'Conversation dashboard'),
        t('تعرض أكثر ما يسأل عنه العملاء، والحالات التي لم يجب عنها الوكيل، وفرص التحسين.', 'Shows what customers ask about most, where the agent could not answer and what to improve.'),
      ),
      item(
        t('وكيل صوتي عند الحاجة', 'Optional voice agent'),
        t('يستقبل المكالمات بالعربية، ويفهم الطلب، ويحوّله إلى الموظف المختص.', 'Answers incoming calls in Arabic, understands the request and routes it to the right person.'),
      ),
    ],
    steps: [
      item(
        t('حصر المعرفة', 'Gather the knowledge'),
        t('نراجع معك الأسئلة المتكررة والسياسات وقنوات التواصل مع عملائك.', 'We review the recurring questions, your policies and the channels your customers use.'),
      ),
      item(
        t('البناء والاختبار', 'Build and test'),
        t('نطوّر نسخة أولى ونختبرها على محادثات فعلية قبل إتاحتها للعملاء.', 'We develop a first version and test it on real conversations before customers see it.'),
      ),
      item(t('الإطلاق التدريجي', 'Phased launch'), t('نبدأ بقناة واحدة أو ساعات محددة، ثم نوسّع النطاق.', 'We begin with one channel or set hours, then widen the scope.')),
      item(
        t('التحسين المستمر', 'Continuous improvement'),
        t('نراجع أسبوعيًا الأسئلة التي لم يُجب عنها، ونستكمل ما ينقص من المعرفة.', 'Each week we review unanswered questions and fill the gaps in the knowledge base.'),
      ),
    ],
    examples: [
      item(
        t('التجزئة والتجارة الإلكترونية', 'Retail and e-commerce'),
        t('حالة الطلب، والاسترجاع والاستبدال، وتوفر المقاسات، وطرق الدفع.', 'Order status, returns and exchanges, size availability and payment methods.'),
      ),
      item(
        t('العيادات والمستشفيات', 'Clinics and hospitals'),
        t('حجز المواعيد وتعديلها، ومواعيد الأطباء، والتعليمات السابقة للزيارة.', 'Booking and changing appointments, doctors’ schedules and pre-visit instructions.'),
      ),
      item(
        t('الاتصالات والمرافق', 'Telecoms and utilities'),
        t('الفواتير والأعطال وطلبات الخدمة الجديدة، مع تحويل البلاغات العاجلة إلى موظف.', 'Billing, outages and new service requests, with urgent reports passed to an employee.'),
      ),
    ],
    faqs: [
      {
        question: t('هل يفهم الوكيل اللهجة السعودية؟', 'Does the agent understand Saudi dialect?'),
        answer: t(
          'نعم. نختبره على أسئلة باللهجات السعودية والخليجية وبالفصحى، ونضبط أسلوب ردوده بما يناسب علامتك التجارية.',
          'Yes. We test it on questions in Saudi and Gulf dialects and in standard Arabic, and adjust its tone to suit your brand.',
        ),
      },
      {
        question: t('ماذا يحدث إذا لم يعرف الوكيل الإجابة؟', 'What happens if the agent does not know the answer?'),
        answer: t(
          'لا يخمّن. يوضّح ذلك للعميل، ويحوّل المحادثة إلى موظف مع ملخص لما سبق.',
          'It does not guess. It tells the customer and passes the conversation to an employee with a summary.',
        ),
      },
      {
        question: t('هل يمكن ربطه بأنظمتنا الحالية؟', 'Can it connect to our existing systems?'),
        answer: t(
          'نعم. نربطه بأنظمة الطلبات والحجوزات والتذاكر التي تستخدمها عبر واجهاتها البرمجية (API).',
          'Yes. We connect it to the order, booking and ticketing systems you already use, through their APIs.',
        ),
      },
    ],
    ...slots(
      'S01',
      'customer service chat',
      art('فقاعات محادثة زجاجية تطفو في ضوء نعناعي', 'glass chat bubbles floating in mint light'),
      [art('مسارات ضوئية تربط قنوات المحادثة ببعضها', 'light paths linking chat channels together'), t('محادثة واحدة متصلة عبر جميع القنوات', 'One continuous conversation across every channel')],
      [
        art('فقاعة محادثة تنتقل من شكل آلي إلى يد موظف', 'a chat bubble passing from the agent to a person'),
        t('يتولى الوكيل الأسئلة المتكررة، ويتولى فريقك ما يتطلب خبرة بشرية', 'The agent handles routine questions; your team handles what needs human judgement'),
      ],
    ),
  },
  {
    slug: 'knowledge-assistant',
    order: 2,
    icon: 'bot',
    title: t('مساعد المعرفة المؤسسية', 'Enterprise knowledge assistant'),
    summary: t(
      'مساعد يجيب موظفيك من سياسات المؤسسة وعقودها، ويوثّق كل إجابة بالملف والصفحة.',
      'Answers staff from your policies and contracts, citing the file and page every time.',
    ),
    outcome: t(
      'يصل كل موظف إلى المعلومة الصحيحة من مصدرها، دون انتظار رد زميل.',
      'Every employee reaches the right information at its source, without waiting for a colleague.',
    ),
    headline: t('معرفة مؤسستك [في متناول كل موظف]', 'Your organisation’s knowledge, [within everyone’s reach]'),
    intro: t(
      'نربط المساعد بمكتبة ملفاتك: السياسات والأدلة والعقود والعروض والمحاضر. يبحث فيها بالمعنى لا بالكلمات وحدها، ويجيب بإيجاز مع رابط المصدر، ويلتزم بصلاحيات كل موظف، فلا يعرض له إلا ما يحق له الاطلاع عليه.',
      'We connect the assistant to your files: policies, guides, contracts, proposals and minutes. It searches by meaning as well as keywords, answers concisely with a link to the source, and follows each employee’s access rights, so people see only what they are permitted to see.',
    ),
    highlights: [t('بحث بالمعنى', 'Semantic search'), t('إجابات موثّقة', 'Sourced answers'), t('وفق الصلاحيات', 'Role-based access'), t('العربية والإنجليزية', 'Arabic and English')],
    deliverables: [
      item(
        t('مكتبة معرفة موحدة', 'A unified knowledge library'),
        t('نجمع الملفات من المجلدات المشتركة والبريد وأنظمة إدارة الوثائق في مكتبة واحدة قابلة للبحث.', 'Files from shared drives, email and document management systems, brought into one searchable library.'),
      ),
      item(
        t('مساعد محادثة للموظفين', 'A chat assistant for employees'),
        t('يعمل من المتصفح أو داخل أدوات التواصل التي يستخدمها فريقك، ويقتبس النص من مصدره.', 'Available in the browser or inside the communication tools your team uses, quoting the source text.'),
      ),
      item(
        t('صلاحيات وسجل تدقيق', 'Access rights and audit log'),
        t('يطّلع كل موظف على ملفات إدارته فقط، ويُسجَّل كل سؤال للمراجعة.', 'Each employee sees only their department’s files, and every question is logged for review.'),
      ),
      item(
        t('تحديث تلقائي', 'Automatic updates'),
        t('تنعكس الملفات الجديدة والمعدّلة في إجابات المساعد دون إعادة بناء.', 'New and revised files are reflected in the assistant’s answers without a rebuild.'),
      ),
    ],
    steps: [
      item(t('تحديد المصادر', 'Define the sources'), t('نتفق على الملفات المشمولة، وعلى صلاحيات الاطلاع عليها.', 'We agree which files are included and who may access them.')),
      item(
        t('تجهيز الملفات', 'Prepare the files'),
        t('ننظّم الملفات ونفهرسها، ونقرأ الممسوح منها ضوئيًا بالعربية.', 'We organise and index the files, and read scanned documents in Arabic.'),
      ),
      item(
        t('الاختبار بأسئلة فريقك', 'Test with your team’s questions'),
        t('نجمع أسئلة فعلية من موظفيك، ونتحقق من صحة كل إجابة ومصدرها.', 'We collect real questions from your employees and verify each answer and its source.'),
      ),
      item(t('الإطلاق والتوسع', 'Launch and expand'), t('نبدأ بإدارة واحدة، ثم نضيف بقية الإدارات والمصادر.', 'We begin with one department, then add further departments and sources.')),
    ],
    examples: [
      item(
        t('الموارد البشرية', 'Human resources'),
        t('الإجازات والبدلات والسياسات الداخلية، دون انتظار رد الإدارة المعنية.', 'Leave, allowances and internal policies, without waiting for a reply from HR.'),
      ),
      item(
        t('الشؤون القانونية والعقود', 'Legal and contracts'),
        t('العثور على بند محدد بين مئات العقود، ومقارنة الشروط بين عقدين.', 'Locating a specific clause across hundreds of contracts and comparing terms between two.'),
      ),
      item(
        t('الجهات الحكومية وشبه الحكومية', 'Government and semi-government entities'),
        t('الأنظمة واللوائح والتعاميم الداخلية في مساعد واحد للموظفين.', 'Regulations, bylaws and internal circulars in a single assistant for employees.'),
      ),
    ],
    faqs: [
      {
        question: t('هل تغادر ملفاتنا بيئة المؤسسة؟', 'Do our files leave the organisation?'),
        answer: t(
          'لا يلزم ذلك. يمكن تشغيل المساعد بالكامل على خوادمك أو في سحابة داخل المملكة.',
          'They do not have to. The assistant can run entirely on your servers or in a cloud region inside Saudi Arabia.',
        ),
      },
      {
        question: t('هل يقرأ المستندات الممسوحة ضوئيًا؟', 'Can it read scanned documents?'),
        answer: t(
          'نعم. نستخرج النص العربي والإنجليزي من المستندات الممسوحة قبل إضافتها إلى المكتبة.',
          'Yes. We extract Arabic and English text from scanned documents before adding them to the library.',
        ),
      },
      {
        question: t('كيف نتحقق من صحة الإجابة؟', 'How do we verify an answer?'),
        answer: t(
          'ترافق كل إجابة عبارة مقتبسة من الملف ورابط إليه، فيتحقق الموظف منها بنفسه.',
          'Each answer includes a quotation from the file and a link to it, so employees can check it themselves.',
        ),
      },
    ],
    ...slots(
      'S02',
      'knowledge library',
      art('رفوف من البطاقات الزجاجية يضيء منها مستند واحد', 'shelves of glass cards with one document lit up'),
      [art('خيوط ضوء تخرج من مستند نحو إجابة', 'threads of light running from a document to an answer'), t('كل إجابة مرتبطة بمصدرها', 'Every answer linked to its source')],
      [art('مجلدات متفرقة تتجمع في مكتبة واحدة', 'scattered folders gathering into one library'), t('مكتبة واحدة بدل عشرات المجلدات', 'One library in place of dozens of folders')],
    ),
  },
  {
    slug: 'document-automation',
    order: 3,
    icon: 'file-text',
    title: t('أتمتة المستندات والفواتير', 'Document and invoice automation'),
    summary: t(
      'نقرأ الفواتير والعقود والنماذج بالعربية والإنجليزية، وننقل بياناتها إلى أنظمتك آليًا.',
      'Reads Arabic and English invoices and forms, and enters the data into your systems.',
    ),
    outcome: t('إدخال يدوي أقل، وأخطاء أقل، ودورة مستندية أسرع.', 'Less manual entry, fewer errors and a faster document cycle.'),
    headline: t('حوّل مستنداتك إلى [بيانات منظمة]', 'Turn your documents into [structured data]'),
    intro: t(
      'نبني مسارًا يستقبل المستندات من البريد أو الماسح الضوئي أو البوابة الإلكترونية، ويتعرّف على نوعها، ويستخرج الحقول المهمة مثل الرقم الضريبي والمبلغ والتاريخ، ويتحقق منها، ثم يرسلها إلى نظامك المحاسبي أو نظام تخطيط الموارد (ERP). وما يحتاج إلى مراجعة يُحال إلى موظف مع تحديد الحقل المشكوك فيه.',
      'We build a process that receives documents from email, scanners or a portal, identifies their type, extracts key fields such as the VAT number, amount and date, validates them and sends them to your accounting or ERP system. Anything that needs review goes to an employee, with the uncertain field marked.',
    ),
    highlights: [t('العربية والإنجليزية', 'Arabic and English'), t('مستندات ممسوحة', 'Scanned documents'), t('مراجعة بشرية', 'Human review'), t('تكامل مع ERP', 'ERP integration')],
    deliverables: [
      item(
        t('قراءة المستندات العربية', 'Arabic document reading'),
        t('استخراج النصوص والجداول من المستندات الممسوحة والصور وملفات PDF.', 'Text and tables extracted from scans, images and PDF files.'),
      ),
      item(
        t('استخراج الحقول والتحقق منها', 'Field extraction and validation'),
        t('الأرقام والتواريخ والأسماء، مع قواعد تحقق مثل مطابقة المبالغ وصيغة الرقم الضريبي.', 'Numbers, dates and names, with rules such as matching totals and checking the VAT number format.'),
      ),
      item(
        t('شاشة مراجعة', 'Review screen'),
        t('يراجع الموظف الحالات غير المؤكدة فقط، ويمر ما عداها تلقائيًا.', 'Employees review only the uncertain cases; the rest pass through automatically.'),
      ),
      item(
        t('تكامل مع أنظمتك', 'Integration with your systems'),
        t('إرسال البيانات إلى النظام المحاسبي أو نظام تخطيط الموارد أو جدول بيانات.', 'Data sent to your accounting system, ERP or a spreadsheet.'),
      ),
    ],
    steps: [
      item(t('جمع العينات', 'Collect samples'), t('نأخذ عينات من مستنداتك الفعلية بمختلف أنواعها.', 'We take samples of your actual documents, covering every type.')),
      item(
        t('تحديد الحقول والقواعد', 'Define fields and rules'),
        t('نتفق على ما يُستخرج من كل نوع وعلى طريقة التحقق منه.', 'We agree what to extract from each type and how to validate it.'),
      ),
      item(
        t('التشغيل الموازي', 'Run in parallel'),
        t('يعمل النظام إلى جانب فريقك لفترة، ونقارن النتائج قبل الاعتماد عليه.', 'The system runs alongside your team for a period, and we compare results before you rely on it.'),
      ),
      item(
        t('الربط والإطلاق', 'Integrate and launch'),
        t('نربطه بأنظمتك، ونتابع نسبة المستندات التي تمر دون مراجعة.', 'We connect it to your systems and track the share of documents processed without review.'),
      ),
    ],
    examples: [
      item(
        t('المالية والمحاسبة', 'Finance and accounting'),
        t('فواتير الموردين وأوامر الشراء ومطابقة كشوف الحسابات.', 'Supplier invoices, purchase orders and statement reconciliation.'),
      ),
      item(t('التأمين', 'Insurance'), t('نماذج المطالبات والتقارير الطبية المرفقة بها.', 'Claim forms and the medical reports attached to them.')),
      item(t('الموارد البشرية', 'Human resources'), t('السير الذاتية والشهادات ونماذج التوظيف.', 'CVs, certificates and recruitment forms.')),
    ],
    faqs: [
      {
        question: t('هل يتعامل النظام مع خط اليد العربي؟', 'Does it handle handwritten Arabic?'),
        answer: t(
          'يعمل جيدًا مع النص المطبوع، أما خط اليد فيعتمد على وضوحه، لذلك نختبره على عيناتك قبل أي التزام.',
          'It works well with printed text. Results with handwriting depend on its clarity, so we test your samples before any commitment.',
        ),
      },
      {
        question: t('ماذا لو قرأ النظام رقمًا خطأ؟', 'What if a number is misread?'),
        answer: t(
          'تكشف قواعد التحقق أي تعارض في المبالغ والتواريخ، وتُحال الحالات غير المؤكدة إلى موظف قبل إدخالها في أي نظام.',
          'Validation rules flag mismatched amounts and dates, and uncertain cases go to an employee before entering any system.',
        ),
      },
      {
        question: t('هل نحتاج إلى تغيير نظامنا المحاسبي؟', 'Do we need to change our accounting system?'),
        answer: t('لا. نرسل البيانات إلى النظام الذي تستخدمه حاليًا.', 'No. We send the data to the system you use today.'),
      },
    ],
    ...slots(
      'S03',
      'document scan',
      art('أوراق زجاجية تتحول إلى صفوف من البيانات المضيئة', 'glass sheets of paper turning into glowing rows of data'),
      [
        art('مستند يمر عبر شعاع ضوء فيخرج بيانات منظمة', 'a document passing through a beam of light and coming out as structured data'),
        t('يدخل المستند صورةً ويخرج بيانات منظمة', 'A document enters as an image and leaves as structured data'),
      ],
      [art('حقل واحد مضيء بين حقول هادئة', 'one highlighted field among calm ones'), t('مراجعة بشرية حيث تلزم فقط', 'Human review only where it is needed')],
    ),
  },
  {
    slug: 'workflow-agents',
    order: 4,
    icon: 'workflow',
    title: t('أتمتة العمليات وسير العمل', 'Workflow and process automation'),
    summary: t(
      'وكلاء يقرؤون الطلبات ويحدّثون الأنظمة ويرسلون المتابعات، بموافقتك عند الحاجة.',
      'Reads requests, updates your systems and sends follow-ups, with your approval.',
    ),
    outcome: t('وقت فريقك للعمل ذي القيمة، لا لنقل البيانات بين الأنظمة.', 'Your team’s time goes to valuable work, not to moving data between systems.'),
    proof: t('تستند إلى خبرتنا في تطوير AI Support Brain', 'Built on our experience developing AI Support Brain'),
    headline: t('أعمال متكررة [تُنجز تلقائيًا]', 'Recurring work, [completed automatically]'),
    intro: t(
      'نرسم معك العملية كما تُنفَّذ اليوم، ونحدد الخطوات القابلة للأتمتة، ثم نبني سير عمل يربط البريد وأنظمة المبيعات والمحاسبة وجداول البيانات. يتعامل الوكيل مع النصوص غير المنظمة مثل الرسائل والطلبات، وتبقى القرارات المهمة بيد موظفيك.',
      'We map the process as it runs today, identify the steps that can be automated, then build a workflow that links email, sales and accounting systems and spreadsheets. The agent handles unstructured text such as messages and requests, while important decisions remain with your employees.',
    ),
    highlights: [t('دون إدخال يدوي', 'No manual re-entry'), t('موافقات واضحة', 'Clear approvals'), t('سجل لكل خطوة', 'Every step logged'), t('n8n وواجهات API', 'n8n and APIs')],
    deliverables: [
      item(
        t('خريطة العملية', 'Process map'),
        t('العملية الحالية والعملية الجديدة في صفحة واحدة، مع مواضع التدخل البشري.', 'The current and future process on one page, showing where people step in.'),
      ),
      item(
        t('سير عمل آلي', 'Automated workflow'),
        t('يربط أنظمتك وينقل البيانات بينها دون إدخال يدوي.', 'Links your systems and moves data between them with no manual entry.'),
      ),
      item(
        t('وكيل للطلبات غير المنظمة', 'Agent for unstructured requests'),
        t('يقرأ الرسائل والطلبات ويصنّفها ويستخرج المعلومات اللازمة منها.', 'Reads messages and requests, classifies them and extracts the information required.'),
      ),
      item(
        t('تنبيهات وسجل تدقيق', 'Alerts and audit log'),
        t('تعرف ما نُفّذ ومتى، ويصلك تنبيه إذا توقفت أي خطوة.', 'You can see what ran and when, and you are notified if any step stops.'),
      ),
    ],
    steps: [
      item(
        t('توثيق العملية', 'Document the process'),
        t('نجلس مع من ينفذها يوميًا، ونوثّق كل خطوة.', 'We sit with the people who run it every day and record each step.'),
      ),
      item(
        t('اختيار نطاق الأتمتة', 'Select what to automate'),
        t('نبدأ بالخطوات الأكثر تكرارًا والأقل مخاطرة.', 'We start with the steps that recur most and carry the least risk.'),
      ),
      item(
        t('البناء والاختبار', 'Build and test'),
        t('على بيانات تجريبية أولًا، ثم على حالات فعلية تحت المراقبة.', 'On sample data first, then on live cases under supervision.'),
      ),
      item(t('التسليم والمتابعة', 'Hand over and monitor'), t('ندرّب فريقك، ونرصد الأخطاء، ونحسّن سير العمل.', 'We train your team, monitor for errors and refine the workflow.')),
    ],
    examples: [
      item(
        t('المبيعات', 'Sales'),
        t('تسجيل العملاء المحتملين من الموقع والإعلانات في نظام إدارة العملاء، وإرسال رسائل المتابعة.', 'Leads from your website and advertising recorded in your CRM, with follow-ups sent.'),
      ),
      item(
        t('المشتريات', 'Procurement'),
        t('طلب الشراء ثم الاعتماد ثم إشعار المورد، في مسار واحد.', 'Purchase request, approval and supplier notice in a single flow.'),
      ),
      item(
        t('العمليات والشحن', 'Operations and shipping'),
        t('تحديثات حالة الشحنات تصل إلى العملاء تلقائيًا من نظام النقل.', 'Shipment status updates sent to customers automatically from the transport system.'),
      ),
    ],
    faqs: [
      {
        question: t('هل يتخذ الوكيل القرارات بمفرده؟', 'Does the agent make decisions on its own?'),
        answer: t(
          'في الخطوات البسيطة نعم. أما القرارات المهمة، مثل اعتماد المدفوعات أو رفض الطلبات، فتتطلب موافقة موظف.',
          'For simple steps, yes. Important decisions, such as approving payments or rejecting requests, require an employee’s approval.',
        ),
      },
      {
        question: t('ماذا لو تغيّر أحد أنظمتنا؟', 'What if one of our systems changes?'),
        answer: t(
          'نبني سير العمل من أجزاء مستقلة، فنعدّل الجزء المتأثر فقط.',
          'We build workflows from independent components, so only the affected part needs changing.',
        ),
      },
      {
        question: t('هل نحتاج إلى برامج جديدة؟', 'Do we need new software?'),
        answer: t(
          'غالبًا لا. نعتمد على أنظمتك الحالية، ونضيف أداة أتمتة مثل n8n تعمل على خوادمك.',
          'Usually not. We work with your current systems and add an automation tool such as n8n, which runs on your servers.',
        ),
      },
    ],
    ...slots(
      'S04',
      'workflow agents',
      art('مكعبات زجاجية متصلة بمسارات ضوء نعناعية', 'glass blocks linked by mint light paths'),
      [
        art('مسار ضوئي يمر بين محطات زجاجية متتابعة', 'a light path passing through a row of glass stations'),
        t('تنتقل كل خطوة متكررة تلقائيًا بين أنظمتك', 'Each recurring step moves between your systems automatically'),
      ],
      [
        art('مفترق طرق ضوئي تقف عنده بوابة موافقة', 'a fork in a light path with an approval gate'),
        t('القرارات المهمة تبقى بيد موظفيك', 'Important decisions stay with your employees'),
      ],
    ),
  },
  {
    slug: 'data-analytics',
    order: 5,
    icon: 'chart',
    title: t('تحليلات البيانات والتقارير', 'Data analytics and reporting'),
    summary: t(
      'لوحات معلومات تُحدَّث تلقائيًا، ومساعد يجيب عن أسئلتك بالعربية بالرقم والرسم البياني.',
      'Brings your data into dashboards that refresh automatically, and answers questions in Arabic.',
    ),
    outcome: t('قرارات تستند إلى أرقام محدّثة، دون انتظار التقرير الأسبوعي.', 'Decisions based on current figures, without waiting for the weekly report.'),
    proof: t('تستند إلى خبرتنا في بناء لوحات المعلومات والتقارير', 'Built on our experience with dashboards and reporting'),
    headline: t('اسأل بياناتك [بالعربية]، واحصل على الإجابة بالأرقام', 'Ask your data [in Arabic] and get the figures'),
    intro: t(
      'نوحّد البيانات الواردة من أنظمتك وملفات Excel في قاعدة واحدة، ونبني عليها لوحات Power BI أو لوحات مخصصة، ثم نضيف مساعدًا يفهم أسئلة مثل: «كيف كانت مبيعات فرع جدة الشهر الماضي مقارنةً بفرع الرياض؟» ويجيب من بياناتك وحدها.',
      'We consolidate data from your systems and Excel files into a single source, build Power BI or custom dashboards on top of it, then add an assistant that understands questions such as “How did sales at the Jeddah branch last month compare with Riyadh?” and answers from your data alone.',
    ),
    highlights: [t('تحديث تلقائي', 'Automatic refresh'), t('أسئلة بالعربية', 'Questions in Arabic'), t('Power BI', 'Power BI'), t('مصدر موحد للأرقام', 'Single source of truth')],
    deliverables: [
      item(
        t('قاعدة بيانات موحدة', 'Unified dataset'),
        t('بيانات جميع المصادر في مكان واحد، وبتعريفات متفق عليها.', 'Data from every source in one place, with agreed definitions.'),
      ),
      item(
        t('لوحات تشغيلية وتنفيذية', 'Operational and executive dashboards'),
        t('مؤشرات واضحة لكل مستوى، من المشرفين إلى الإدارة العليا.', 'Clear indicators for every level, from supervisors to senior management.'),
      ),
      item(
        t('مساعد للاستعلام عن البيانات', 'Data query assistant'),
        t('يسأل المدير بالعربية، فيحصل على الرقم والرسم البياني والمصدر.', 'Managers ask in Arabic and receive the figure, a chart and the source.'),
      ),
      item(t('تنبيهات المؤشرات', 'Threshold alerts'), t('إشعار عند تجاوز أي مؤشر الحد الذي تحدده.', 'A notification when an indicator crosses the limit you set.')),
    ],
    steps: [
      item(
        t('تحديد الأسئلة الأساسية', 'Agree the key questions'),
        t('ما الذي تحتاج الإدارة إلى معرفته يوميًا وشهريًا؟', 'What does management need to know each day and each month?'),
      ),
      item(t('توحيد البيانات', 'Unify the data'), t('نربط المصادر، وننقّح البيانات، ونوحّد التعريفات.', 'We connect the sources, clean the data and align the definitions.')),
      item(t('بناء اللوحات', 'Build the dashboards'), t('نطوّر نسخة أولى تراجعها معنا، ثم نحسّنها.', 'We develop a first version, review it with you and refine it.')),
      item(
        t('إضافة المساعد', 'Add the assistant'),
        t('بعد التحقق من جودة البيانات، نتيح الاستعلام بالعربية.', 'Once data quality is confirmed, we enable questions in Arabic.'),
      ),
    ],
    examples: [
      item(t('التجزئة', 'Retail'), t('مبيعات الفروع والمخزون والهوامش في لوحة يومية واحدة.', 'Branch sales, stock and margins in a single daily dashboard.')),
      item(
        t('المرافق والمياه', 'Utilities and water'),
        t('تقارير تشغيلية موحدة من محطات ومصادر متعددة.', 'Unified operational reports from multiple sites and sources.'),
      ),
      item(t('الإدارة التنفيذية', 'Executive management'), t('مؤشرات الأداء الاستراتيجية ومتابعة المستهدفات.', 'Strategic KPIs and progress against targets.')),
    ],
    faqs: [
      {
        question: t('بياناتنا موزعة على ملفات Excel كثيرة، فهل يناسبنا الحل؟', 'Our data is spread across many Excel files. Is the solution suitable?'),
        answer: t(
          'نعم، وهي حالة شائعة. نبدأ بتوحيد الملفات، ثم ننقلها تدريجيًا إلى قاعدة بيانات.',
          'Yes, this is common. We start by consolidating the files, then move them gradually into a database.',
        ),
      },
      {
        question: t('هل يمكن أن يختلق المساعد أرقامًا؟', 'Can the assistant invent figures?'),
        answer: t(
          'لا. ينفّذ المساعد استعلامًا على بياناتك، ويعرض النتيجة ومصدرها، ولا يجيب من خارجها.',
          'No. It runs a query on your data, shows the result and its source, and does not answer from anywhere else.',
        ),
      },
      {
        question: t('هل يلزم استخدام Power BI؟', 'Is Power BI required?'),
        answer: t(
          'لا. نعمل مع Power BI أو نبني لوحات مخصصة على موقعك، وفق ما يناسبك.',
          'No. We work with Power BI or build custom dashboards on your own site, whichever suits you.',
        ),
      },
    ],
    ...slots(
      'S05',
      'analytics dashboard',
      art('تضاريس زجاجية من الأعمدة البيانية يعلوها خط نعناعي', 'a glass landscape of bar charts with a mint line above it'),
      [
        art('بطاقات بيانات متفرقة تندمج في لوحة واحدة', 'scattered data cards merging into one dashboard'),
        t('لوحة واحدة تجمع ما كان موزعًا على عشرات الملفات', 'One dashboard for data once spread across dozens of files'),
      ],
      [
        art('سؤال ضوئي يتحول إلى رسم بياني', 'a question of light turning into a chart'),
        t('سؤال بالعربية، وإجابة بالرقم ومصدره', 'A question in Arabic, an answer with the figure and its source'),
      ],
    ),
  },
  {
    slug: 'voice-of-customer',
    order: 6,
    icon: 'audio',
    size: 'wide',
    title: t('تحليل المكالمات وصوت العميل', 'Call and voice-of-customer analytics'),
    summary: t(
      'نستخرج من المكالمات والتقييمات والتعليقات أسباب الشكاوى ومستوى الرضا وجودة الخدمة.',
      'Turns calls and reviews into clear findings on complaints, satisfaction and service quality.',
    ),
    outcome: t(
      'فهم أسباب تواصل عملائك من جميع المكالمات، لا من عينة محدودة.',
      'Understand why customers call, based on every call rather than a small sample.',
    ),
    proof: t('تستند إلى خبرتنا في تطوير Arabic Audio Intelligence', 'Built on our experience developing Arabic Audio Intelligence'),
    headline: t('استمع إلى [كل مكالمة]، لا إلى عينة منها', 'Learn from [every call], not just a sample'),
    intro: t(
      'نطوّر نظامًا يفرّغ المكالمات العربية بلهجاتها، ويلخّصها، ويصنّف أسبابها، ويقيس انطباع العميل، ويتحقق من الالتزام بخطوات الخدمة. وتجمع لوحة واحدة هذه النتائج مع تقييمات المتاجر وتعليقات وسائل التواصل، مع دليل من المكالمة نفسها لكل نتيجة.',
      'We develop a system that transcribes Arabic calls in their dialects, summarises them, classifies the reason, measures customer sentiment and checks that service steps were followed. One dashboard brings the findings together with store reviews and social media comments, each supported by evidence from the call itself.',
    ),
    highlights: [t('تفريغ بالعربية', 'Arabic transcription'), t('أسباب الشكاوى', 'Complaint drivers'), t('جودة الخدمة', 'Service quality'), t('دليل من المكالمة', 'Evidence from the call')],
    deliverables: [
      item(
        t('تفريغ المكالمات العربية', 'Arabic call transcription'),
        t('تحويل المكالمات إلى نص مع تمييز المتحدثين، باللهجات السعودية والخليجية والمصرية.', 'Calls converted to text with each speaker identified, in Saudi, Gulf and Egyptian dialects.'),
      ),
      item(
        t('تصنيف وتلخيص', 'Classification and summaries'),
        t('سبب المكالمة ونتيجتها وانطباع العميل، في سطرين لكل مكالمة.', 'The reason, outcome and customer sentiment, in two lines per call.'),
      ),
      item(
        t('تقييم آلي للجودة', 'Automated quality review'),
        t(
          'هل رحّب الموظف بالعميل؟ هل تحقق من هويته؟ هل قدّم حلًا؟ مع الدليل لكل إجابة.',
          'Did the agent greet the customer, verify their identity and offer a solution? With evidence for each.',
        ),
      ),
      item(
        t('لوحة صوت العميل', 'Voice-of-customer dashboard'),
        t('الاتجاهات الأسبوعية وأكثر الأسباب تكرارًا عبر المكالمات والتقييمات.', 'Weekly trends and the most frequent reasons across calls and reviews.'),
      ),
    ],
    steps: [
      item(
        t('تحديد المعايير', 'Define the criteria'),
        t('أسباب الاتصال ومعايير الجودة والمؤشرات التي تتابعها.', 'Call reasons, quality standards and the indicators you track.'),
      ),
      item(
        t('التجربة على عينة', 'Pilot on a sample'),
        t('نشغّل النظام على مجموعة من مكالماتك، ونراجع النتائج معك.', 'We run the system on a set of your calls and review the results with you.'),
      ),
      item(
        t('ربط المصادر الصوتية', 'Connect the audio sources'),
        t('نظام الاتصال أو التسجيلات المحفوظة، تلقائيًا كل يوم.', 'Your telephony system or stored recordings, processed automatically every day.'),
      ),
      item(
        t('تسليم اللوحة', 'Deliver the dashboard'),
        t('نتابع معك دقة التصنيف ونحسّنها باستمرار.', 'We continue to check and improve classification accuracy with you.'),
      ),
    ],
    examples: [
      item(
        t('البنوك والتمويل', 'Banking and finance'),
        t('مراجعة الالتزام بخطوات التحقق والإفصاح في مكالمات العملاء.', 'Reviewing compliance with verification and disclosure steps in customer calls.'),
      ),
      item(
        t('الاتصالات', 'Telecoms'),
        t('أسباب الشكاوى المتكررة وأثر التغييرات في رضا العملاء.', 'The drivers of recurring complaints and the effect of changes on satisfaction.'),
      ),
      item(
        t('المتاجر والتطبيقات', 'Stores and apps'),
        t('تحليل تقييمات المتاجر وتعليقات العملاء بالعربية.', 'Analysis of store reviews and customer comments in Arabic.'),
      ),
    ],
    faqs: [
      {
        question: t('هل يفهم النظام اللهجات المختلفة؟', 'Does it understand different dialects?'),
        answer: t(
          'نعم. نختبره على مكالماتك الفعلية قبل الاعتماد عليه، ونضبطه على اللهجات الأكثر استخدامًا لدى عملائك.',
          'Yes. We test it on your actual calls before you rely on it and tune it to the dialects your customers use most.',
        ),
      },
      {
        question: t('أين تُحفظ التسجيلات؟', 'Where are the recordings stored?'),
        answer: t('لديك. يمكن تشغيل النظام بالكامل على خوادمك.', 'With you. The entire system can run on your own servers.'),
      },
      {
        question: t('هل يحل محل فريق الجودة؟', 'Does it replace the quality team?'),
        answer: t(
          'لا. يتيح للفريق تغطية جميع المكالمات بدل عينة محدودة، والتركيز على ما يتطلب تدخلًا.',
          'No. It lets the team cover every call instead of a limited sample and focus on what needs action.',
        ),
      },
    ],
    ...slots(
      'S06',
      'call audio',
      art('موجة صوتية من الزجاج تتحول في وسطها إلى نص مضيء', 'a glass sound wave that turns into glowing text lines in the middle'),
      [
        art('موجات صوت كثيرة تتجمع في مسار واحد مرتب', 'many sound waves gathering into one ordered stream'),
        t('كل مكالمة تتحول إلى نص وسبب ونتيجة', 'Every call becomes a transcript, a reason and an outcome'),
      ],
      [art('خط اتجاه نعناعي يصعد فوق موجات هادئة', 'a mint trend line rising above calm waves'), t('رصد الاتجاهات قبل أن تتفاقم المشكلة', 'Trends identified before a problem grows')],
    ),
  },
  {
    slug: 'forecasting',
    order: 7,
    icon: 'trending',
    title: t('التنبؤ بالطلب ودعم القرار', 'Demand forecasting and decision support'),
    summary: t(
      'نماذج تتوقع الطلب والمبيعات واحتياج المخزون، مع مراعاة مواسم مثل رمضان والحج والأعياد.',
      'Forecasts demand, sales and stock, accounting for seasons such as Ramadan, Hajj and Eid.',
    ),
    outcome: t('هدر أقل في المخزون، ونقص أقل في مواسم الذروة.', 'Less excess stock, and fewer shortages in peak seasons.'),
    headline: t('خطّط للطلب [قبل موسم الذروة]', 'Plan for demand [before the peak arrives]'),
    intro: t(
      'نبني نموذج توقع على بيانات مبيعاتك وعملياتك، ونضيف إليه العوامل المؤثرة في سوقك: المواسم والعروض ومواعيد صرف الرواتب والمناسبات. وتعرض لوحة واضحة الكميات المقترحة وسبب كل توقع، ويبقى القرار النهائي لك.',
      'We build a forecasting model on your sales and operations data and add the factors that influence your market: seasons, promotions, salary dates and events. A clear dashboard presents the suggested quantities and the reason behind each forecast; the final decision remains yours.',
    ),
    highlights: [t('مواسم رمضان والحج', 'Ramadan and Hajj seasons'), t('لكل فرع ومنتج', 'By branch and product'), t('توقعات مفسّرة', 'Explained forecasts')],
    deliverables: [
      item(t('نموذج توقع مخصص', 'Custom forecasting model'), t('مدرّب على بياناتك، لكل منتج أو فرع أو منطقة.', 'Trained on your data, by product, branch or region.')),
      item(
        t('عوامل السوق المحلي', 'Local market factors'),
        t('المواسم والعطلات والعروض ومواعيد الرواتب ضمن النموذج.', 'Seasons, holidays, promotions and salary dates built into the model.'),
      ),
      item(
        t('لوحة التوصيات', 'Recommendations dashboard'),
        t('كميات مقترحة للطلب أو التوظيف، مع هامش واضح لعدم اليقين.', 'Suggested order quantities or staffing levels, with a clear margin of uncertainty.'),
      ),
      item(
        t('مراجعة الدقة', 'Accuracy reviews'),
        t('نقارن التوقعات بالنتائج الفعلية دوريًا، ونعيد التدريب عند الحاجة.', 'We compare forecasts with actual results periodically and retrain when needed.'),
      ),
    ],
    steps: [
      item(t('مراجعة البيانات التاريخية', 'Review historical data'), t('المتوفر منها، ومستوى جودتها، وما ينقصها.', 'What is available, how reliable it is and what is missing.')),
      item(
        t('بناء نموذج أولي', 'Build an initial model'),
        t('نختبره على فترة سابقة لقياس مدى قربه من النتائج الفعلية.', 'We test it on a past period to see how close it comes to actual results.'),
      ),
      item(
        t('عرض النتائج', 'Present the results'),
        t('في لوحة واضحة لفريقي التخطيط والمشتريات.', 'In a dashboard that is clear to your planning and purchasing teams.'),
      ),
      item(t('التشغيل والمراقبة', 'Run and monitor'), t('تحديث دوري تلقائي، مع مراجعة مستمرة للدقة.', 'Regular automatic updates with ongoing accuracy reviews.')),
    ],
    examples: [
      item(
        t('التجزئة والمطاعم', 'Retail and restaurants'),
        t('كميات الطلب لكل فرع قبل المواسم والعروض.', 'Order quantities for each branch ahead of seasons and promotions.'),
      ),
      item(t('سلاسل الإمداد', 'Supply chains'), t('توقع احتياج المستودعات والنقل.', 'Forecasting warehouse and transport requirements.')),
      item(
        t('مراكز الخدمة', 'Service centres'),
        t('عدد الموظفين المطلوب في كل وردية وفق الطلب المتوقع.', 'The staff required for each shift, based on expected demand.'),
      ),
    ],
    faqs: [
      {
        question: t('كم نحتاج من البيانات التاريخية؟', 'How much historical data do we need?'),
        answer: t(
          'كلما زادت كان أفضل، ويُفضّل أن تغطي كل موسم أكثر من مرة. نراجع ما لديك ونوضح لك بصراحة مدى كفايته.',
          'The more, the better, ideally covering each season more than once. We review what you have and tell you frankly whether it is sufficient.',
        ),
      },
      {
        question: t('إلى أي مدى يمكن الاعتماد على التوقعات؟', 'How far can we rely on the forecasts?'),
        answer: t(
          'يرافق كل توقع هامش لعدم اليقين، ونقيس الدقة باستمرار، فتعرف متى تعتمد عليه ومتى تراجعه.',
          'Each forecast comes with a margin of uncertainty and we measure accuracy continuously, so you know when to rely on it and when to review it.',
        ),
      },
      {
        question: t('هل يحل محل فريق التخطيط؟', 'Does it replace the planning team?'),
        answer: t('لا. يمنح الفريق نقطة بداية أفضل، ويبقى القرار له.', 'No. It gives the team a better starting point, and the decision remains theirs.'),
      },
    ],
    ...slots(
      'S07',
      'demand forecast',
      art('خط زمني زجاجي يمتد إلى الأمام ويتسع نحو المستقبل', 'a glass timeline reaching forward and widening into the future'),
      [
        art('أعمدة موسمية تعلو وتنخفض مثل هلال يتكرر', 'seasonal columns rising and falling like a recurring crescent'),
        t('توقعات تراعي مواسم سوقك', 'Forecasts that account for your market’s seasons'),
      ],
      [art('رقم مضيء تحيط به العوامل التي صنعته', 'a glowing figure surrounded by the factors that made it'), t('سبب واضح لكل كمية مقترحة', 'A clear reason for every suggested quantity')],
    ),
  },
  {
    slug: 'risk-compliance',
    order: 8,
    icon: 'shield',
    title: t('كشف الاحتيال وإدارة المخاطر والامتثال', 'Fraud detection, risk and compliance'),
    summary: t(
      'نماذج تراقب المعاملات والمطالبات والعقود، وترصد الأنماط غير المعتادة، وتفسّر كل تنبيه.',
      'Monitors transactions, claims and contracts, flags unusual patterns and explains every alert.',
    ),
    outcome: t('رصد مبكر للمخاطر، وتركيز أكبر على الحالات التي تستحق التحقيق.', 'Earlier detection of risk, and greater focus on the cases that merit investigation.'),
    headline: t('رصد [مبكر] للمخاطر، مع تفسير كل تنبيه', 'Detect risk [early], with the reason behind every alert'),
    intro: t(
      'نبني طبقة مراقبة تفحص المعاملات أو المطالبات فور حدوثها، وتمنح كل حالة درجة مخاطرة مع أسبابها. وفي جانب الامتثال، نقارن العقود والسياسات بالمتطلبات التنظيمية، ونحدد البنود الناقصة أو المتعارضة لمراجعتها، ويبقى القرار للمختصين لديك.',
      'We build a monitoring layer that examines transactions or claims as they occur and assigns each case a risk score with its reasons. For compliance, we compare contracts and policies with regulatory requirements and identify missing or conflicting clauses for review. The decision remains with your specialists.',
    ),
    highlights: [t('تنبيهات مفسّرة', 'Explained alerts'), t('مراقبة لحظية', 'Real-time monitoring'), t('مراجعة العقود', 'Contract review')],
    deliverables: [
      item(
        t('نموذج لرصد الأنماط', 'Pattern detection model'),
        t('يتعلّم السلوك المعتاد ويرصد ما يخرج عنه.', 'Learns normal behaviour and detects what departs from it.'),
      ),
      item(
        t('درجة مخاطرة مفسّرة', 'Explained risk score'),
        t('يوضح كل تنبيه أسبابه، ليتخذ المحقق قراره بسرعة.', 'Each alert states its reasons, so investigators can decide quickly.'),
      ),
      item(
        t('مراجعة امتثال المستندات', 'Document compliance review'),
        t('مقارنة العقود والسياسات بقائمة المتطلبات، وتحديد الفجوات.', 'Contracts and policies compared with a checklist of requirements, with the gaps identified.'),
      ),
      item(
        t('لوحة إدارة الحالات', 'Case management dashboard'),
        t('متابعة التنبيهات وحالتها ونتائجها، مع سجل تدقيق كامل.', 'Alerts, their status and their outcome, with a full audit trail.'),
      ),
    ],
    steps: [
      item(
        t('فهم المخاطر', 'Understand the risks'),
        t('أنواع الاحتيال أو المخالفات ذات الأولوية لديك، والحالات السابقة.', 'The types of fraud or breach that matter most to you, and past cases.'),
      ),
      item(t('البناء والاختبار', 'Build and test'), t('على بيانات سابقة معروفة النتيجة.', 'On historical data with known outcomes.')),
      item(
        t('التشغيل إلى جانب فريقك', 'Run alongside your team'),
        t('تصل التنبيهات إلى المحققين، ونقيس جودتها معهم.', 'Alerts go to your investigators, and we measure their quality together.'),
      ),
      item(t('التحديث المستمر', 'Continuous updates'), t('تتغير الأنماط، لذلك نحدّث النموذج بانتظام.', 'Patterns change, so we update the model regularly.')),
    ],
    examples: [
      item(t('البنوك والمدفوعات', 'Banking and payments'), t('المعاملات غير المعتادة ونشاط الحسابات المشبوه.', 'Unusual transactions and suspicious account activity.')),
      item(t('التأمين', 'Insurance'), t('المطالبات المتكررة، والمبالغ غير المنطقية، والمستندات المتشابهة.', 'Repeated claims, implausible amounts and near-identical documents.')),
      item(t('المشتريات', 'Procurement'), t('الفواتير المكررة، وأنماط التسعير غير المعتادة لدى الموردين.', 'Duplicate invoices and unusual supplier pricing patterns.')),
    ],
    faqs: [
      {
        question: t('هل يوقف النظام المعاملات تلقائيًا؟', 'Does the system stop transactions automatically?'),
        answer: t(
          'نصمّمه ليرفع التنبيه ويترك القرار للمختص، إلا إذا قررت غير ذلك في الحالات الواضحة.',
          'We design it to raise an alert and leave the decision to your specialist, unless you decide otherwise for clear-cut cases.',
        ),
      },
      {
        question: t('كيف تتعاملون مع نظام حماية البيانات الشخصية؟', 'How do you address the Personal Data Protection Law?'),
        answer: t(
          'نصمّم كل حل بما يراعي نظام حماية البيانات الشخصية في المملكة، مثل تقليل البيانات المستخدمة وحفظها داخل المملكة، ونعمل مع فريق الامتثال لديك.',
          'We design each solution with Saudi Arabia’s Personal Data Protection Law (PDPL) in mind, for example by minimising the data used and keeping it inside the Kingdom, and we work with your compliance team.',
        ),
      },
      {
        question: t('كيف نحدّ من التنبيهات غير الدقيقة؟', 'How are false alerts kept to a minimum?'),
        answer: t(
          'نضبط الحدود مع فريقك، ونقيس نسبة التنبيهات المفيدة، ونحسّنها مع الوقت.',
          'We set thresholds with your team, measure how many alerts were useful and improve that over time.',
        ),
      },
    ],
    ...slots(
      'S08',
      'risk shield',
      art('درع زجاجي من خلايا سداسية تضيء إحداها بالنعناعي', 'a glass shield of hexagon cells with one lit in mint'),
      [
        art('شبكة من النقاط تخرج منها نقطة واحدة عن النمط', 'a grid of dots with one point breaking the pattern'),
        t('سبب واضح لكل تنبيه، وقرار أسرع للمختص', 'A clear reason for every alert, and a faster decision for the specialist'),
      ],
      [
        art('صفحة عقد زجاجية يضيء فيها سطر ناقص', 'a glass contract page with a missing line lit up'),
        t('كشف البنود الناقصة قبل توقيع العقد', 'Missing clauses found before the contract is signed'),
      ],
    ),
  },
  {
    slug: 'computer-vision',
    order: 9,
    icon: 'scan-eye',
    title: t('الرؤية الحاسوبية', 'Computer vision'),
    summary: t(
      'نماذج تعدّ وتفحص وتراقب السلامة وتقرأ العدادات واللوحات من كاميراتك الحالية.',
      'Counts, inspects, monitors safety and reads meters and plates through your cameras.',
    ),
    outcome: t('مراقبة مستمرة، وتنبيه فوري لما يتطلب تدخلًا.', 'Continuous monitoring, with an immediate alert when action is needed.'),
    headline: t('حوّل كاميراتك إلى [مصدر معلومات]', 'Turn your cameras into [a source of insight]'),
    intro: t(
      'نطوّر نماذج رؤية حاسوبية لاحتياج محدد لديك: فحص جودة المنتجات على خط الإنتاج، أو عدّ الزوار والمخزون، أو التحقق من ارتداء معدات السلامة في المواقع، أو قراءة العدادات واللوحات. وتعمل على أجهزة في موقعك أو على خوادمك، دون إرسال الفيديو إلى الخارج.',
      'We develop computer vision models for a specific need: product quality inspection on the line, counting visitors and stock, checking that safety equipment is worn on site, or reading meters and plates. They run on devices at your site or on your servers, without sending video outside.',
    ),
    highlights: [t('كاميراتك الحالية', 'Your existing cameras'), t('معالجة داخل الموقع', 'On-site processing'), t('تنبيهات فورية', 'Instant alerts')],
    deliverables: [
      item(t('نموذج رؤية مخصص', 'Custom vision model'), t('مدرّب على صور من بيئتك الفعلية.', 'Trained on images from your own environment.')),
      item(t('معالجة داخل الموقع', 'On-site processing'), t('على أجهزة قريبة من الكاميرات أو على خوادمك.', 'On devices near the cameras or on your servers.')),
      item(
        t('تنبيهات ولوحة معلومات', 'Alerts and dashboard'),
        t('تنبيه فوري عند رصد الحالة المطلوبة، ولوحة تعرض الأعداد والاتجاهات.', 'An immediate alert when the event is detected, and a dashboard of counts and trends.'),
      ),
      item(
        t('حماية للخصوصية', 'Privacy protection'),
        t('إخفاء الوجوه وحفظ الضروري من البيانات فقط، وفق سياستك.', 'Faces blurred and only essential data retained, in line with your policy.'),
      ),
    ],
    steps: [
      item(
        t('تحديد الحالة', 'Define the use case'),
        t('ما الذي يجب أن يرصده النظام، وما الإجراء المطلوب عند رصده.', 'What the system must detect, and what should happen when it does.'),
      ),
      item(
        t('جمع الصور وتصنيفها', 'Collect and label images'),
        t('من كاميراتك، وفي ظروف الإضاءة والزوايا الفعلية.', 'From your cameras, under actual lighting and angles.'),
      ),
      item(t('تجربة أولية في موقع واحد', 'Pilot at one site'), t('نقيس النتائج قبل التوسع.', 'We measure the results before expanding.')),
      item(t('التوسع والمراقبة', 'Expand and monitor'), t('إلى مواقع أخرى، مع متابعة مستمرة للأداء.', 'To further sites, with ongoing performance monitoring.')),
    ],
    examples: [
      item(t('المصانع', 'Manufacturing'), t('كشف عيوب المنتجات والتغليف على خط الإنتاج.', 'Detecting product and packaging defects on the production line.')),
      item(
        t('المواقع الإنشائية والصناعية', 'Construction and industrial sites'),
        t(
          'التحقق من ارتداء الخوذ والسترات، والتنبيه عند دخول المناطق الخطرة.',
          'Checking that helmets and vests are worn, and alerting when danger zones are entered.',
        ),
      ),
      item(
        t('التجزئة والمستودعات', 'Retail and warehouses'),
        t('عدّ الزوار، ورصد الرفوف الفارغة، وجرد المخزون.', 'Counting visitors, identifying empty shelves and checking stock.'),
      ),
    ],
    faqs: [
      {
        question: t('هل نحتاج إلى كاميرات جديدة؟', 'Do we need new cameras?'),
        answer: t(
          'غالبًا لا. نبدأ بكاميراتك الحالية، ولا نقترح تعديلًا إلا إذا كانت الزاوية أو الدقة غير كافية.',
          'Usually not. We start with your existing cameras and recommend changes only if the angle or resolution is insufficient.',
        ),
      },
      {
        question: t('كيف تُحفظ خصوصية الأشخاص في الفيديو؟', 'How is the privacy of people on camera protected?'),
        answer: t(
          'نصمّم النظام ليحفظ النتائج بدل الفيديو كلما أمكن، ونخفي الوجوه عند الحاجة، وفق سياستك والأنظمة المعمول بها.',
          'We design the system to store results rather than video wherever possible, and to blur faces where needed, in line with your policy and applicable regulations.',
        ),
      },
      {
        question: t('هل يعمل دون اتصال بالإنترنت؟', 'Does it work without an internet connection?'),
        answer: t('نعم. يمكن تشغيله بالكامل على أجهزة داخل الموقع.', 'Yes. It can run entirely on devices at your site.'),
      },
    ],
    ...slots(
      'S09',
      'vision lens',
      art('عدسة زجاجية كبيرة يمر فيها شبكة مسح ضوئية', 'a large glass lens with a light scanning grid passing through it'),
      [
        art('مربعات تحديد ضوئية تحيط بأشكال هندسية على خط إنتاج', 'light bounding boxes around geometric shapes on a production line'),
        t('يرصد النموذج ما تلتقطه الكاميرا ويحلّله', 'The model detects and interprets what the camera captures'),
      ],
      [
        art('جهاز صغير مضيء بجانب كاميرا، والبيانات تبقى داخل دائرة', 'a small glowing device next to a camera, with the data kept inside a circle'),
        t('معالجة داخل موقعك، دون إرسال الفيديو إلى الخارج', 'Processed on site, with no video sent outside'),
      ],
    ),
  },
  {
    slug: 'private-ai',
    order: 10,
    icon: 'server',
    title: t('ذكاء اصطناعي خاص داخل بيئتك', 'Private AI in your environment'),
    summary: t(
      'نشغّل النماذج اللغوية على خوادمك أو في سحابة داخل المملكة، ونكيّفها مع بياناتك.',
      'Runs language models on your servers or in a cloud inside Saudi Arabia, adapted to your data.',
    ),
    outcome: t('قدرات الذكاء الاصطناعي الحديثة، مع بقاء بياناتك تحت سيطرتك.', 'Modern AI capabilities, with your data remaining under your control.'),
    proof: t('تستند إلى خبرتنا في تطوير InterviewIQ وArabic Audio Intelligence', 'Built on our experience developing InterviewIQ and Arabic Audio Intelligence'),
    headline: t('ذكاء اصطناعي يعمل [داخل بيئتك] ووفق شروطك', 'AI that runs [in your environment], on your terms'),
    intro: t(
      'للجهات التي لا يمكنها إرسال بياناتها إلى خدمات خارجية: نختار النموذج الأنسب من النماذج المفتوحة مثل LLaMA وQwen والنماذج العربية، ونشغّله على بنيتك التقنية، ونكيّفه مع مصطلحاتك وبياناتك، ونبني حوله ضوابط الحماية والصلاحيات والمراقبة.',
      'For organisations that cannot send data to external services: we select the most suitable open model, such as LLaMA, Qwen or an Arabic model, run it on your infrastructure, adapt it to your terminology and data, and build security, access control and monitoring around it.',
    ),
    highlights: [t('داخل المملكة', 'Inside the Kingdom'), t('نماذج مفتوحة', 'Open models'), t('مكيّف مع بياناتك', 'Adapted to your data'), t('صلاحيات ومراقبة', 'Access and monitoring')],
    deliverables: [
      item(
        t('اختيار النموذج وتقييمه', 'Model selection and evaluation'),
        t('نقارن النماذج على مهامك الفعلية بالعربية قبل الاختيار.', 'We compare models on your actual tasks in Arabic before choosing.'),
      ),
      item(
        t('التشغيل على بنيتك التقنية', 'Deployment on your infrastructure'),
        t('على خوادمك أو في سحابة داخل المملكة، مع خطة للأجهزة المطلوبة.', 'On your servers or in a cloud inside Saudi Arabia, with a plan for the hardware required.'),
      ),
      item(
        t('التكييف مع بياناتك', 'Adaptation to your data'),
        t('تدريب إضافي أو ربط بمكتبة المعرفة لديك، وفق الحاجة.', 'Further training or a connection to your knowledge library, as required.'),
      ),
      item(
        t('الحماية والحوكمة', 'Security and governance'),
        t('صلاحيات، وسجلات استخدام، وضوابط لما يمكن أن يجيب عنه النموذج.', 'Access rights, usage logs and controls on what the model may answer.'),
      ),
    ],
    steps: [
      item(
        t('تحديد المتطلبات', 'Define the requirements'),
        t('حساسية البيانات، والمهام المطلوبة، والأنظمة الواجب الالتزام بها.', 'Data sensitivity, the tasks required and the regulations that apply.'),
      ),
      item(t('تقييم النماذج', 'Evaluate models'), t('اختبارات على أمثلة من عملك لاختيار الأنسب.', 'Tests on examples from your work to identify the best fit.')),
      item(
        t('التشغيل والتكييف', 'Deploy and adapt'),
        t('نجهّز البنية التقنية، ونشغّل النموذج، ونكيّفه مع بياناتك.', 'We prepare the infrastructure, run the model and adapt it to your data.'),
      ),
      item(
        t('التسليم والمراقبة', 'Hand over and monitor'),
        t('لوحة لمتابعة الأداء والاستخدام، مع دعم مستمر.', 'A dashboard for performance and usage, with ongoing support.'),
      ),
    ],
    examples: [
      item(
        t('الجهات الحكومية', 'Government entities'),
        t('مساعدات داخلية تعمل على بيانات لا يجوز أن تغادر الجهة.', 'Internal assistants working with data that must not leave the entity.'),
      ),
      item(
        t('البنوك والتأمين', 'Banking and insurance'),
        t('تحليل المستندات والمحادثات الحساسة داخل بيئة المؤسسة نفسها.', 'Analysis of sensitive documents and conversations inside the institution’s own environment.'),
      ),
      item(
        t('الرعاية الصحية', 'Healthcare'),
        t('تلخيص الملفات والملاحظات الطبية دون إرسالها إلى أي خدمة خارجية.', 'Summaries of medical files and notes without sending them to any external service.'),
      ),
    ],
    faqs: [
      {
        question: t('ما مستوى النماذج المفتوحة في العربية؟', 'How well do open models handle Arabic?'),
        answer: t(
          'تحسّن أداؤها كثيرًا، لكنه يختلف من مهمة إلى أخرى، لذلك نختبرها على أمثلتك قبل اتخاذ أي قرار.',
          'They have improved considerably, but performance varies by task, so we test them on your examples before any decision.',
        ),
      },
      {
        question: t('ما الأجهزة المطلوبة؟', 'What hardware is required?'),
        answer: t(
          'يعتمد ذلك على حجم النموذج وعدد المستخدمين، ونقدّم لك خيارات واضحة قبل الشراء.',
          'It depends on the size of the model and the number of users. We present clear options before you buy.',
        ),
      },
      {
        question: t('هل يمكن البدء في السحابة ثم الانتقال إلى خوادمنا؟', 'Can we start in the cloud and move to our servers later?'),
        answer: t('نعم. نصمّم الحل ليعمل في البيئتين.', 'Yes. We design the solution to work in both environments.'),
      },
    ],
    ...slots(
      'S10',
      'private server',
      art('خزانة خوادم زجاجية بقلب نعناعي مضيء داخل دائرة مغلقة', 'a glass server cabinet with a glowing mint core inside a closed ring'),
      [
        art('دائرة حماية ضوئية تحيط بنموذج وبياناته', 'a ring of light around a model and its data'),
        t('يعمل النموذج داخل بنيتك التقنية، وتبقى بياناتك فيها', 'The model runs inside your infrastructure, and your data stays there'),
      ],
      [art('مفاتيح وأقفال زجاجية على مسارات البيانات', 'glass keys and locks on data paths'), t('صلاحيات محددة وسجل لكل استخدام', 'Defined access rights and a log of every use')],
    ),
  },
]
