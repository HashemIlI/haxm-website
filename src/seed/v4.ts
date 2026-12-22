/**
 * Content of the service pages (December 2026): ten services chosen for what companies and
 * public bodies in Saudi Arabia and the Gulf ask for, each with its own page, and a code for
 * every picture so each temporary picture can be matched with its prompt (docs/image-prompts.md).
 * Used by the seed for new sites, and by upgrade.ts (version 4) for existing ones.
 *
 * Rules from the brand plan still hold: no invented clients, numbers or results. A "proof" line
 * is only set where an earlier project really backs the service.
 */
import { type Bi, t } from './v2'

/** A picture the site needs: its code, a label that picks the temporary drawing, its alt text and size. */
export type ImageSlot = { slot: string; label: string; alt: Bi; size: { width: number; height: number }; caption?: Bi }

const MAIN = { width: 1600, height: 1000 }
const BANNER = { width: 2100, height: 900 }

type Item = { title: Bi; description: Bi }
export const item = (title: Bi, description: Bi): Item => ({ title, description })

export type ServiceSeed = {
  slug: string
  order: number
  icon: string
  size?: 'wide'
  title: Bi
  summary: Bi
  outcome: Bi
  proof?: Bi
  headline: Bi
  intro: Bi
  highlights: Bi[]
  deliverables: Item[]
  steps: Item[]
  examples: Item[]
  faqs: { question: Bi; answer: Bi }[]
  image: ImageSlot
  gallery: ImageSlot[]
}

/** Alt texts say what the finished picture will show, and that this one is temporary. */
export const art = (ar: string, en: string) => t(`صورة فنية مؤقتة: ${ar}`, `Temporary abstract picture: ${en}`)

export const slots = (code: string, label: string, main: Bi, b: [Bi, Bi], c: [Bi, Bi]) => ({
  image: { slot: `${code}-A`, label, alt: main, size: MAIN },
  gallery: [
    { slot: `${code}-B`, label: `${label} scene`, alt: b[0], caption: b[1], size: BANNER },
    { slot: `${code}-C`, label: `${label} detail`, alt: c[0], caption: c[1], size: BANNER },
  ],
})

