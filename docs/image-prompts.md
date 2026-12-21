# Image prompts · أوصاف الصور

Every temporary picture on the site shows a badge with a code, such as **صورة مؤقتة | S01-A** (Placeholder image | S01-A).
This list gives each code a ready AI prompt, where the picture shows and the size to make it. Pictures of people also get new alt text.

## طريقة الاستخدام

1. ابحث عن رمز الصورة (مثل `S01-A`) في هذه القائمة، وانسخ الوصف الإنجليزي (البرومبت) كما هو إلى أداة توليد الصور، واختر النسبة المكتوبة.
2. في لوحة التحكم افتح «الصور»، ورتّبها حسب عمود «رمز الصورة»، ثم افتح الصورة صاحبة الرمز.
3. احذف الملف المؤقت، وارفع الملف الجديد مكانه، ثم احفظ. تختفي شارة «صورة مؤقتة» وحدها، وتظهر الصورة الجديدة في كل مكان يستخدمها.
4. اكتب وصف الصورة (النص البديل) باللغتين: في صور الـ3D احذف «صورة فنية مؤقتة: » من أول الوصف العربي و«Temporary abstract picture: » من أول الإنجليزي، والباقي صحيح. وفي صور الناس انسخ النص البديل المكتوب تحت البرومبت.

## How to use

1. Find the code (for example `S01-A`) below, paste its English prompt as it is into the image tool and choose the ratio listed.
2. In the dashboard open **Pictures**, sort by **Picture code** and open the picture with that code.
3. Remove the temporary file, upload the new one in its place and save. The badge goes by itself and every section that uses the picture shows the new one.
4. Rewrite the picture's description (alt text) in both languages. For 3D pictures, delete «صورة فنية مؤقتة: » and "Temporary abstract picture: " from the start: the rest already describes the picture. For pictures of people, paste the alt text given under the prompt.

## Rules

- **Every picture is made with AI, people included.** The owner decided this in December 2026, in place of the earlier rule (real photos for people, real screenshots for the use cases). 23 pictures show people at work. 21 are 3D renders: the ten service cards, one wide picture on each service page and the call-to-action backdrop. Every service page has one picture of people.
- **People:** Saudi men and women at work in bright, modern places, in a thobe with a ghutra or shemagh, or an abaya with a hijab, candid and not looking at the camera.
- **No AI picture stands for a real, named person.** The site labels `F01` as the founder's photo, so its prompt is a consultation scene, not an AI portrait: use a real photo of the founder when there is one. No AI clients or testimonials either.
- **No text in pictures**: the site is in two languages, and the text around each picture is edited in the dashboard. Screens, papers and packaging show only soft, unreadable shapes.
- **Colours**: the site is light (since December 2026): Cloud `#ECEFF2` background, Mint Dark `#0E9F72` as the only accent, Graphite `#101316` for fine details. Photos are bright and airy (white, light stone, pale cool grey) with small sage-mint accents. Every slot sits on a light section, except `C01` behind the dark call to action.
- **Keep the subject in the middle.** Phones and cards crop pictures to other shapes.
- **Files**: JPG, WebP or PNG, at least the size listed, ideally under 2 MB.

Every prompt ends with one of three style lines, so all pictures look like one set:

- **People:** *Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.*
- **3D, light:** *Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.*
- **3D, dark** (`C01` only): *Premium 3D render, frosted glass with a soft inner glow, deep graphite background (#101316), mint green (#2FD3A1) as the only accent colour, cool off-white highlights (#ECEFF2), cinematic studio lighting, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.*

## Making the pictures

- **Midjourney:** end the prompt with the ratio, for example `--ar 16:10`, and add `--style raw` for people.
- **Other tools** (Gemini, ChatGPT and others): choose the ratio in the settings. If the tool lacks it (16:10 or 21:9), make the nearest landscape ratio and crop: every prompt keeps the subject in the middle.
- Upscale to at least the size listed.
- **People:** make four versions and pick one. Check hands and fingers, the ghutra or shemagh, the agal and the abaya (Saudi style), and that screens and papers show no garbled letters. Fix a small fault by editing that part (Inpaint, Vary Region) rather than starting again. Make all the pictures of people with the same tool, so they look like one set.

## All 44 pictures

| Code | Where it shows | Size | Kind |
|---|---|---|---|
| H01 | Homepage hero, the picture inside the rings, with the services floating around it | 1200 × 1500 (4:5) | People |
| H02 | Homepage «الإنسان أولًا» (People first) section | 1600 × 1200 (4:3) | People |
| F01 | «لماذا هاكزم» (Why us) tile and the top of the About page | 1600 × 1200 (4:3) | People (a scene, not a portrait) |
| P01 | Top of the services page | 1600 × 1200 (4:3) | People |
| C01 | Behind the final call to action (homepage, services page) | 2100 × 900 (21:9) | 3D, dark |
| S01-A … S10-A | Service card (homepage, services page, related services) and the top of each service page | 1600 × 1000 (16:10) | 3D |
| S01-B … S10-B | Service page, wide picture after «ما تشمله الخدمة» (What the service includes) | 2100 × 900 (21:9) | People: S07, S08, S10 · 3D: the rest |
| S01-C … S10-C | Service page, wide picture after «أمثلة حسب القطاع» (Examples by sector) | 2100 × 900 (21:9) | People: S01–S06, S09 · 3D: S07, S08, S10 |
| T01 … T06 | Sector tiles on the homepage | 1600 × 1000 (16:10) | People |
| U01 … U03 | Use cases on the homepage, one per tab | 2100 × 900 (21:9) | People |

---

## Homepage and pages

### H01 · Hero (people)

- **Where:** the centre of the homepage hero, inside the rings. The services float around it as links and cover its left and right edges; phones show a 4:3 slice of the middle, so both people stay in the centre.
- **Size:** 1200 × 1500 px (4:5).

```text
Two Saudi colleagues stand side by side in a bright, modern Riyadh office, smiling at a tablet the man is holding, as if something just worked: a man in his early thirties in a crisp white Saudi thobe and white ghutra, and a woman in her late twenties in a soft beige open abaya and light grey hijab. Behind them, softly out of focus: large windows, light stone walls, a geometric mashrabiya-style lattice screen and green plants. Portrait 4:5, waist-up, both people within the central 60% of the frame, heads about a third from the top with space above; the left and right edges are calm blurred background. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «زميلان في مكتب مضيء يبتسمان أمام جهاز لوحي» / Two colleagues in a bright office smiling at a tablet

### H02 · People first (people)

- **Where:** the homepage section «الإنسان أولًا» (People first), after the stats and before the services, beside "Your team makes the decisions, AI handles the routine". Its text is about training the team, so the picture is a training session. If the hero is switched back to the assistant window, this picture shows behind it, taller (4:5), with the window over its lower corner: keep the faces in the upper half.
- **Size:** 1600 × 1200 px (4:3).

```text
A friendly hands-on training session in a bright meeting room of a modern Saudi office: a woman trainer in a black abaya and white hijab stands beside the table pointing at a laptop screen, while two male colleagues in white thobes, one wearing a red-and-white shemagh, sit and follow along, one smiling and nodding. Notebooks and small coffee cups on a pale oak table, a plant and a large window behind. Landscape 4:3, the three people close together within the middle 60% of the width, their faces in the upper half of the frame, calm space on both sides. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مدرّبة تشرح أداة جديدة لزميلين على حاسوب محمول» / A trainer showing two colleagues a new tool on a laptop

### F01 · Why us and About (people, a scene)

- **Where:** the picture tile in «لماذا هاكزم» (Why us), tall on desktop and wide on tablets, and the same file as a wide 16:9 banner at the top of the About page. The site labels it the founder's photo, so this is a consultation scene, not an AI portrait: use a real photo of the founder when there is one. Both people sit close together in the centre, because the picture is cropped both taller and wider.
- **Size:** 1600 × 1200 px (4:3).

```text
A relaxed consultation at a small round table in a bright, modern office: a young Saudi woman engineer in a navy abaya and soft grey hijab turns her laptop towards a business owner in his forties in a white thobe and white ghutra and explains something; he leans in, interested. A traditional Arabic coffee pot (dallah), two small handle-less cups and a plate of dates on the table, light stone walls, soft window light, a plant. Landscape 4:3, both people close together in the centre of the frame, faces in the middle band, calm space on every side. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text** (in place of «صورة المؤسس» / Founder photo): «مهندسة تشرح حلًا لصاحب عمل على حاسوب محمول، وعلى الطاولة قهوة عربية وتمر» / An engineer walking a business owner through a solution on a laptop, with Arabic coffee and dates on the table

### P01 · Services page (people)

- **Where:** the top of the services page (`/ar/services`), beside the title «خدمات الذكاء الاصطناعي في الرياض ومكة وجدة».
- **Size:** 1600 × 1200 px (4:3).

```text
A process-mapping workshop in a bright, modern Saudi office: a consultant in a white thobe stands at a glass wall covered with blank white and pale mint sticky notes joined by simple hand-drawn arrows, pointing at one note, while two client employees, a woman in a black abaya and white hijab and a man in a white thobe and ghutra, watch and discuss. Daylight, light stone walls, plants. Landscape 4:3, the three people in the middle of the frame; the sticky notes are blank. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «ورشة عمل لرسم خطوات العمل بأوراق لاصقة على جدار زجاجي» / A workshop mapping a work process with sticky notes on a glass wall

### C01 · Call to action background (3D, dark)

- **Where:** behind the last call to action on the homepage («ابدأ بخطوة واضحة نحو الذكاء الاصطناعي») and on the services page («نساعدك على اختيار الخدمة المناسبة»). The site darkens it and puts the title and button on top, so it stays dark and quiet.
- **Size:** 2100 × 900 px (21:9).

```text
A soft mint glow rising from the bottom centre of the frame and fading into darkness, crossed by a few very fine horizontal lines of light like a horizon, with a faint glass reflection on the floor; very dark and low in contrast, the upper two thirds almost pure graphite so white text stays readable. Ultra-wide 21:9. Premium 3D render, frosted glass with a soft inner glow, deep graphite background (#101316), mint green (#2FD3A1) as the only accent colour, cool off-white highlights (#ECEFF2), cinematic studio lighting, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

---

## Services

For every service:

- **A** (3D, 1600 × 1000 px, 16:10) shows on the service's card (homepage, services page, «خدمات ذات صلة» related services) and at the top of its page, with the highlights floating around it.
- **B** and **C** (2100 × 900 px, 21:9) run the full width of the service page: B after «ما تشمله الخدمة» (What the service includes), C after «أمثلة حسب القطاع» (Examples by sector), each with its caption underneath. On phones they are cropped to 16:10, so keep the main subject in the middle.

### S01 · AI agents for customer service · وكلاء الذكاء الاصطناعي لخدمة العملاء

Page: `/ar/services/customer-service-agents`

**S01-A** · 3D · 1600 × 1000

```text
Three frosted-glass chat bubbles floating in a loose diagonal, the middle one larger with soft glowing lines inside it like a reply being written, small points of mint light travelling between them; a faint phone outline and a headset shape blurred in the background. Landscape 16:10, subject in the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S01-B** · 3D · 2100 × 900 · caption: «محادثة واحدة متصلة عبر جميع القنوات» (One continuous conversation across every channel)

```text
One continuous glowing mint path flowing across the frame through three glass portals, a phone shape, a chat window and a website frame, showing a single conversation moving between channels without breaking; soft reflections on a glass floor. Ultra-wide 21:9, the middle portal at the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S01-C** · People · 2100 × 900 · caption: «يتولى الوكيل الأسئلة المتكررة، ويتولى فريقك ما يتطلب خبرة بشرية» (The agent handles routine questions; your team handles what needs human judgement)

```text
A Saudi customer service employee in a white thobe with a slim headset sits at a bright, modern support desk, talking calmly and smiling as he takes over a customer conversation; his monitor shows soft blurred chat bubbles with one highlighted in mint. A quiet, airy open-plan office with plants and daylight, colleagues in soft focus. Ultra-wide 21:9, the man in the middle third of the frame. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «موظف خدمة عملاء يستلم المحادثة من الوكيل ويكمل مع العميل» / A customer service employee taking over a conversation from the agent

### S02 · Enterprise knowledge assistant · مساعد المعرفة المؤسسية

Page: `/ar/services/knowledge-assistant`

**S02-A** · 3D · 1600 × 1000

```text
Floating shelves of thin glass cards like an archive, seen at an angle; one card in the middle pulled slightly forward and lit from within in mint, all the others dim and soft. Landscape 16:10, subject in the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S02-B** · 3D · 2100 × 900 · caption: «كل إجابة مرتبطة بمصدرها» (Every answer linked to its source)

```text
A single glass document on one side sending fine threads of mint light across the frame to a glowing answer bubble on the other side, each thread starting from a specific line of the document. Ultra-wide 21:9, the threads crossing the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S02-C** · People · 2100 × 900 · caption: «مكتبة واحدة بدل عشرات المجلدات» (One library in place of dozens of folders)

```text
A young Saudi woman in a grey abaya and white hijab sits at a clean desk with a laptop, smiling as she finds the answer in seconds; far behind her, softly blurred, a wall of old box files with blank spines and stacked folders fades into the background. Bright daylight, a plant and a mug. Ultra-wide 21:9, the woman in the middle third of the frame. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «موظفة تجد الإجابة في ثوانٍ، وخلفها رفوف ملفات قديمة» / An employee finding the answer in seconds, with shelves of old files behind her

### S03 · Document and invoice automation · أتمتة المستندات والفواتير

Page: `/ar/services/document-automation`

**S03-A** · 3D · 1600 × 1000

```text
A fan of frosted glass sheets of paper; as they pass through a soft mint light their surface dissolves into neat glowing rows and columns of small data blocks. Landscape 16:10, subject in the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S03-B** · 3D · 2100 × 900 · caption: «يدخل المستند صورةً ويخرج بيانات منظمة» (A document enters as an image and leaves as structured data)

```text
A glass page sliding through a thin vertical beam of mint light in the centre of the frame; before the beam it is a blurry image of a page, after it the page comes out as tidy structured blocks and fields. Ultra-wide 21:9. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S03-C** · People · 2100 × 900 · caption: «مراجعة بشرية حيث تلزم فقط» (Human review only where it is needed)

```text
A Saudi accountant in his thirties in a white thobe and white ghutra reviews one invoice on his monitor with a calm, focused look, holding a single printed invoice, a small tidy stack of papers on the desk; the screen shows soft blurred form fields with one highlighted in mint. A bright, minimal finance office with daylight and plants. Ultra-wide 21:9, the man in the middle third; the papers show no readable text. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «محاسب يراجع الفاتورة الوحيدة التي نبّه إليها النظام» / An accountant reviewing the one invoice the system flagged

### S04 · Workflow and process automation · أتمتة العمليات وسير العمل

Page: `/ar/services/workflow-agents`

**S04-A** · 3D · 1600 × 1000

```text
Glass cubes and rounded blocks arranged like a flow diagram, connected by glowing mint light paths with small pulses of light travelling along them; the middle blocks sharp, the rest softly blurred. Landscape 16:10, subject in the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S04-B** · 3D · 2100 × 900 · caption: «تنتقل كل خطوة متكررة تلقائيًا بين أنظمتك» (Each recurring step moves between your systems automatically)

```text
A long row of glass stations receding into depth, a single mint light path passing through each station in turn like an assembly line for information. Ultra-wide 21:9, the nearest station at the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S04-C** · People · 2100 × 900 · caption: «القرارات المهمة تبقى بيد موظفيك» (Important decisions stay with your employees)

```text
A Saudi woman manager in a black abaya and soft beige hijab stands by a large window in a bright, modern office, holding a tablet and approving a request with a light tap, thoughtful and confident; behind her, softly blurred, a corridor with glass walls and plants. Ultra-wide 21:9, the woman in the middle third of the frame. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مديرة توافق على طلب من جهازها اللوحي» / A manager approving a request on her tablet

### S05 · Data analytics and reporting · تحليلات البيانات والتقارير

Page: `/ar/services/data-analytics`

**S05-A** · 3D · 1600 × 1000

```text
A landscape of glass bar-chart columns of different heights like a city skyline, one column glowing mint, a thin mint line floating above them like a trend. Landscape 16:10, subject in the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S05-B** · 3D · 2100 × 900 · caption: «لوحة واحدة تجمع ما كان موزعًا على عشرات الملفات» (One dashboard for data once spread across dozens of files)

```text
Scattered glass data cards and spreadsheet-like tiles drifting in from the edges of the frame and merging into one clean glowing dashboard panel in the centre. Ultra-wide 21:9. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S05-C** · People · 2100 × 900 · caption: «سؤال بالعربية، وإجابة بالرقم ومصدره» (A question in Arabic, an answer with the figure and its source)

```text
In a bright glass-walled meeting room, a Saudi executive in a white thobe and red-and-white shemagh types a question on his laptop and smiles at the answer, while a large wall screen behind him shows one clean chart with a rising mint line. Pale oak table, a small Arabic coffee cup, daylight. Ultra-wide 21:9, the man in the middle third of the frame; the screens have no readable text or numbers. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مدير يكتب سؤالًا على حاسوبه ويرى الإجابة رسمًا بيانيًا» / An executive typing a question and seeing the answer as a chart

### S06 · Call and voice-of-customer analytics · تحليل المكالمات وصوت العميل

Page: `/ar/services/voice-of-customer`

**S06-A** · 3D · 1600 × 1000

```text
A glass sound wave stretching across the frame; in the middle the wave smoothly turns into neat glowing horizontal lines, like speech becoming text, lit in mint. Landscape 16:10, subject in the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S06-B** · 3D · 2100 × 900 · caption: «كل مكالمة تتحول إلى نص وسبب ونتيجة» (Every call becomes a transcript, a reason and an outcome)

```text
Many thin sound waves entering from the edges of the frame and braiding together into one calm, ordered stream of light through the centre. Ultra-wide 21:9. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S06-C** · People · 2100 × 900 · caption: «رصد الاتجاهات قبل أن تتفاقم المشكلة» (Trends identified before a problem grows)

```text
In a bright, modern customer experience centre, a Saudi supervisor in a white thobe and white ghutra stands behind a seated colleague in a navy abaya and white hijab wearing a headset; both look at her monitor, where a soft mint trend line rises above calm waves, and he points at it. Colleagues with headsets in soft focus behind, daylight and plants. Ultra-wide 21:9, the two in the middle third; the screen has no readable text. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مشرف وموظفة يلاحظان اتجاهًا في آراء العملاء على الشاشة» / A supervisor and an agent spotting a trend in customer feedback

### S07 · Demand forecasting and decision support · التنبؤ بالطلب ودعم القرار

Page: `/ar/services/forecasting`

**S07-A** · 3D · 1600 × 1000

```text
A glass timeline running into depth; the near part solid and clear, the far part opening into a widening fan of soft mint light, like the range of possible futures. Landscape 16:10, subject in the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S07-B** · People · 2100 × 900 · caption: «توقعات تراعي مواسم سوقك» (Forecasts that account for your market's seasons)

```text
A Saudi supermarket manager in a white thobe and white ghutra checks stock on a tablet in a bright, spotless supermarket aisle decorated for Ramadan: soft crescent-moon and lantern decorations hang above shelves of dates, Arabic coffee and festive goods in plain packaging. Bright neutral light, calm and orderly. Ultra-wide 21:9, the man in the middle third of the frame; the packaging shows no text or logos. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مدير سوبرماركت يتابع المخزون في موسم رمضان» / A supermarket manager checking stock during Ramadan

**S07-C** · 3D · 2100 × 900 · caption: «سبب واضح لكل كمية مقترحة» (A clear reason for every suggested quantity)

```text
A single glowing glass sphere in the centre, surrounded by smaller glass objects, a calendar tile, a water drop, a shopping bag shape and a small chart, each linked to it by a fine mint thread, like the factors behind one figure. Ultra-wide 21:9. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

### S08 · Fraud detection, risk and compliance · كشف الاحتيال وإدارة المخاطر والامتثال

Page: `/ar/services/risk-compliance`

**S08-A** · 3D · 1600 × 1000

```text
A glass shield made of hexagon cells floating at a slight angle, every cell clear and calm except one lit in mint. Landscape 16:10, subject in the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S08-B** · People · 2100 × 900 · caption: «سبب واضح لكل تنبيه، وقرار أسرع للمختص» (A clear reason for every alert, and a faster decision for the specialist)

```text
A Saudi woman risk analyst in a black abaya and grey hijab sits at two wide monitors in a calm, bright operations office, studying one highlighted alert with a composed, focused expression; the screens show soft blurred tables with a single row glowing mint. Plants and daylight, colleagues softly out of focus. Ultra-wide 21:9, the woman and her screens in the middle third; the screens have no readable text. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «محللة مخاطر تراجع تنبيهًا واحدًا وسببه» / A risk analyst reviewing one alert and its reason

**S08-C** · 3D · 2100 × 900 · caption: «كشف البنود الناقصة قبل توقيع العقد» (Missing clauses found before the contract is signed)

```text
A frosted glass contract page lying at an angle, its lines drawn as soft bars without any readable text; one empty gap where a line is missing glows mint. Ultra-wide 21:9, the gap near the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

### S09 · Computer vision · الرؤية الحاسوبية

Page: `/ar/services/computer-vision`

**S09-A** · 3D · 1600 × 1000

```text
A large glass camera lens in three-quarter view, a fine mint scanning grid passing through it and projecting into the space in front of it. Landscape 16:10, subject in the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S09-B** · 3D · 2100 × 900 · caption: «يرصد النموذج ما تلتقطه الكاميرا ويحلّله» (The model detects and interprets what the camera captures)

```text
Simple geometric glass objects moving along a thin graphite conveyor line, each framed by a thin glowing mint box, the middle object sharp and the rest softly blurred. Ultra-wide 21:9. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S09-C** · People · 2100 × 900 · caption: «معالجة داخل موقعك، دون إرسال الفيديو إلى الخارج» (Processed on site, with no video sent outside)

```text
A Saudi woman quality inspector in a white lab coat, light grey hijab and clear safety glasses checks a tablet beside a bright, clean production line; a compact camera is mounted on a slim arm above the line, and a small edge-computer box with a soft mint status light sits on a shelf nearby. A modern factory with high windows and daylight. Ultra-wide 21:9, the woman in the middle third of the frame. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مفتشة جودة بجانب خط إنتاج، وكاميرا صغيرة تعمل داخل المصنع» / A quality inspector beside a production line, with a small camera working on site

### S10 · Private AI in your environment · ذكاء اصطناعي خاص داخل بيئتك

Page: `/ar/services/private-ai`

**S10-A** · 3D · 1600 × 1000

```text
A tall glass server cabinet with a glowing mint core inside it, standing in a closed ring of light on a glass floor. Landscape 16:10, subject in the centre. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

**S10-B** · People · 2100 × 900 · caption: «يعمل النموذج داخل بنيتك التقنية، وتبقى بياناتك فيها» (The model runs inside your infrastructure, and your data stays there)

```text
A young Saudi IT engineer in a white thobe works on a laptop in a bright, clean server room with white server racks and small mint status lights, calm and confident, a glass door and a daylit corridor behind. Ultra-wide 21:9, the engineer in the middle third of the frame. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مهندس تقنية يعمل بجانب خوادم الشركة» / An IT engineer working beside the company's own servers

**S10-C** · 3D · 2100 × 900 · caption: «صلاحيات محددة وسجل لكل استخدام» (Defined access rights and a log of every use)

```text
Glass keys and small glass padlocks placed along thin paths of light, one padlock near the centre open and glowing mint. Ultra-wide 21:9. Premium 3D render, frosted glass and translucent acrylic with a soft inner glow, very pale cool-grey background (#ECEFF2) with a faint mint tint, deep mint green (#0E9F72) as the only accent colour, graphite (#101316) for fine details, bright soft studio daylight, shallow depth of field, calm negative space, minimal and elegant. No text, letters, numbers, logos or watermarks. No people.
```

---

## Sectors (homepage tiles)

«حلول تلائم طبيعة قطاعك» (Solutions shaped around your sector): 1600 × 1000 px (16:10). Each sector card shows its picture at 16:10 above the sector's name, on phones too, with a small folded corner on one top corner: keep the subject in the middle.

### T01 · Retail and e-commerce · التجزئة والتجارة الإلكترونية

```text
A young Saudi woman in a black abaya and sand-coloured hijab packs an online order in the bright back room of a modern boutique, smiling as she places a folded garment into a plain kraft box lined with pale mint tissue paper; a phone with a softly glowing chat screen lies on the counter, and shelves of neatly folded clothes and plain boxes are softly out of focus behind her. Landscape 16:10, subject in the middle of the frame. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «موظفة في متجر تجهّز طلبًا إلكترونيًا للشحن» / A shop employee packing an online order

### T02 · Utilities and water · المرافق والمياه

```text
A Saudi engineer in a white hard hat and a navy work jacket with reflective strips checks readings on a tablet inside a bright, spotless water treatment plant: polished steel pipes, pale blue-green water tanks and daylight from high windows, softly out of focus behind him. Calm and focused, three-quarter view. Landscape 16:10, subject in the middle of the frame. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مهندس في محطة معالجة مياه يتابع القراءات على جهاز لوحي» / An engineer checking readings on a tablet at a water treatment plant

### T03 · Healthcare · الرعاية الصحية

```text
At the bright front desk of a modern Saudi clinic, a receptionist in a pale grey uniform and white hijab smiles as she helps an elderly man in a white thobe and white ghutra, showing him his appointment on a tablet. Clean white surfaces, light wood, a plant and a softly blurred waiting area behind. Landscape 16:10, both people in the middle of the frame. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «موظفة استقبال في عيادة تساعد مراجعًا مسنًّا في موعده» / A clinic receptionist helping an elderly patient with his appointment

### T04 · Education and training · التعليم والتدريب

```text
In a bright, modern training lab, a Saudi instructor in a white thobe leans in to help a young trainee working on a laptop, both smiling; other young trainees in white thobes work on their laptops in soft focus behind. Large windows, white desks, plants. Landscape 16:10, the instructor and trainee in the middle of the frame. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مدرّب يساعد متدرّبًا على حاسوب محمول في قاعة تدريب» / An instructor helping a trainee on a laptop in a training room

### T05 · Transport and logistics · النقل والخدمات اللوجستية

```text
A young Saudi warehouse supervisor in a navy work jacket with reflective strips scans a parcel with a handheld scanner in a bright, modern fulfilment warehouse: tall shelves of plain cardboard boxes, skylights and soft daylight, a colleague pushing a trolley in the soft-focus background. Landscape 16:10, subject in the middle of the frame; the boxes have no labels or text. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مشرف مستودع يمسح طردًا بجهاز ماسح محمول» / A warehouse supervisor scanning a parcel with a handheld scanner

### T06 · Professional services · الخدمات المهنية

```text
In an elegant, bright law office, a Saudi woman lawyer in a black abaya and ivory hijab goes through a printed contract with a client in a white thobe and red-and-white shemagh across a pale oak desk, a laptop open beside them; bookshelves with plain-spined volumes and soft window light behind. Calm and professional. Landscape 16:10, both people in the middle of the frame; the papers show no readable text. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «محامية تراجع عقدًا مع عميل في مكتب أنيق» / A lawyer going through a contract with a client

---

## Use cases (homepage tabs)

«تطبيقات عملية لحلولنا» (Our solutions in practice): one case per tab, the picture above its challenge, solution and expected result. 2100 × 900 px (21:9), the people in the middle third. These used to be real screenshots: a real screenshot of HAXM.AI work, with dummy data and no client's name or logo, can still replace any of them later.

### U01 · A support assistant grounded in company policies

```text
A young Saudi man in a white thobe sits by a large window in a bright, modern café, smiling at his phone as an instant reply arrives in a chat, a cup of coffee on the table. Lots of calm space on both sides: pale walls, plants and soft daylight. Ultra-wide 21:9, the man in the middle third of the frame, the phone screen turned away so only a soft glow shows. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «عميل في مقهى يبتسم لرد فوري وصله على هاتفه» / A customer in a café smiling at an instant reply on his phone

### U02 · One operations report in place of dozens of files

```text
A management meeting in a bright boardroom with floor-to-ceiling windows: four Saudi managers, two men in white thobes and ghutras and two women in abayas and hijabs, sit around a pale oak table looking at a large wall screen showing a clean dashboard of soft abstract charts in white, grey and mint; one woman points at it. Ultra-wide 21:9, the group and the screen across the middle of the frame; the screen has no readable text or numbers. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مديرون في اجتماع يتابعون لوحة معلومات موحدة على شاشة كبيرة» / Managers in a meeting looking at one dashboard on a large screen

### U03 · Call quality review in Arabic

```text
A Saudi woman quality specialist in a black abaya and white hijab wears over-ear headphones and listens closely while reviewing a call on a wide monitor that shows a soft mint audio waveform above blurred lines, in a calm, bright open-plan office with colleagues softly out of focus behind. Ultra-wide 21:9, the woman and her monitor in the middle third of the frame; the screen has no readable text. Authentic editorial photograph, full-frame camera, 35mm lens at f/2.8, soft natural daylight from large windows, bright and airy high-key look, white, light stone and pale cool-grey tones with small sage-mint accents, true-to-life skin tones, natural hands and faces, candid moment, nobody looking at the camera. Any screen shows only soft blurred abstract shapes. No text, letters, signs, logos or watermarks.
```

- **Alt text:** «مختصة جودة تراجع مكالمة عميل بسماعات الرأس» / A quality specialist reviewing a customer call with headphones