export const services4: ServiceSeed[] = [
  {
    slug: 'customer-service-agents',
    order: 1,
    icon: 'headset',
    size: 'wide',
    title: t('وكلاء خدمة العملاء بالعربية', 'Arabic customer service agents'),
    summary: t(
      'وكيل ذكي يرد على عملائك في واتساب والموقع والهاتف باللهجة السعودية والفصحى، يجيب من سياساتك، وينفذ الطلبات البسيطة، ويحوّل الحالات الصعبة لفريقك.',
      'An AI agent that answers your customers on WhatsApp, your website and the phone, in Saudi dialect and standard Arabic. It answers from your policies, handles simple requests and hands hard cases to your team.',
    ),
    outcome: t('ردود فورية على مدار الساعة، وفريقك يتفرغ للحالات التي تحتاجه.', 'Instant answers around the clock, while your team focuses on the cases that need it.'),
    proof: t('مبني على خبرة SupportFlow AI', 'Built on our work on SupportFlow AI'),
    headline: t('عملاؤك يجدون الإجابة [في ثوانٍ]، بلهجتهم', 'Your customers get answers [in seconds], in their own dialect'),
    intro: t(
      'نبني وكيلًا يفهم أسئلة عملائك كما يكتبونها، ويجيب من سياساتك وأسعارك وأدلتك المعتمدة فقط، ويذكر المصدر. وعندما يحتاج الأمر لإنسان، ينقل المحادثة كاملة لموظف دون أن يعيد العميل كلامه.',
      'We build an agent that understands your customers’ questions as they write them, answers only from your approved policies, prices and guides, and shows the source. When a person is needed, it hands over the whole conversation so the customer never repeats themselves.',
    ),
    highlights: [t('اللهجة السعودية', 'Saudi dialect'), t('واتساب والموقع', 'WhatsApp and web'), t('تحويل لموظف', 'Hand-over to staff'), t('بمصدر واضح', 'With a clear source')],
    deliverables: [
      item(t('وكيل محادثة على قنواتك', 'A chat agent on your channels'), t('يعمل على واتساب للأعمال وموقعك وتطبيقك، بنفس المعرفة ونفس الأسلوب.', 'It works on WhatsApp Business, your website and your app, with the same knowledge and tone.')),
      item(t('إجابات من مصادرك المعتمدة', 'Answers from your approved sources'), t('يقرأ سياساتك وأسئلتك الشائعة وأدلة المنتجات، ولا يجيب بما ليس فيها.', 'It reads your policies, FAQs and product guides, and does not answer beyond them.')),
      item(t('تنفيذ الطلبات البسيطة', 'Simple requests, done'), t('تتبع الطلب، حجز موعد، فتح تذكرة، تحديث بيانات، بعد ربطه بأنظمتك.', 'Order tracking, booking an appointment, opening a ticket or updating details, once it is connected to your systems.')),
      item(t('لوحة متابعة للمحادثات', 'A conversations dashboard'), t('ترى ما يسأل عنه العملاء، وأين يتوقف الوكيل، وما الذي يحتاج تحسينًا.', 'See what customers ask about, where the agent stops and what needs improving.')),
      item(t('وكيل صوتي عند الحاجة', 'A voice agent, if you need one'), t('يرد على المكالمات الواردة بالعربية، ويفهم الطلب، ويحوّلها للموظف المناسب.', 'It answers incoming calls in Arabic, understands the request and routes the call to the right person.')),
    ],
    steps: [
      item(t('نجمع المعرفة', 'Gather the knowledge'), t('نراجع معك الأسئلة المتكررة والسياسات والقنوات التي يتواصل منها عملاؤك.', 'We go through the common questions, your policies and the channels your customers use.')),
      item(t('نبني ونختبر', 'Build and test'), t('نبني نسخة أولى ونختبرها على محادثات حقيقية قبل أن يراها أي عميل.', 'We build a first version and test it on real conversations before any customer sees it.')),
      item(t('نطلق بالتدريج', 'Launch step by step'), t('نبدأ بقناة واحدة أو بساعات محددة، ثم نوسّع.', 'We start with one channel or set hours, then widen.')),
      item(t('نحسّن كل أسبوع', 'Improve every week'), t('نراجع المحادثات التي لم يُجب عنها ونضيف ما ينقص.', 'We review the conversations it could not answer and add what is missing.')),
    ],
    examples: [
      item(t('التجزئة والتجارة الإلكترونية', 'Retail and e-commerce'), t('حالة الطلب، الاسترجاع والاستبدال، توفر المقاسات، وطرق الدفع.', 'Order status, returns and exchanges, size availability and payment options.')),
      item(t('العيادات والمستشفيات', 'Clinics and hospitals'), t('حجز المواعيد وتعديلها، ومواعيد الأطباء، والتعليمات قبل الزيارة.', 'Booking and changing appointments, doctors’ hours and instructions before a visit.')),
      item(t('الاتصالات والمرافق', 'Telecoms and utilities'), t('الفواتير والأعطال وطلبات الخدمة الجديدة، مع تحويل البلاغات العاجلة لموظف.', 'Bills, outages and new service requests, with urgent reports passed to a person.')),
    ],
    faqs: [
      {
        question: t('هل يفهم الوكيل اللهجة السعودية؟', 'Does the agent understand Saudi dialect?'),
        answer: t('نعم. نختبره على أسئلة مكتوبة باللهجة السعودية والخليجية والفصحى، ونضبط ردوده لتناسب أسلوب علامتك.', 'Yes. We test it on questions written in Saudi and Gulf dialects and standard Arabic, and tune its replies to your brand’s tone.'),
      },
      {
        question: t('ماذا يحدث إذا لم يعرف الإجابة؟', 'What if it does not know the answer?'),
        answer: t('لا يخمّن. يقول ذلك بوضوح ويحوّل المحادثة لموظف مع ملخص لما سبق.', 'It does not guess. It says so clearly and passes the conversation to a member of staff with a summary.'),
      },
      {
        question: t('هل يمكن ربطه بنظامنا الحالي؟', 'Can it connect to our current system?'),
        answer: t('نعم، نربطه بأنظمة الطلبات أو الحجز أو التذاكر التي تستخدمها عبر واجهاتها البرمجية.', 'Yes. We connect it to the order, booking or ticketing systems you already use through their APIs.'),
      },
    ],
    ...slots(
      'S01',
      'customer service chat',
      art('فقاعات محادثة زجاجية تطفو في ضوء نعناعي', 'glass chat bubbles floating in mint light'),
      [art('مسارات ضوئية تربط قنوات المحادثة ببعضها', 'light paths linking chat channels together'), t('محادثة واحدة تنتقل بين القنوات دون أن تضيع', 'One conversation that moves between channels without getting lost')],
      [art('فقاعة محادثة تنتقل من شكل آلي إلى يد موظف', 'a chat bubble passing from the agent to a person'), t('يتولى الوكيل المتكرر، ويحوّل لفريقك ما يحتاج إنسانًا', 'The agent takes the routine, and passes your team what needs a person')],
    ),
  },
  {
    slug: 'knowledge-assistant',
    order: 2,
    icon: 'bot',
    title: t('مساعد المعرفة الداخلي', 'Internal knowledge assistant'),
    summary: t(
      'مساعد يجيب موظفيك من سياسات الشركة وإجراءاتها وعقودها ومحاضرها، بالعربية والإنجليزية، ويذكر الملف والصفحة لكل إجابة.',
      'An assistant that answers your staff from company policies, procedures, contracts and minutes, in Arabic and English, citing the file and page of every answer.',
    ),
    outcome: t('كل موظف يجد المعلومة الصحيحة دون أن يسأل زميله.', 'Every employee finds the right answer without asking a colleague.'),
    headline: t('كل ما تعرفه شركتك، [بسؤال واحد]', 'Everything your company knows, [one question away]'),
    intro: t(
      'نربط المساعد بمكتبة ملفاتك: السياسات والأدلة والعقود والعروض والمحاضر. يبحث فيها بالمعنى لا بالكلمات فقط، ويجيب بإيجاز مع رابط المصدر، ويحترم صلاحيات كل موظف فلا يرى إلا ما يحق له.',
      'We connect the assistant to your files: policies, guides, contracts, proposals and minutes. It searches by meaning, not just keywords, answers briefly with a link to the source, and respects each person’s access, so nobody sees what they should not.',
    ),
    highlights: [t('بحث بالمعنى', 'Search by meaning'), t('يذكر المصدر', 'Cites the source'), t('حسب الصلاحيات', 'Respects access rights'), t('عربي وإنجليزي', 'Arabic and English')],
    deliverables: [
      item(t('مكتبة معرفة موحدة', 'One searchable knowledge library'), t('نجمع الملفات من المجلدات المشتركة والبريد وأنظمة الوثائق في مكان واحد قابل للبحث.', 'We bring files from shared drives, email and document systems into one searchable place.')),
      item(t('مساعد محادثة للموظفين', 'A chat assistant for staff'), t('في المتصفح أو داخل أدوات التواصل التي يستخدمها فريقك، يجيب ويقتبس النص من المصدر.', 'In the browser or inside the chat tools your team uses, answering and quoting the source text.')),
      item(t('صلاحيات وسجل استخدام', 'Access rights and an audit log'), t('كل موظف يرى ملفات قسمه فقط، وكل سؤال مسجل للمراجعة.', 'Each person sees only their department’s files, and every question is logged for review.')),
      item(t('تحديث تلقائي', 'Automatic updates'), t('عندما يتغير ملف أو يُضاف جديد، يعرفه المساعد دون إعادة بناء.', 'When a file changes or a new one is added, the assistant knows it without a rebuild.')),
    ],
    steps: [
      item(t('نحدد المصادر', 'Choose the sources'), t('أي الملفات تدخل، ومن يحق له رؤية ماذا.', 'Which files go in, and who may see what.')),
      item(t('نجهز الملفات', 'Prepare the files'), t('ننظفها ونفهرسها، ونقرأ الملفات الممسوحة ضوئيًا بالعربية.', 'We clean and index them, and read scanned files in Arabic.')),
      item(t('نختبر بأسئلة فريقك', 'Test with your team’s questions'), t('نجمع أسئلة حقيقية من موظفيك ونتأكد أن الإجابات صحيحة ومصدرها واضح.', 'We collect real questions from your staff and check every answer and its source.')),
      item(t('نطلق ونوسّع', 'Launch and expand'), t('نبدأ بقسم واحد، ثم نضيف الأقسام والمصادر.', 'We start with one department, then add departments and sources.')),
    ],
    examples: [
      item(t('الموارد البشرية', 'Human resources'), t('أسئلة الإجازات والبدلات والسياسات الداخلية دون انتظار رد القسم.', 'Questions on leave, allowances and internal policies, without waiting for HR to reply.')),
      item(t('الشؤون القانونية والعقود', 'Legal and contracts'), t('إيجاد بند معين في مئات العقود، ومقارنة الشروط بين عقدين.', 'Finding a clause across hundreds of contracts, and comparing terms between two.')),
      item(t('الجهات الحكومية وشبه الحكومية', 'Government and semi-government bodies'), t('الأنظمة واللوائح والتعاميم الداخلية في مساعد واحد للموظفين.', 'Regulations, bylaws and internal circulars in one assistant for staff.')),
    ],
    faqs: [
      {
        question: t('هل تخرج ملفاتنا خارج الشركة؟', 'Do our files leave the company?'),
        answer: t('لا يلزم ذلك. يمكن تشغيل المساعد كاملًا على خوادمك أو في سحابة داخل المملكة.', 'They do not have to. The assistant can run entirely on your servers or in a cloud region inside Saudi Arabia.'),
      },
      {
        question: t('هل يقرأ الملفات الممسوحة ضوئيًا؟', 'Can it read scanned files?'),
        answer: t('نعم، نستخرج النص العربي والإنجليزي من الملفات الممسوحة قبل إضافتها للمكتبة.', 'Yes. We extract the Arabic and English text from scanned files before adding them to the library.'),
      },
      {
        question: t('كيف نعرف أن الإجابة صحيحة؟', 'How do we know an answer is right?'),
        answer: t('كل إجابة معها اقتباس من الملف ورابط له، فيستطيع الموظف التحقق بنفسه.', 'Every answer comes with a quote and a link to the file, so staff can check it themselves.'),
      },
    ],
    ...slots(
      'S02',
      'knowledge library',
      art('رفوف من البطاقات الزجاجية يضيء منها مستند واحد', 'shelves of glass cards with one document lit up'),
      [art('خيوط ضوء تخرج من مستند نحو إجابة', 'threads of light running from a document to an answer'), t('كل إجابة مرتبطة بالملف الذي جاءت منه', 'Every answer linked to the file it came from')],
      [art('مجلدات متفرقة تتجمع في مكتبة واحدة', 'scattered folders gathering into one library'), t('مكتبة واحدة بدل عشرات المجلدات', 'One library instead of dozens of folders')],
    ),
  },
  {
    slug: 'document-automation',
    order: 3,
    icon: 'file-text',
    title: t('أتمتة المستندات والفواتير', 'Document and invoice automation'),
    summary: t(
      'نقرأ الفواتير والعقود والنماذج العربية والإنجليزية، حتى الممسوحة ضوئيًا، ونستخرج بياناتها إلى أنظمتك بدل الإدخال اليدوي.',
      'We read Arabic and English invoices, contracts and forms, even scanned ones, and send their data into your systems instead of typing it by hand.',
    ),
    outcome: t('إدخال يدوي أقل، وأخطاء أقل، ومعاملات تُنجز أسرع.', 'Less manual entry, fewer errors and paperwork done faster.'),
    headline: t('من كومة أوراق إلى [بيانات جاهزة]', 'From a pile of paper to [ready data]'),
    intro: t(
      'نبني مسارًا يستقبل المستندات من البريد أو الماسح أو البوابة، ويتعرف على نوعها، ويستخرج الحقول المهمة مثل الرقم الضريبي والمبلغ والتاريخ، ويتحقق منها، ثم يرسلها لنظامك المحاسبي أو نظام الموارد. وما يحتاج مراجعة يذهب لموظف مع تحديد موضع الشك.',
      'We build a flow that takes documents from email, a scanner or a portal, recognises their type, extracts the key fields such as VAT number, amount and date, checks them, then sends them to your accounting or ERP system. Anything that needs review goes to a person, with the doubtful field marked.',
    ),
    highlights: [t('عربي وإنجليزي', 'Arabic and English'), t('ملفات ممسوحة', 'Scanned files'), t('مراجعة بشرية', 'Human review'), t('ربط بأنظمة ERP', 'ERP integration')],
    deliverables: [
      item(t('قراءة المستندات العربية', 'Arabic document reading'), t('استخراج النص والجداول من الملفات الممسوحة والصور وملفات PDF.', 'Text and tables extracted from scans, photos and PDFs.')),
      item(t('استخراج الحقول والتحقق', 'Field extraction and checks'), t('الأرقام والتواريخ والأسماء، مع قواعد تحقق مثل مطابقة المبالغ وصيغة الرقم الضريبي.', 'Numbers, dates and names, with checks such as matching totals and the VAT number format.')),
      item(t('شاشة مراجعة', 'A review screen'), t('يراجع الموظف الحالات المشكوك فيها فقط، والباقي يمر تلقائيًا.', 'Staff review only the doubtful cases; the rest go through on their own.')),
      item(t('ربط بأنظمتك', 'Integration'), t('إرسال البيانات إلى النظام المحاسبي أو نظام الموارد أو جدول بيانات.', 'Data sent to your accounting system, ERP or a spreadsheet.')),
    ],
    steps: [
      item(t('نجمع عينات', 'Collect samples'), t('نأخذ عينات من مستنداتك الحقيقية بأنواعها المختلفة.', 'We take samples of your real documents, of every type.')),
      item(t('نحدد الحقول والقواعد', 'Define fields and rules'), t('ما الذي يُستخرج من كل نوع، وكيف نتحقق منه.', 'What to extract from each type, and how to check it.')),
      item(t('نشغّل بالتوازي', 'Run side by side'), t('يعمل النظام بجانب فريقك فترة، ونقارن النتائج قبل الاعتماد عليه.', 'The system works next to your team for a while, and we compare results before relying on it.')),
      item(t('نربط ونطلق', 'Connect and launch'), t('نربطه بأنظمتك ونتابع كم مستندًا يمر دون مراجعة.', 'We connect it to your systems and track how many documents go through without review.')),
    ],
    examples: [
      item(t('المالية والمحاسبة', 'Finance and accounting'), t('فواتير الموردين وأوامر الشراء ومطابقة كشوف الحساب.', 'Supplier invoices, purchase orders and statement matching.')),
      item(t('التأمين', 'Insurance'), t('نماذج المطالبات والتقارير الطبية المرفقة بها.', 'Claim forms and the medical reports attached to them.')),
      item(t('الموارد البشرية', 'Human resources'), t('السير الذاتية والشهادات ونماذج التوظيف.', 'CVs, certificates and hiring forms.')),
    ],
    faqs: [
      {
        question: t('هل يعمل مع الخط العربي المكتوب باليد؟', 'Does it work with handwritten Arabic?'),
        answer: t('يعمل جيدًا مع النص المطبوع، أما المكتوب باليد فيعتمد على وضوحه، لذلك نختبره على عيناتك قبل أي التزام.', 'It works well with printed text; handwriting depends on how clear it is, so we test on your samples before any commitment.'),
      },
      {
        question: t('ماذا لو أخطأ في قراءة رقم؟', 'What if it misreads a number?'),
        answer: t('قواعد التحقق تكشف التعارض في المبالغ والتواريخ، وما يشك فيه النظام يذهب لموظف قبل أن يدخل أي نظام.', 'Checks flag mismatched totals and dates, and anything the system is unsure of goes to a person before it enters any system.'),
      },
      {
        question: t('هل نحتاج تغيير نظامنا المحاسبي؟', 'Do we need to change our accounting system?'),
        answer: t('لا، نرسل البيانات للنظام الذي تستخدمه الآن.', 'No. We send the data to the system you use today.'),
      },
    ],
    ...slots(
      'S03',
      'document scan',
      art('أوراق زجاجية تتحول إلى صفوف من البيانات المضيئة', 'glass sheets of paper turning into glowing rows of data'),
      [art('مستند يمر عبر شعاع ضوء فيخرج بيانات منظمة', 'a document passing through a beam of light and coming out as structured data'), t('المستند يدخل كصورة ويخرج بيانات منظمة', 'A document goes in as an image and comes out as structured data')],
      [art('حقل واحد مضيء بين حقول هادئة', 'one highlighted field among calm ones'), t('الموظف يراجع ما يحتاج مراجعة فقط', 'Staff review only what needs reviewing')],
    ),
  },
  {
    slug: 'workflow-agents',
    order: 4,
    icon: 'workflow',
    title: t('وكلاء أتمتة العمليات', 'Workflow automation agents'),
    summary: t(
      'نربط أنظمتك ببعضها ونبني وكلاء ينفذون الخطوات المتكررة: يقرؤون الطلب، ويحدّثون الأنظمة، ويرسلون المتابعات، ويطلبون موافقتك عند الحاجة.',
      'We connect your systems and build agents that run the repetitive steps: they read the request, update the systems, send the follow-ups and ask for your approval when needed.',
    ),
    outcome: t('وقت فريقك يذهب للعمل المهم، لا للنسخ واللصق.', 'Your team’s time goes to the work that matters, not to copy and paste.'),
    proof: t('مبني على خبرة AI Support Brain', 'Built on our work on AI Support Brain'),
    headline: t('أعمال تتكرر كل يوم، [تتم وحدها]', 'Work you repeat every day, [done on its own]'),
    intro: t(
      'نرسم معك العملية كما هي اليوم، ونحدد الخطوات التي يمكن أن تتم وحدها، ثم نبني سير عمل يربط البريد وأنظمة المبيعات والمحاسبة والجداول. الوكيل يتعامل مع النص غير المنظم مثل الرسائل والطلبات، والقرارات المهمة تبقى بيد موظف.',
      'We map the process as it runs today, pick the steps that can run on their own, then build a workflow linking email, sales and accounting systems and spreadsheets. The agent handles unstructured text such as messages and requests, and important decisions stay with a person.',
    ),
    highlights: [t('بدون نسخ ولصق', 'No copy and paste'), t('موافقات واضحة', 'Clear approvals'), t('سجل لكل خطوة', 'A log of every step'), t('n8n وواجهات API', 'n8n and APIs')],
    deliverables: [
      item(t('خريطة العملية', 'A process map'), t('العملية الحالية والجديدة على صفحة واحدة، وأين يتدخل الإنسان.', 'The current and new process on one page, and where a person steps in.')),
      item(t('سير عمل يعمل وحده', 'A workflow that runs itself'), t('يربط أنظمتك ويمرر البيانات بينها دون إدخال يدوي.', 'It links your systems and passes data between them with no manual entry.')),
      item(t('وكيل للطلبات غير المنظمة', 'An agent for unstructured requests'), t('يقرأ الرسائل والطلبات ويصنفها ويستخرج ما يلزم منها.', 'It reads messages and requests, sorts them and pulls out what is needed.')),
      item(t('تنبيهات وسجل', 'Alerts and a log'), t('تعرف ما الذي تم ومتى، وتصلك رسالة إذا توقف شيء.', 'You know what ran and when, and get a message if something stops.')),
    ],
    steps: [
      item(t('نرسم العملية', 'Map the process'), t('نجلس مع من ينفذها يوميًا ونرصد كل خطوة.', 'We sit with the people who run it every day and note every step.')),
      item(t('نختار ما يُؤتمت', 'Choose what to automate'), t('نبدأ بالخطوات الأكثر تكرارًا والأقل مخاطرة.', 'We start with the steps that repeat most and carry the least risk.')),
      item(t('نبني ونختبر', 'Build and test'), t('على بيانات تجريبية أولًا، ثم على حالات حقيقية تحت المراقبة.', 'On sample data first, then on real cases under watch.')),
      item(t('نسلّم ونتابع', 'Hand over and follow up'), t('ندرّب فريقك، ونتابع الأخطاء ونحسّن السير.', 'We train your team, watch for errors and refine the flow.')),
    ],
    examples: [
      item(t('المبيعات', 'Sales'), t('تسجيل العملاء المحتملين من الموقع والإعلانات في نظام العملاء، وإرسال المتابعة.', 'Leads from your website and ads logged in your CRM, with follow-ups sent.')),
      item(t('المشتريات', 'Procurement'), t('طلب الشراء، ثم الموافقة، ثم إشعار المورد، دون رسائل متفرقة.', 'Purchase request, approval and supplier notice, without scattered emails.')),
      item(t('العمليات والشحن', 'Operations and shipping'), t('تحديثات حالة الشحنة للعملاء تلقائيًا من نظام النقل.', 'Shipment status updates sent to customers from the transport system.')),
    ],
    faqs: [
      {
        question: t('هل يتخذ الوكيل قرارات وحده؟', 'Does the agent make decisions on its own?'),
        answer: t('في الخطوات البسيطة نعم، أما القرارات المهمة مثل الدفع أو الرفض فتبقى بموافقة موظف.', 'For simple steps, yes. Important decisions such as payments or rejections stay with a person’s approval.'),
      },
      {
        question: t('ماذا لو تغيّر نظام من أنظمتنا؟', 'What if one of our systems changes?'),
        answer: t('نبني السير بأجزاء منفصلة، فنعدّل الجزء المتأثر فقط.', 'We build the flow in separate parts, so only the affected part changes.'),
      },
      {
        question: t('هل نحتاج برامج جديدة؟', 'Do we need new software?'),
        answer: t('غالبًا لا. نستخدم أنظمتك الحالية، ونضيف أداة أتمتة مثل n8n تعمل على خوادمك.', 'Usually not. We use your current systems and add an automation tool such as n8n that runs on your servers.'),
      },
    ],
    ...slots(
      'S04',
      'workflow agents',
      art('مكعبات زجاجية متصلة بمسارات ضوء نعناعية', 'glass blocks linked by mint light paths'),
      [art('مسار ضوئي يمر بين محطات زجاجية متتابعة', 'a light path passing through a row of glass stations'), t('كل خطوة متكررة تمر تلقائيًا بين أنظمتك', 'Every repeated step passes between your systems on its own')],
      [art('مفترق طرق ضوئي تقف عنده بوابة موافقة', 'a fork in a light path with an approval gate'), t('القرار المهم يبقى عند موظف', 'Important decisions stay with a person')],
    ),
  },
  {
    slug: 'data-analytics',
    order: 5,
    icon: 'chart',
    title: t('تحليلات وتقارير تسألها بالعربية', 'Analytics you can ask in Arabic'),
    summary: t(
      'نجمع بياناتك المتفرقة في لوحات واضحة تتحدّث تلقائيًا، ونضيف مساعدًا تسأله بالعربية عن أرقامك فيجيب بالرقم والرسم.',
      'We bring your scattered data into clear dashboards that update themselves, and add an assistant you can ask about your numbers in Arabic; it answers with the figure and a chart.',
    ),
    outcome: t('قرارات مبنية على أرقام محدّثة، دون انتظار التقرير الأسبوعي.', 'Decisions based on up-to-date numbers, without waiting for the weekly report.'),
    proof: t('مبني على خبرتنا في لوحات البيانات والتقارير', 'Built on our work on dashboards and reporting'),
    headline: t('اسأل بياناتك، [واحصل على الرقم]', 'Ask your data, [get the number]'),
    intro: t(
      'نوحّد البيانات من الأنظمة وملفات Excel في قاعدة واحدة، ونبني لوحات Power BI أو لوحات خاصة بك، ثم نضيف مساعدًا يفهم أسئلة مثل: كيف كانت مبيعات فرع جدة الشهر الماضي مقارنة بالرياض؟ ويجيب من بياناتك فقط.',
      'We merge data from your systems and Excel files into one place, build Power BI or custom dashboards, then add an assistant that understands questions like “How did Jeddah branch sales last month compare with Riyadh?” and answers from your data only.',
    ),
    highlights: [t('لوحات تتحدّث وحدها', 'Self-updating dashboards'), t('أسئلة بالعربية', 'Questions in Arabic'), t('Power BI', 'Power BI'), t('مصدر واحد للأرقام', 'One source of truth')],
    deliverables: [
      item(t('قاعدة بيانات موحدة', 'One unified dataset'), t('البيانات من كل المصادر في مكان واحد، بتعريفات متفق عليها.', 'Data from every source in one place, with agreed definitions.')),
      item(t('لوحات تشغيلية وإدارية', 'Operational and executive dashboards'), t('مؤشرات واضحة لكل مستوى، من المشرف إلى الإدارة العليا.', 'Clear indicators for every level, from supervisors to top management.')),
      item(t('مساعد أسئلة البيانات', 'A data question assistant'), t('يسأل المدير بالعربية فيحصل على الرقم والرسم والمصدر.', 'Managers ask in Arabic and get the figure, a chart and its source.')),
      item(t('تنبيهات ذكية', 'Smart alerts'), t('رسالة عندما يتجاوز مؤشر حدًا تحدده.', 'A message when an indicator crosses a limit you set.')),
    ],
    steps: [
      item(t('نحدد الأسئلة المهمة', 'Agree the key questions'), t('ما الذي تحتاج الإدارة معرفته كل يوم وكل شهر؟', 'What does management need to know every day and every month?')),
      item(t('نوحّد البيانات', 'Unify the data'), t('نربط المصادر وننظف البيانات ونوحد التعريفات.', 'We connect the sources, clean the data and align definitions.')),
      item(t('نبني اللوحات', 'Build the dashboards'), t('نسخة أولى تراجعها معنا، ثم نحسّنها.', 'A first version you review with us, then we refine it.')),
      item(t('نضيف المساعد', 'Add the assistant'), t('بعد أن تثبت البيانات، نضيف إمكانية السؤال بالعربية.', 'Once the data is solid, we add questions in Arabic.')),
    ],
    examples: [
      item(t('التجزئة', 'Retail'), t('مبيعات الفروع والمخزون والهوامش في لوحة يومية واحدة.', 'Branch sales, stock and margins in one daily dashboard.')),
      item(t('المرافق والمياه', 'Utilities and water'), t('تقارير تشغيلية موحدة من محطات ومصادر متعددة.', 'Unified operations reports from many sites and sources.')),
      item(t('الإدارة التنفيذية', 'Executive management'), t('مؤشرات الأداء الاستراتيجية ومتابعة المستهدفات.', 'Strategic KPIs and progress against targets.')),
    ],
    faqs: [
      {
        question: t('بياناتنا في ملفات Excel كثيرة، هل هذا مناسب؟', 'Our data is in lots of Excel files. Is that a problem?'),
        answer: t('لا، وهذه حالة شائعة. نبدأ بتوحيد الملفات، ثم ننقلها تدريجيًا لقاعدة بيانات.', 'No, that is common. We start by merging the files, then move them step by step into a database.'),
      },
      {
        question: t('هل يخترع المساعد أرقامًا؟', 'Can the assistant make up numbers?'),
        answer: t('لا. يكتب المساعد استعلامًا على بياناتك ويعرض الرقم الناتج ومصدره، ولا يجيب من خارجها.', 'No. It writes a query on your data and shows the result and its source; it does not answer from anywhere else.'),
      },
      {
        question: t('هل يجب أن نستخدم Power BI؟', 'Do we have to use Power BI?'),
        answer: t('لا، نعمل مع Power BI أو نبني لوحات خاصة على موقعك، حسب ما يناسبك.', 'No. We work with Power BI or build custom dashboards on your own site, whichever suits you.'),
      },
    ],
    ...slots(
      'S05',
      'analytics dashboard',
      art('تضاريس زجاجية من الأعمدة البيانية يعلوها خط نعناعي', 'a glass landscape of bar charts with a mint line above it'),
      [art('بطاقات بيانات متفرقة تندمج في لوحة واحدة', 'scattered data cards merging into one dashboard'), t('لوحة واحدة تجمع ما كان في عشرات الملفات', 'One dashboard for what used to be dozens of files')],
      [art('سؤال ضوئي يتحول إلى رسم بياني', 'a question of light turning into a chart'), t('سؤال بالعربية، وإجابة بالرقم ومصدره', 'A question in Arabic, an answer with the figure and its source')],
    ),
  },
  {
    slug: 'voice-of-customer',
    order: 6,
    icon: 'audio',
    size: 'wide',
    title: t('تحليل المكالمات وآراء العملاء', 'Call and customer feedback analytics'),
    summary: t(
      'نحوّل مكالمات مركز الاتصال والتقييمات والتعليقات إلى نص، ونستخرج منها أسباب الشكاوى ومستوى رضا العملاء والتزام الموظفين بخطوات الخدمة.',
      'We turn contact-centre calls, reviews and comments into text, and pull out the reasons for complaints, how satisfied customers are and whether agents follow the service steps.',
    ),
    outcome: t('تعرف لماذا يتصل عملاؤك، من كل المكالمات لا من عينة صغيرة.', 'Know why your customers call, from every call, not a small sample.'),
    proof: t('مبني على خبرة Arabic Audio Intelligence', 'Built on our work on Arabic Audio Intelligence'),
    headline: t('اسمع [كل مكالمة]، لا عينة منها', 'Hear [every call], not a sample'),
    intro: t(
      'نبني نظامًا يفرّغ المكالمات العربية بلهجاتها، ويلخصها، ويصنف سببها، ويقيس مشاعر العميل، ويتحقق من خطوات الخدمة. وتجمع اللوحة كل ذلك مع تقييمات المتاجر ووسائل التواصل، مع الدليل من المكالمة نفسها لكل نتيجة.',
      'We build a system that transcribes Arabic calls in their dialects, summarises them, tags the reason, measures customer sentiment and checks service steps. A dashboard brings it together with store reviews and social comments, with evidence from the call itself for every finding.',
    ),
    highlights: [t('تفريغ عربي', 'Arabic transcription'), t('أسباب الشكاوى', 'Complaint reasons'), t('جودة الخدمة', 'Service quality'), t('دليل من المكالمة', 'Evidence from the call')],
    deliverables: [
      item(t('تفريغ المكالمات العربية', 'Arabic call transcription'), t('تحويل المكالمات إلى نص مع تمييز المتحدث، بلهجات الخليج ومصر.', 'Calls turned into text with each speaker marked, in Gulf and Egyptian dialects.')),
      item(t('تصنيف وتلخيص', 'Tagging and summaries'), t('سبب المكالمة ونتيجتها ومشاعر العميل، في سطرين لكل مكالمة.', 'The reason, the outcome and the customer’s sentiment, in two lines per call.')),
      item(t('مراجعة جودة آلية', 'Automatic quality review'), t('هل رحّب الموظف؟ هل تحقق من الهوية؟ هل عرض الحل؟ مع الدليل.', 'Did the agent greet, verify identity, offer a solution? With the evidence.')),
      item(t('لوحة صوت العميل', 'A voice-of-customer dashboard'), t('الاتجاهات الأسبوعية وأكثر الأسباب تكرارًا عبر المكالمات والتقييمات.', 'Weekly trends and the most common reasons across calls and reviews.')),
    ],
    steps: [
      item(t('نحدد ما يهمك', 'Agree what matters'), t('أسباب الاتصال ومعايير الجودة والمؤشرات التي تتابعها.', 'Call reasons, quality criteria and the indicators you track.')),
      item(t('نجرّب على عينة', 'Try it on a sample'), t('نشغّل النظام على مجموعة من مكالماتك ونراجع النتائج معك.', 'We run the system on a set of your calls and review the results with you.')),
      item(t('نربط مصادر الصوت', 'Connect the audio'), t('نظام الاتصال أو التسجيلات المحفوظة، تلقائيًا كل يوم.', 'Your call system or stored recordings, automatically every day.')),
      item(t('نسلّم اللوحة', 'Deliver the dashboard'), t('ونتابع معك دقة التصنيف ونحسّنها.', 'And we keep checking and improving the tagging with you.')),
    ],
    examples: [
      item(t('البنوك والتمويل', 'Banking and finance'), t('مراجعة الالتزام بخطوات التحقق والإفصاح في مكالمات العملاء.', 'Checking verification and disclosure steps in customer calls.')),
      item(t('الاتصالات', 'Telecoms'), t('أسباب الشكاوى المتكررة وأثر التغييرات على رضا العملاء.', 'Reasons behind repeated complaints and how changes affect satisfaction.')),
      item(t('المتاجر والتطبيقات', 'Shops and apps'), t('تحليل تقييمات المتجر وتعليقات العملاء بالعربية.', 'Analysing app store reviews and customer comments in Arabic.')),
    ],
    faqs: [
      {
        question: t('هل يفهم اللهجات المختلفة؟', 'Does it understand different dialects?'),
        answer: t('نعم، ونختبره على مكالماتك الحقيقية قبل الاعتماد عليه، ونضبطه على اللهجات الأكثر شيوعًا عندك.', 'Yes. We test it on your real calls before you rely on it, and tune it to the dialects most common for you.'),
      },
      {
        question: t('أين تُحفظ التسجيلات؟', 'Where are the recordings kept?'),
        answer: t('تبقى عندك. يمكن تشغيل النظام كاملًا على خوادمك.', 'With you. The whole system can run on your own servers.'),
      },
      {
        question: t('هل يحل محل فريق الجودة؟', 'Does it replace the quality team?'),
        answer: t('لا، يجعله يراجع كل المكالمات بدل عينة صغيرة، ويركز على ما يحتاج تدخلًا.', 'No. It lets them cover every call instead of a small sample, and focus on what needs action.'),
      },
    ],
    ...slots(
      'S06',
      'call audio',
      art('موجة صوتية من الزجاج تتحول في وسطها إلى نص مضيء', 'a glass sound wave that turns into glowing text lines in the middle'),
      [art('موجات صوت كثيرة تتجمع في مسار واحد مرتب', 'many sound waves gathering into one ordered stream'), t('كل مكالمة تتحول إلى نص وسبب ونتيجة', 'Every call becomes text, a reason and an outcome')],
      [art('خط اتجاه نعناعي يصعد فوق موجات هادئة', 'a mint trend line rising above calm waves'), t('الاتجاهات تظهر قبل أن تكبر المشكلة', 'Trends show up before a problem grows')],
    ),
  },
  {
    slug: 'forecasting',
    order: 7,
    icon: 'trending',
    title: t('التنبؤ بالطلب ودعم القرار', 'Demand forecasting and decision support'),
    summary: t(
      'نماذج تتوقع الطلب والمبيعات واحتياج المخزون والموظفين من بياناتك السابقة، مع أثر المواسم مثل رمضان والأعياد والعودة للمدارس.',
      'Models that forecast demand, sales, stock and staffing needs from your history, including seasons such as Ramadan, Eid and back to school.',
    ),
    outcome: t('هدر أقل في المخزون، ونقص أقل في الأوقات المهمة.', 'Less wasted stock, and fewer shortages when it matters.'),
    headline: t('اعرف ما سيحدث [قبل أن يحدث]', 'Know what is coming [before it comes]'),
    intro: t(
      'نبني نموذج توقع على بيانات مبيعاتك وعملياتك، ونضيف إليه العوامل التي تؤثر فعلًا في سوقك: المواسم والعروض والرواتب والمناسبات. وتظهر النتائج في لوحة بسيطة تقترح الكميات وتوضح سبب كل توقع، والقرار النهائي لك.',
      'We build a forecasting model on your sales and operations data, and add the factors that really move your market: seasons, promotions, paydays and events. Results appear in a simple dashboard that suggests quantities and explains each forecast; the final decision is yours.',
    ),
    highlights: [t('مواسم رمضان والأعياد', 'Ramadan and Eid seasons'), t('لكل فرع ومنتج', 'Per branch and product'), t('سبب كل توقع', 'The reason behind each forecast')],
    deliverables: [
      item(t('نموذج توقع مخصص', 'A custom forecasting model'), t('مدرّب على بياناتك، لكل منتج أو فرع أو منطقة.', 'Trained on your data, per product, branch or region.')),
      item(t('عوامل السوق المحلي', 'Local market factors'), t('المواسم والعطل والعروض وأيام الرواتب ضمن النموذج.', 'Seasons, holidays, promotions and paydays built into the model.')),
      item(t('لوحة اقتراحات', 'A suggestions dashboard'), t('كميات مقترحة للطلب أو للتوظيف، مع هامش واضح لعدم اليقين.', 'Suggested order or staffing levels, with a clear range of uncertainty.')),
      item(t('مراجعة الدقة', 'Accuracy reviews'), t('نقارن التوقعات بالواقع كل فترة، ونعيد التدريب عند الحاجة.', 'We compare forecasts with reality regularly and retrain when needed.')),
    ],
    steps: [
      item(t('نراجع البيانات السابقة', 'Review the history'), t('ما المتوفر، وما جودته، وما الذي ينقص.', 'What data exists, how good it is and what is missing.')),
      item(t('نبني نموذجًا أوليًا', 'Build a first model'), t('ونختبره على فترة سابقة لنرى كم كان سيقترب من الواقع.', 'And test it on a past period to see how close it would have been.')),
      item(t('نعرض النتائج', 'Show the results'), t('في لوحة يفهمها فريق التخطيط والمشتريات.', 'In a dashboard your planning and purchasing teams understand.')),
      item(t('نشغّل ونراقب', 'Run and monitor'), t('تحديث دوري تلقائي ومراجعة للدقة.', 'Automatic regular updates and accuracy reviews.')),
    ],
    examples: [
      item(t('التجزئة والمطاعم', 'Retail and restaurants'), t('كميات الطلب لكل فرع قبل المواسم والعروض.', 'Order quantities per branch ahead of seasons and promotions.')),
      item(t('سلاسل الإمداد', 'Supply chains'), t('توقع احتياج المستودعات والنقل.', 'Forecasting warehouse and transport needs.')),
      item(t('مراكز الخدمة', 'Service centres'), t('عدد الموظفين المطلوب في كل وردية حسب الضغط المتوقع.', 'Staff needed for each shift based on expected demand.')),
    ],
    faqs: [
      {
        question: t('كم من البيانات السابقة نحتاج؟', 'How much history do we need?'),
        answer: t('كلما زادت كان أفضل، ويفضّل ما يغطي كل موسم أكثر من مرة. نراجع ما لديك ونخبرك بصراحة إن كان كافيًا.', 'The more the better, ideally covering each season more than once. We review what you have and tell you honestly if it is enough.'),
      },
      {
        question: t('هل يمكن الوثوق بالتوقع؟', 'Can we trust the forecast?'),
        answer: t('كل توقع معه هامش، ونقيس الدقة باستمرار، فتعرف متى تعتمد عليه ومتى تراجعه.', 'Every forecast comes with a range, and we keep measuring accuracy, so you know when to rely on it and when to check.'),
      },
      {
        question: t('هل يحل محل فريق التخطيط؟', 'Does it replace the planning team?'),
        answer: t('لا، يعطيه نقطة بداية أفضل، والقرار يبقى له.', 'No. It gives them a better starting point, and the decision stays theirs.'),
      },
    ],
    ...slots(
      'S07',
      'demand forecast',
      art('خط زمني زجاجي يمتد إلى الأمام ويتسع نحو المستقبل', 'a glass timeline reaching forward and widening into the future'),
      [art('أعمدة موسمية تعلو وتنخفض مثل هلال يتكرر', 'seasonal columns rising and falling like a recurring crescent'), t('التوقع يأخذ في حسابه مواسم سوقك', 'The forecast accounts for your market’s seasons')],
      [art('رقم مضيء تحيط به العوامل التي صنعته', 'a glowing figure surrounded by the factors that made it'), t('كل رقم مقترح معه سببه', 'Every suggested number comes with its reason')],
    ),
  },
  {
    slug: 'risk-compliance',
    order: 8,
    icon: 'shield',
    title: t('كشف الاحتيال والمخاطر والامتثال', 'Fraud, risk and compliance'),
    summary: t(
      'نماذج تراقب المعاملات والمطالبات والعقود، وتنبّه للأنماط غير الطبيعية والبنود الخطرة، مع شرح واضح لسبب كل تنبيه.',
      'Models that watch transactions, claims and contracts, and flag unusual patterns and risky clauses, with a clear reason for every alert.',
    ),
    outcome: t('تكتشف المخاطر مبكرًا، ويركز فريقك على الحالات التي تستحق.', 'Spot risks early, and let your team focus on the cases that deserve it.'),
    headline: t('المخاطر تظهر [مبكرًا]، ومعها سببها', 'Risks show up [early], with the reason'),
    intro: t(
      'نبني طبقة مراقبة تفحص المعاملات أو المطالبات فور حدوثها، وتعطي كل حالة درجة مخاطرة مع الأسباب. وفي الامتثال، نقارن العقود والسياسات بالمتطلبات التنظيمية ونحدد البنود الناقصة أو المتعارضة لمراجعتها، ويبقى القرار للمختص.',
      'We build a monitoring layer that checks transactions or claims as they happen and gives each case a risk score with its reasons. For compliance, we compare contracts and policies with regulatory requirements and mark missing or conflicting clauses for review; the decision stays with your specialists.',
    ),
    highlights: [t('تنبيهات مفسّرة', 'Explained alerts'), t('مراقبة لحظية', 'Real-time monitoring'), t('مراجعة العقود', 'Contract review')],
    deliverables: [
      item(t('نموذج كشف الأنماط', 'A pattern detection model'), t('يتعلم السلوك الطبيعي ويلاحظ ما يخرج عنه.', 'It learns normal behaviour and notices what falls outside it.')),
      item(t('درجة مخاطرة مع السبب', 'A risk score with a reason'), t('كل تنبيه يشرح لماذا، ليقرر المحقق بسرعة.', 'Every alert explains why, so investigators can decide quickly.')),
      item(t('مراجعة امتثال المستندات', 'Document compliance review'), t('مقارنة العقود والسياسات بقائمة المتطلبات، وتحديد الفجوات.', 'Contracts and policies compared with a list of requirements, gaps marked.')),
      item(t('لوحة الحالات', 'A case dashboard'), t('متابعة التنبيهات وحالتها ونتيجتها، مع سجل كامل للمراجعة.', 'Track alerts, their status and outcome, with a full audit trail.')),
    ],
    steps: [
      item(t('نفهم المخاطر', 'Understand the risks'), t('أنواع الاحتيال أو المخالفات التي تهمك، والحالات السابقة.', 'The kinds of fraud or breaches that matter to you, and past cases.')),
      item(t('نبني ونختبر', 'Build and test'), t('على بيانات سابقة معروفة النتيجة.', 'On historical data where the outcome is known.')),
      item(t('نشغّل بجانب فريقك', 'Run beside your team'), t('التنبيهات تذهب للمحققين، ونقيس جودتها معهم.', 'Alerts go to investigators, and we measure their quality together.')),
      item(t('نحسّن باستمرار', 'Keep improving'), t('الأنماط تتغير، فنحدّث النموذج بانتظام.', 'Patterns change, so we update the model regularly.')),
    ],
    examples: [
      item(t('البنوك والمدفوعات', 'Banks and payments'), t('معاملات غير معتادة ونشاط حسابات مشبوه.', 'Unusual transactions and suspicious account activity.')),
      item(t('التأمين', 'Insurance'), t('مطالبات متكررة أو مبالغ غير منطقية أو مستندات متشابهة.', 'Repeated claims, odd amounts or look-alike documents.')),
      item(t('المشتريات', 'Procurement'), t('فواتير مكررة وموردون بأنماط تسعير غريبة.', 'Duplicate invoices and suppliers with strange pricing patterns.')),
    ],
    faqs: [
      {
        question: t('هل يرفض النظام المعاملات وحده؟', 'Does the system block transactions on its own?'),
        answer: t('نصممه ليرفع التنبيه والقرار للمختص، إلا إذا قررتم غير ذلك في حالات واضحة.', 'We design it to raise the alert and leave the decision to your specialist, unless you decide otherwise for clear-cut cases.'),
      },
      {
        question: t('ماذا عن نظام حماية البيانات الشخصية؟', 'What about the Personal Data Protection Law?'),
        answer: t('نصمم كل حل ليراعي نظام حماية البيانات الشخصية في المملكة، مثل تقليل البيانات وحفظها داخل المملكة، ونعمل مع فريق الامتثال لديك.', 'We design each solution with Saudi Arabia’s Personal Data Protection Law in mind, such as keeping data to a minimum and inside the Kingdom, and work with your compliance team.'),
      },
      {
        question: t('كيف نتجنب كثرة التنبيهات الخاطئة؟', 'How do we avoid too many false alerts?'),
        answer: t('نضبط الحدود مع فريقك، ونتابع كم تنبيهًا كان مفيدًا، ونحسّن ذلك مع الوقت.', 'We set thresholds with your team, track how many alerts were useful and improve that over time.'),
      },
    ],
    ...slots(
      'S08',
      'risk shield',
      art('درع زجاجي من خلايا سداسية تضيء إحداها بالنعناعي', 'a glass shield of hexagon cells with one lit in mint'),
      [art('شبكة من النقاط تخرج منها نقطة واحدة عن النمط', 'a grid of dots with one point breaking the pattern'), t('كل تنبيه معه سببه، ليقرر المختص بسرعة', 'Every alert comes with its reason, so specialists decide fast')],
      [art('صفحة عقد زجاجية يضيء فيها سطر ناقص', 'a glass contract page with a missing line lit up'), t('البنود الناقصة في العقود تظهر قبل التوقيع', 'Missing contract clauses show up before signing')],
    ),
  },
  {
    slug: 'computer-vision',
    order: 9,
    icon: 'scan-eye',
    title: t('الرؤية الحاسوبية', 'Computer vision'),
    summary: t(
      'نماذج تفهم الصور والفيديو: تعدّ وتفحص وتراقب السلامة وتقرأ العدادات واللوحات، من كاميراتك الحالية.',
      'Models that understand images and video: counting, inspecting, watching safety and reading meters and plates, from the cameras you already have.',
    ),
    outcome: t('عين لا تتعب، تنبهك لما يحتاج تدخلًا.', 'Eyes that never tire, alerting you to what needs action.'),
    headline: t('كاميراتك [ترى وتفهم]', 'Your cameras [see and understand]'),
    intro: t(
      'نبني نماذج رؤية حاسوبية لمشكلة محددة عندك: فحص جودة المنتجات على خط الإنتاج، أو عدّ الزوار والمخزون، أو التأكد من معدات السلامة في المواقع، أو قراءة العدادات واللوحات. وتعمل على أجهزة في موقعك أو على خوادمك دون إرسال الفيديو للخارج.',
      'We build computer vision models for a specific problem: checking product quality on the line, counting visitors and stock, making sure safety gear is worn on site, or reading meters and plates. They run on devices at your site or on your servers, without sending video outside.',
    ),
    highlights: [t('من كاميراتك الحالية', 'From your existing cameras'), t('يعمل في الموقع', 'Runs on site'), t('تنبيهات فورية', 'Instant alerts')],
    deliverables: [
      item(t('نموذج رؤية مخصص', 'A custom vision model'), t('مدرّب على صور من بيئتك الحقيقية.', 'Trained on images from your real environment.')),
      item(t('تشغيل في الموقع', 'On-site processing'), t('على أجهزة قرب الكاميرات أو على خوادمك.', 'On devices near the cameras or on your servers.')),
      item(t('تنبيهات ولوحة', 'Alerts and a dashboard'), t('تنبيه فوري عند الحالة المطلوبة، ولوحة بالأعداد والاتجاهات.', 'An instant alert when the event happens, and a dashboard of counts and trends.')),
      item(t('خصوصية مدمجة', 'Privacy built in'), t('إخفاء الوجوه وحفظ ما يلزم فقط، حسب سياستك.', 'Faces blurred and only what is needed kept, according to your policy.')),
    ],
    steps: [
      item(t('نحدد الحالة', 'Define the case'), t('ما الذي يجب أن يراه النظام، وما الذي يحدث عندما يراه.', 'What the system must see, and what happens when it does.')),
      item(t('نجمع الصور ونوسمها', 'Collect and label images'), t('من كاميراتك، في ظروف الإضاءة والزوايا الحقيقية.', 'From your cameras, in real lighting and angles.')),
      item(t('نجرّب في موقع واحد', 'Pilot at one site'), t('ونقيس النتائج قبل التوسع.', 'And measure results before scaling.')),
      item(t('نوسّع ونراقب', 'Scale and monitor'), t('إلى مواقع أخرى، مع متابعة الأداء.', 'To other sites, with ongoing performance checks.')),
    ],
    examples: [
      item(t('المصانع', 'Factories'), t('كشف عيوب المنتجات والتغليف على خط الإنتاج.', 'Spotting product and packaging defects on the line.')),
      item(t('المواقع الإنشائية والصناعية', 'Construction and industrial sites'), t('التأكد من ارتداء الخوذ والسترات، ومنع دخول المناطق الخطرة.', 'Checking helmets and vests are worn, and keeping people out of danger zones.')),
      item(t('التجزئة والمستودعات', 'Retail and warehouses'), t('عدّ الزوار، ومراقبة الرفوف الفارغة، وجرد المخزون.', 'Counting visitors, spotting empty shelves and checking stock.')),
    ],
    faqs: [
      {
        question: t('هل نحتاج كاميرات جديدة؟', 'Do we need new cameras?'),
        answer: t('غالبًا لا. نبدأ بكاميراتك الحالية، ونقترح تعديلًا فقط إن كانت الزاوية أو الدقة لا تكفي.', 'Usually not. We start with your existing cameras and suggest changes only if the angle or resolution is not enough.'),
      },
      {
        question: t('ماذا عن خصوصية الأشخاص في الفيديو؟', 'What about the privacy of people on camera?'),
        answer: t('نصمم النظام ليحفظ النتائج لا الفيديو كلما أمكن، ونخفي الوجوه عند الحاجة، حسب سياستك والأنظمة المعمول بها.', 'We design the system to keep results rather than video wherever possible, and blur faces when needed, in line with your policy and the applicable regulations.'),
      },
      {
        question: t('هل يعمل دون إنترنت؟', 'Does it work offline?'),
        answer: t('نعم، يمكن تشغيله بالكامل على أجهزة داخل الموقع.', 'Yes. It can run entirely on devices at your site.'),
      },
    ],
    ...slots(
      'S09',
      'vision lens',
      art('عدسة زجاجية كبيرة يمر فيها شبكة مسح ضوئية', 'a large glass lens with a light scanning grid passing through it'),
      [art('مربعات تحديد ضوئية تحيط بأشكال هندسية على خط إنتاج', 'light bounding boxes around geometric shapes on a production line'), t('النموذج يرى ما تراه الكاميرا ويفهمه', 'The model sees what the camera sees, and understands it')],
      [art('جهاز صغير مضيء بجانب كاميرا، والبيانات تبقى داخل دائرة', 'a small glowing device next to a camera, with the data kept inside a circle'), t('يعمل في موقعك دون إرسال الفيديو للخارج', 'It runs on site, without sending video out')],
    ),
  },
  {
    slug: 'private-ai',
    order: 10,
    icon: 'server',
    title: t('ذكاء اصطناعي خاص على خوادمك', 'Private AI on your servers'),
    summary: t(
      'نشغّل نماذج لغوية مفتوحة المصدر ونماذج مخصصة على خوادمك أو في سحابة داخل المملكة، ونكيّفها على بياناتك ولغتك، فتبقى بياناتك عندك.',
      'We run open-source language models and custom models on your servers or in a cloud region inside Saudi Arabia, adapted to your data and language, so your data stays with you.',
    ),
    outcome: t('قدرات الذكاء الاصطناعي الحديثة، دون أن تخرج بياناتك من يدك.', 'Modern AI capabilities, without your data leaving your hands.'),
    proof: t('مبني على خبرة InterviewIQ وArabic Audio Intelligence', 'Built on our work on InterviewIQ and Arabic Audio Intelligence'),
    headline: t('ذكاء اصطناعي [ملكك]، وبياناتك عندك', 'AI that is [yours], with your data at home'),
    intro: t(
      'للجهات التي لا تستطيع إرسال بياناتها لخدمات خارجية: نختار النموذج المناسب من النماذج المفتوحة مثل LLaMA وQwen والنماذج العربية، ونشغّله على بنيتك، ونكيّفه على مصطلحاتك وبياناتك، ونبني حوله الحماية والصلاحيات والمراقبة.',
      'For organisations that cannot send data to outside services: we pick the right open model, such as LLaMA, Qwen or Arabic models, run it on your infrastructure, adapt it to your terms and data, and build security, access control and monitoring around it.',
    ),
    highlights: [t('داخل المملكة', 'Inside the Kingdom'), t('نماذج مفتوحة', 'Open models'), t('مكيّف على بياناتك', 'Tuned on your data'), t('صلاحيات ومراقبة', 'Access and monitoring')],
    deliverables: [
      item(t('اختيار النموذج وتقييمه', 'Model selection and evaluation'), t('نقارن النماذج على مهامك الحقيقية بالعربية قبل الاختيار.', 'We compare models on your real tasks in Arabic before choosing.')),
      item(t('تشغيل على بنيتك', 'Deployment on your infrastructure'), t('على خوادمك أو في سحابة داخل المملكة، مع خطة للأجهزة المطلوبة.', 'On your servers or a cloud inside Saudi Arabia, with a plan for the hardware needed.')),
      item(t('تكييف على بياناتك', 'Adaptation to your data'), t('تدريب إضافي أو ربط بمكتبة معرفتك، حسب الحاجة.', 'Extra training or a link to your knowledge library, as needed.')),
      item(t('حماية وحوكمة', 'Security and governance'), t('صلاحيات وتسجيل للاستخدام وضوابط لما يمكن أن يجيب عنه النموذج.', 'Access rights, usage logs and limits on what the model may answer.')),
    ],
    steps: [
      item(t('نفهم المتطلبات', 'Understand the requirements'), t('حساسية البيانات، والمهام، والأنظمة التي يجب الالتزام بها.', 'How sensitive the data is, the tasks, and the rules you must follow.')),
      item(t('نقيّم النماذج', 'Evaluate models'), t('اختبارات على أمثلة من عملك لاختيار الأنسب.', 'Tests on examples from your work to pick the best fit.')),
      item(t('نشغّل ونكيّف', 'Deploy and adapt'), t('نجهز البنية ونشغل النموذج ونكيّفه على بياناتك.', 'We set up the infrastructure, run the model and adapt it to your data.')),
      item(t('نسلّم ونراقب', 'Hand over and monitor'), t('مع لوحة لمراقبة الأداء والاستخدام، ودعم مستمر.', 'With a dashboard for performance and usage, and ongoing support.')),
    ],
    examples: [
      item(t('الجهات الحكومية', 'Government bodies'), t('مساعدات داخلية تعمل على بيانات لا يجوز أن تخرج من الجهة.', 'Internal assistants working on data that must not leave the organisation.')),
      item(t('البنوك والتأمين', 'Banks and insurers'), t('تحليل المستندات والمحادثات الحساسة داخل البيئة المصرفية نفسها.', 'Analysing sensitive documents and conversations inside the bank’s own environment.')),
      item(t('الصحة', 'Healthcare'), t('تلخيص الملفات والملاحظات الطبية دون إرسالها لأي خدمة خارجية.', 'Summarising medical files and notes without sending them to any outside service.')),
    ],
    faqs: [
      {
        question: t('هل النماذج المفتوحة جيدة بالعربية؟', 'Are open models good at Arabic?'),
        answer: t('تحسنت كثيرًا، لكنها تختلف من مهمة لأخرى، لذلك نختبرها على أمثلتك قبل أي قرار.', 'They have improved a lot, but it varies by task, so we test them on your examples before any decision.'),
      },
      {
        question: t('ما الأجهزة المطلوبة؟', 'What hardware is needed?'),
        answer: t('يعتمد على حجم النموذج وعدد المستخدمين، ونقدم لك خيارات واضحة قبل الشراء.', 'It depends on the model size and the number of users; we give you clear options before you buy.'),
      },
      {
        question: t('هل يمكن البدء في السحابة ثم الانتقال لخوادمنا؟', 'Can we start in the cloud and move to our servers later?'),
        answer: t('نعم، نصمم الحل ليعمل في الحالتين.', 'Yes. We design the solution to work either way.'),
      },
    ],
    ...slots(
      'S10',
      'private server',
      art('خزانة خوادم زجاجية بقلب نعناعي مضيء داخل دائرة مغلقة', 'a glass server cabinet with a glowing mint core inside a closed ring'),
      [art('دائرة حماية ضوئية تحيط بنموذج وبياناته', 'a ring of light around a model and its data'), t('النموذج يعمل داخل بنيتك، وبياناتك لا تغادرها', 'The model runs inside your infrastructure, and your data never leaves it')],
      [art('مفاتيح وأقفال زجاجية على مسارات البيانات', 'glass keys and locks on data paths'), t('صلاحيات وسجل لكل استخدام', 'Access rights and a log for every use')],
    ),
  },
]

/** A service as the dashboard stores it, with its temporary pictures made by `image`. */
export const serviceData = async (s: ServiceSeed, image: (spec: ImageSlot) => Promise<number>) => {
  const { image: main, gallery, highlights, ...rest } = s
  const mainId = await image(main)
  const rows = []
  for (const g of gallery) rows.push({ image: await image(g), caption: g.caption })
  return { ...rest, highlights: highlights.map((text) => ({ text })), image: mainId, gallery: rows }
}

/**
 * The four services seeded before service pages existed, and the new service each one becomes.
 * Their texts are replaced only where they are still exactly as seeded.
 */
export const oldServices: {
  slug: string
  title: Bi
  summary: Bi
  outcome: Bi
  icon: string
  order: number
  size?: 'wide'
  /** The label its temporary picture was drawn from, and that picture's alt text. */
  imageLabel: string
  imageAlt: Bi
}[] = [
  {
    slug: 'customer-service-agents',
    icon: 'bot',
    order: 1,
    size: 'wide',
    imageLabel: 'AI assistant screenshot',
    imageAlt: t('لقطة شاشة لمساعد ذكي يجيب من ملفات الشركة', 'Screenshot of an AI assistant answering from company files'),
    title: t('مساعدات ذكية من ملفات شركتك', 'AI assistants that answer from your files'),
    summary: t(
      'مساعد يجيب عملاءك وموظفيك بالعربية والإنجليزية من سياساتك وأدلتك وملفاتك، ويذكر مصدر كل إجابة.',
      'An assistant that answers customers and staff in Arabic and English from your policies, manuals and files, and cites the source of every answer.',
    ),
    outcome: t('ردود أسرع وأدق، وضغط أقل على فريق الدعم.', 'Faster, more accurate answers and less load on your support team.'),
  },
  {
    slug: 'workflow-agents',
    icon: 'workflow',
    order: 2,
    imageLabel: 'Automation workflow',
    imageAlt: t('مخطط سير عمل آلي', 'Automated workflow diagram'),
    title: t('أتمتة العمل المتكرر', 'Workflow automation'),
    summary: t('نربط أدواتك ببعضها ونحوّل المهام اليدوية المتكررة إلى سير عمل يعمل وحده.', 'We connect your tools and turn repetitive manual tasks into workflows that run on their own.'),
    outcome: t('وقت فريقك يذهب للعمل المهم.', 'Your team’s time goes to the work that matters.'),
  },
  {
    slug: 'data-analytics',
    icon: 'chart',
    order: 3,
    imageLabel: 'Dashboard screenshot',
    imageAlt: t('لوحة بيانات تشغيلية ببيانات تجريبية', 'Operations dashboard with sample data'),
    title: t('لوحات بيانات وتقارير موحدة', 'Data and dashboards'),
    summary: t('نجمع بياناتك المتفرقة في ملفات وأنظمة كثيرة في تقرير واحد واضح يتحدّث تلقائيًا.', 'We bring data scattered across many files and systems into one clear report that updates itself.'),
    outcome: t('قرارات مبنية على أرقام محدّثة.', 'Decisions based on up-to-date numbers.'),
  },
  {
    slug: 'private-ai',
    icon: 'brain',
    order: 4,
    size: 'wide',
    imageLabel: 'Custom AI model',
    imageAlt: t('نموذج ذكاء اصطناعي مخصص للصوت والصورة', 'Custom AI model for audio and vision'),
    title: t('نماذج ذكاء اصطناعي مخصصة', 'Custom AI models'),
    summary: t('نماذج مدرّبة على بياناتك لتحليل الصوت والصورة والتنبؤ، تُبنى لمشكلة محددة عندك.', 'Models trained on your data for audio, vision and forecasting, built for one specific problem.'),
    outcome: t('حل مصمم لحالتك، لا أداة عامة.', 'A solution shaped to your case, not a generic tool.'),
  },
]

/** Hero: an abstract picture with the services floating around it. */
export const heroArt: ImageSlot = {
  slot: 'H01',
  label: 'hero core',
  alt: art('نواة ضوئية بلون النعناع تحيط بها حلقات زجاجية', 'a mint light core with glass rings around it'),
  size: { width: 1200, height: 1500 },
}

export const orbitTags = [
  { label: t('وكلاء خدمة العملاء', 'Customer service agents'), href: '/services/customer-service-agents' },
  { label: t('مساعد المعرفة', 'Knowledge assistant'), href: '/services/knowledge-assistant' },
  { label: t('أتمتة المستندات', 'Document automation'), href: '/services/document-automation' },
  { label: t('تحليل المكالمات', 'Call analytics'), href: '/services/voice-of-customer' },
  { label: t('التنبؤ بالطلب', 'Demand forecasting'), href: '/services/forecasting' },
  { label: t('ذكاء اصطناعي خاص', 'Private AI'), href: '/services/private-ai' },
]

export const heroSubheadline = {
  from: t('مساعدات ذكية وأتمتة ولوحات بيانات تناسب طريقة عمل شركتك فعلًا.', 'AI assistants, automation and dashboards that fit how your company actually works.'),
  to: t(
    'وكلاء ذكاء اصطناعي وأتمتة وتحليلات بالعربية أولًا، مبنية حول طريقة عمل شركتك في السعودية والخليج.',
    'AI agents, automation and analytics, Arabic-first, built around how your company works in Saudi Arabia and the Gulf.',
  ),
}

/** The homepage Services section: new title and intro where the seeded ones are unchanged. */
export const servicesSection = {
  titleFrom: [t('أربع خدمات، كل واحدة [بنتيجة واضحة]', 'Four services, each with a [clear outcome]'), t('أربع خدمات، كل واحدة بنتيجة واضحة', 'Four services, each with a clear outcome')],
  title: t('خدمات ذكاء اصطناعي، [بنتيجة واضحة]', 'AI services, each with a [clear outcome]'),
  introFrom: t('كل خدمة مبنية على مشروع نفذناه بالفعل.', 'Each service is built on a project we have already delivered.'),
  intro: t(
    'من خدمة العملاء إلى المستندات والتحليلات والذكاء الاصطناعي الخاص. افتح أي خدمة لتعرف ماذا تحصل عليه وكيف ننفذها.',
    'From customer service to documents, analytics and private AI. Open any service to see what you get and how we deliver it.',
  ),
}

/** People at work: the photo that used to sit behind the hero window gets its own section. */
export const peopleSection = (image: number | null) => ({
  blockType: 'imageText',
  anchorId: 'people',
  eyebrow: t('الناس أولًا', 'People first'),
  title: t('فريقك يركّز على عمله، و[الذكاء الاصطناعي] يتولى المتكرر', 'Your team focuses on the work, [AI] handles the routine'),
  intro: t(
    'نبني أدوات تساعد موظفيك ولا تحل محلهم: تأخذ عنهم البحث والنسخ والإدخال، وتترك لهم القرار والعلاقة مع العميل.',
    'We build tools that help your people rather than replace them: they take over searching, copying and data entry, and leave the decisions and the customer relationship to your team.',
  ),
  image,
  imageSide: 'start',
  bullets: [
    { text: t('ندرّب فريقك على الأدوات الجديدة', 'We train your team on the new tools') },
    { text: t('كل خطوة مهمة بموافقة موظف', 'Every important step is approved by a person') },
    { text: t('واجهات عربية يفهمها الجميع', 'Arabic interfaces everyone understands') },
  ],
  primary: { label: t('تعرّف على خدماتنا', 'Explore our services'), href: '/services' },
})

/** The services page (Pages, address "services"): its texts, picture and closing call to action. */
export const servicesPageArt: ImageSlot = {
  slot: 'P01',
  label: 'services constellation',
  alt: art('أشكال زجاجية متصلة بخيوط ضوء نعناعية', 'glass shapes linked by mint threads of light'),
  size: { width: 1600, height: 1200 },
}

export const ctaArt: ImageSlot = {
  slot: 'C01',
  label: 'cta glow',
  alt: art('ضوء نعناعي هادئ يتسع من الأسفل بين خطوط رفيعة', 'a soft mint light spreading from below between fine lines'),
  size: BANNER,
}

export const servicesPage = (heroImage: number | null, ctaImage: number | null) => ({
  slug: 'services',
  title: t('خدمات ذكاء اصطناعي [مصممة لسوقك]', 'AI services [designed for your market]'),
  intro: t(
    'عشر خدمات تغطي ما تطلبه الشركات والجهات في المملكة والخليج اليوم: من خدمة العملاء بالعربية إلى المستندات والتحليلات والذكاء الاصطناعي الخاص. اختر خدمة لتعرف ماذا تحصل عليه وكيف ننفذها.',
    'Ten services covering what companies and public bodies in Saudi Arabia and the Gulf ask for today: from Arabic customer service to documents, analytics and private AI. Pick one to see what you get and how we deliver it.',
  ),
  heroImage,
  showInFooter: false,
  seo: {
    metaTitle: t('خدمات الذكاء الاصطناعي', 'AI services'),
    metaDescription: t(
      'وكلاء خدمة العملاء، ومساعد المعرفة، وأتمتة المستندات والعمليات، والتحليلات والتنبؤ، وتحليل المكالمات، والمخاطر، والرؤية الحاسوبية، والذكاء الاصطناعي الخاص، بالعربية أولًا.',
      'Customer service agents, knowledge assistants, document and workflow automation, analytics and forecasting, call analytics, risk, computer vision and private AI, Arabic-first.',
    ),
  },
  sections: [
    {
      blockType: 'cta',
      anchorId: 'cta',
      title: t('لا تعرف أي خدمة [تناسبك]؟', 'Not sure which service [fits you]?'),
      intro: t('احكِ لنا عن عملك في استشارة مجانية مدتها 30 دقيقة، ونقترح عليك من أين تبدأ.', 'Tell us about your work in a free 30-minute consultation, and we’ll suggest where to start.'),
      primary: { label: t('احجز استشارة مجانية', 'Book a free consultation'), href: '/#contact' },
      showWhatsApp: true,
      whatsAppLabel: t('تواصل عبر واتساب', 'Chat on WhatsApp'),
      image: ctaImage,
    },
  ],
})

/** Lines elsewhere that spoke of "four services, each built on a project we delivered". */
export const statsServicesItem = {
  from: t('خدمات، كل واحدة مبنية على مشروع نفذناه', 'Services, each built on a project we delivered'),
  to: { value: '10', label: t('خدمات ذكاء اصطناعي، من خدمة العملاء إلى الرؤية الحاسوبية', 'AI services, from customer service to computer vision') },
}

export const whyUsRealProjects = {
  from: t('كل خدمة نقدمها نفذناها قبل ذلك ونعرف تفاصيلها.', 'Every service we offer is something we have built before.'),
  to: t(
    'بنينا مساعدات ذكية وأتمتة ولوحات بيانات ونماذج صوت، وننقل نفس الخبرة إلى كل خدمة.',
    'We have built AI assistants, automations, dashboards and audio models, and bring the same experience to every service.',
  ),
}

export const navServices = { label: t('الخدمات', 'Services'), from: '#services', to: '/services' }

export const footerServicesColumn = {
  title: t('الخدمات', 'Services'),
  links: [
    { label: t('وكلاء خدمة العملاء', 'Customer service agents'), href: '/services/customer-service-agents' },
    { label: t('مساعد المعرفة', 'Knowledge assistant'), href: '/services/knowledge-assistant' },
    { label: t('أتمتة المستندات', 'Document automation'), href: '/services/document-automation' },
    { label: t('التحليلات والتقارير', 'Analytics and reports'), href: '/services/data-analytics' },
    { label: t('كل الخدمات', 'All services'), href: '/services' },
  ],
}

export const metaDescription = {
  from: t(
    'هاكزم تبني مساعدات ذكية تجيب من ملفات شركتك، وأتمتة للعمل المتكرر، ولوحات بيانات موحدة، بالعربية أولًا.',
    'HAXM.AI builds AI assistants that answer from your company files, workflow automation and unified dashboards, Arabic-first.',
  ),
  to: t(
    'هاكزم تبني وكلاء ذكاء اصطناعي لخدمة العملاء، ومساعدات معرفة، وأتمتة للمستندات والعمليات، وتحليلات وتنبؤ، بالعربية أولًا للسعودية والخليج.',
    'HAXM.AI builds AI agents for customer service, knowledge assistants, document and workflow automation, analytics and forecasting: Arabic-first, for Saudi Arabia and the Gulf.',
  ),
}

export const footerText = {
  from: t('مساعدات ذكية وأتمتة ولوحات بيانات للشركات في مصر والخليج.', 'AI assistants, automation and dashboards for companies in Egypt and the Gulf.'),
  to: t(
    'وكلاء ذكاء اصطناعي وأتمتة وتحليلات بالعربية، للشركات والجهات في السعودية والخليج ومصر.',
    'Arabic-first AI agents, automation and analytics for companies and public bodies in Saudi Arabia, the Gulf and Egypt.',
  ),
}

/** Codes for the pictures seeded before codes existed, in the order the site shows them. */
export const existingSlots = {
  heroPhoto: 'H02',
  founder: 'F01',
  sectors: ['T01', 'T02', 'T03', 'T04', 'T05', 'T06'],
  useCases: ['U01', 'U02', 'U03'],
}
