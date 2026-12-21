# HAXM.AI website — notes for Claude and developers

Company website for **HAXM.AI** (Arabic: **هاكزم**), a B2B AI company.
Tagline: **Intelligence Built for Business · ذكاء مصمَّم للأعمال**.

Read `README.md` (the brand kit guide) before touching anything visual. It is the identity source.

## Stack

- **Next.js 16** (App Router, TypeScript), `src/app/(frontend)` is the public site.
- **Payload CMS 3** inside the same app. Admin dashboard at `/admin`, REST at `/api`.
- **Database:** chosen by `DATABASE_URL`.
  - `file:./haxm.db` → SQLite (local dev, no account needed).
  - `postgresql://…` → Postgres (production, e.g. Neon). Same code, see `src/payload.config.ts`.
  - Postgres tables change only through the migrations in `src/migrations` (`push: false`): run `pnpm migrate` before pointing `pnpm dev` at a Postgres database. SQLite updates its tables by itself in dev; if an older local `haxm.db` then fails with "no such column", delete it and run `pnpm seed` again.
- Plain CSS with custom properties and logical properties (`src/app/(frontend)/styles.css`). No Tailwind.
- Icons: `lucide-react`, thin stroke, one colour. The list lives in `src/fields/icon.ts`; `src/components/site/Icon.tsx` maps every name, and the typecheck fails if one is missing.

## Run it locally

```bash
pnpm install
cp .env.example .env        # then set PAYLOAD_SECRET (openssl rand -hex 32)
pnpm seed                   # first content + placeholder images (only into an empty site)
pnpm dev                    # http://localhost:3000 → redirects to /en
```

Open `http://localhost:3000/admin` and create the first admin user (Payload asks on first visit).
`pnpm seed` stops if the site already has content (homepage sections, services, sectors, use cases, FAQs or the about, privacy or services pages), so it never duplicates anything.
`pnpm seed:force` deletes **all** services, sectors, use cases and FAQs, the about, privacy and services pages and the placeholder images, seeds them again and rewrites the homepage and site-settings text. It keeps the email, WhatsApp number and social links, and never touches users or leads. It keeps the videos too (Content › Videos), but they lose their service: choose it again on each video.

Other scripts: `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm generate:types` (after changing any collection, global or block), `pnpm generate:importmap` (after adding admin components), `pnpm upgrade-content` (the content upgrade that Vercel runs on every build, see Content upgrades).

## Identity rules (from the brand kit)

| Token | Hex | Use |
|---|---|---|
| Cloud | `#ECEFF2` | Page background, cards on light, text on dark |
| Graphite | `#101316` | Text, the main button, the call-to-action band and the footer |
| Graphite 2 | `#1B2026` | Button hover, cards on dark |
| Mint | `#2FD3A1` | Accents on dark only: the X, the main button's arrow, buttons on dark, the one number that matters |
| Mint Dark | `#0E9F72` | Mint on light backgrounds (never plain Mint on light): lines, dots, icons, the highlight underline |
| Muted | `#8A939E` | Secondary text on dark |

The only colour outside this palette is `--error` (`#F2777A`), for form errors, which must not look like Mint. Other shades are palette colours with transparency or a `color-mix()` of two palette colours (`--line`, `--surface-2`, `--ring`, `--tint-bg`, `--mint-ink`): never a new hex value, black or white.

- **Light (daytime) site.** In December 2026 the owner asked for a light site in place of the earlier dark one. "Automatic" alternates Cloud and a pale mint-grey band (`--tint-bg`); the call to action and the footer are Graphite (see Design system). Dark (Graphite) and Mint stay available per section as a deliberate choice. On Cloud and the tint, text is Graphite and secondary text Graphite at 70%. Mint Dark is for shapes, lines and icons only (as text it is 2.9:1 on Cloud, too faint): words in the accent colour use `--mint-ink` (Mint Dark mixed with Graphite, 5.9:1), the main button is Graphite with a Mint arrow, and highlighted words get a Mint Dark underline. On a dark section the dark rules apply: Cloud text, Mint accents, a Mint main button.
- **Fonts:** Readex Pro for body (Arabic and English), Reem Kufi for Arabic headings. Loaded with `next/font/google` in `src/app/(frontend)/[locale]/layout.tsx`.
- **Logos:** use the kit SVGs in `public/` as they are. Never recolour, stretch or add effects, and don't fade, crop, rotate or tile the logo or app icon as a background or watermark (the footer ends with the tagline as a sign-off instead).
  - Header (light): `/haxm-logo-en-on-light.svg` on English pages, `/haxm-logo-ar-on-light.svg` on Arabic pages. Footer (Graphite): the `-on-dark` versions (`<Logo on="dark">`). An uploaded logo replaces both.
  - The mark in the demo chat and the hero's assistant window: `/haxm-mark-on-light.svg` (both windows are always light); the dashboard, which stays dark, uses `/haxm-mark-on-dark.svg`.
  - Animated logo (hero only): on a light or mint hero `/brand/haxm-logo-animated-{en,ar}-on-light.svg`; on a dark hero `/haxm-logo-animated-en-on-dark.svg`, `/brand/haxm-logo-animated-ar-on-dark.svg`. They respect `prefers-reduced-motion`.
  - Minimum sizes: wordmark 96 px wide, mark 16 px. EN logo is 65×10 units, AR logo 38.9×14, so the AR logo needs ≥ 35 px height to reach 96 px. Header uses 24 px (EN) and 36 px (AR).
  - Clear space around the logo = height of the X (`--logo-clear` in CSS).
- Favicons, manifest and OG image come from `website-public/` (copied into `public/`).

## Arabic, English and RTL

- Locales: `en` (default) and `ar` (RTL). URLs: `/en/...` and `/ar/...`; `/` redirects to `/en`, and a URL without a language (`/about`) redirects to `/en/about`. English became the default in December 2026 at the owner's request (`defaultLocale` and the order of `locales` in `src/lib/i18n.ts`, the redirect in `next.config.ts`). The dashboard is English first too (the owner's request, December 2026): `localization` in `src/payload.config.ts` lists English first and opens each text in English (Payload remembers the language each user last chose; content version 7 cleared those choices once). Changing the order of `localization.locales` changes the Postgres `_locales` enum, so it needs a migration (`20261221_143312_english_first`).
- Language fallback is off in Payload (`localization.fallback: false`), so the dashboard, the API and the seed and upgrade scripts always read and write each language's own text: with it on, a Local API update that saves part of a global copies the fallback language into the empty fields of the language being saved. The site asks for the fallback itself (`inLocale` in `src/lib/payload.ts`): a text left empty in one language shows the other one there. Interface texts (`getUi`) never fall back: an empty one uses the built-in text of its own language. Add any new site query to `src/lib/payload.ts` with `inLocale(locale)`. With fallback off, a REST request that names no language reads none at all (no localized fields, and a PATCH fails on required ones): pass `?locale=en` or `?locale=ar`.
- Unknown URLs get the bilingual 404 (`NotFoundContent`): inside the site layout via `[locale]/not-found.tsx`, and for paths that match no route via `src/app/global-not-found.tsx` (Next.js `experimental.globalNotFound`). The `[locale]` layout must not call `notFound()` itself: from a root layout Next.js can only show its plain default 404.
- `<html lang dir>` is set per locale in the `[locale]` layout. Use CSS logical properties (`margin-inline-start`, `inset-inline-end`, …) so layouts flip by themselves. Don't flip the logo, the X, numbers or charts.
- Use Western digits in both languages. Product names stay in English with a short Arabic explanation.
- The language switch (`LanguageSwitch`) shows both languages side by side, each in its own script (EN | عربي), the current one filled; one tap on the other opens the same page in that language. It sits outside the folding menu, so it stays in the header bar on phones.
- Arabic is never an afterthought: write it as an original, not as a late translation, even though English is the default.

## Content model (everything is editable in `/admin`)

Every text field is `localized` (English + Arabic, switch language at the top of the admin).

The dashboard itself is in Arabic and English too. Field names come from the dictionary in `src/fields/adminLabels.ts` (a Payload plugin, by field name) unless a field sets its own `label`. Write every `admin.description` as `{ en, ar }`, and give each new interface text a name in `uiLabels` (`src/globals/SiteSettings.ts`; the typecheck asks for it). Don't add a field the site doesn't use.

The dashboard is meant for a non-developer, so keep it simple:
- The dashboard opens with a welcome panel (`src/components/admin/Welcome.tsx`): big links to the homepage, settings, pages, lists, pictures (with the count of placeholders left) and client messages. Texts of the admin's own panels live in `src/fields/adminTexts.ts`.
- Every section block is built with `section()` in `src/blocks/index.ts`: "Hide this section" on top, then the content, then background and anchor folded in "Background and link (optional)". Its row label (`SectionRowLabel`) shows the number, type and title as typed, and "Hidden". Hiding a homepage section also hides every link that points at it (menu, buttons, footer links, the announcement bar with its text): `withoutLinksTo` in `src/lib/hiddenSections.ts`, applied in the `[locale]` layout and `RenderSections`. Showing the section brings them back, so a section can be taken off the site and returned with one switch. Long blocks use tabs (hero, live demo); optional texts go in a collapsed panel (contact form texts). Sections that list a collection show a link to it (`ListLink`). Tabs, rows and collapsibles don't change the database.
- Live preview (`admin.livePreview` in `src/payload.config.ts`) shows the site beside the homepage, site settings, pages and services; `LivePreviewRefresh` in the `[locale]` layout reloads it on every save.
- The dashboard is used on phones too, in both languages. `src/app/(payload)/custom.scss` puts the live preview below the form up to 1024 px (Payload 3.97 squeezed the form to nothing there, so an edit view showed only the site), lets a long breadcrumb title shorten, and mirrors in Arabic the spots where Payload 3.97 uses left or right on phones: the language menu, the form tabs, the list tables and the rich text editor's hidden link box (parked 10000 px to the left, which made Arabic pages many screens wide). Check a change to the dashboard at phone width in both languages: no page may be wider than the screen.

- **Globals**
  - `homepage` → `sections` (blocks, drag to reorder, "Hide this section" and a background choice per block) + SEO, in two tabs.
    Blocks (`src/blocks/index.ts`, `homepageBlocks`): hero, logoStrip, problem, stats, services, liveDemo, howWeWork, sectors, useCases, whyUs, trust, featureGrid, imageText, testimonials, richText, faq, cta, contact. The same list is available on every page (`pages.sections`).
  - `site-settings` → names, tagline, optional logo override, announcement bar, nav links, header button, email, WhatsApp number/message, floating WhatsApp switch, location, social links, footer text, footer link columns, bottom links, default SEO, and **Interface texts** (`uiTexts`: every fixed string in `src/lib/i18n.ts`, empty = default; read through `getUi(locale)`).
- **Design system (light design, Dec 2026)**: every section is wrapped in `<Section>` (`src/components/sections/Section.tsx`) with a theme: `light`, `tint`, `dark` or `accent`. "Automatic" (`theme: 'auto'`) alternates `light` (Cloud) and `tint` (the pale band, not offered in the dashboard) down the page (`resolveThemes` and `nextTheme` in `RenderSections.tsx`); the hero is light, logoStrip/stats follow the section before, and the call to action is `dark` with a mint glow. The first tint band and a dark call to action start with a slanted edge (`--slant`: a triangle in the previous section's colour, mirrored in RTL). Cards on light are Cloud with a thin border and `--card-shadow`; service cards have an inset picture with the icon chip on its corner, sector cards a folded corner. Section labels (`Eyebrow`) are a short line and a word, without numbers. The demo chat and the hero's assistant window (`.chat`, `.console`) are always light windows; the announcement bar and the footer are always Graphite. Use `isDarkTheme()` where a component needs to know it sits on dark. Styles only use the palette variables set by `.theme-*` in `styles.css` (`--btn-*` for the main button). Titles support `[square brackets]` to highlight words (`Highlight`: a Mint Dark underline on light, mint letters on dark). The hero's default visual is `orbit`: a picture (`art`) in the middle with the services floating around it as links (`orbitTags`); `console` (assistant window), `image`, `logo` and `none` remain. The services section defaults to the `grid` layout (cards that open each service's page); `tabs` and `cards` remain. Scroll reveals use CSS `animation-timeline: view()` (class `reveal`), so no script; everything respects `prefers-reduced-motion`.
- **Content upgrades**: `src/seed/upgrade.ts` runs on every Vercel build after the seed. While `site-settings.contentVersion` < `CONTENT_VERSION` (`src/seed/v2.ts`) it runs each version's step once (`if (version < n)`): version 2 adds the second-design sections and fills empty fields, version 3 puts a placeholder people photo in a hero that has none, version 4 (`src/seed/v4.ts`) turns the four seeded services into ten with their own pages (seeded texts that are still unchanged get the new wording, empty fields are filled, every service gets a slug, a seeded service the editor deleted is not brought back), adds the services page, switches a still-seeded hero to the orbit, moves the people photo to its own section and gives every placeholder its code, version 5 (light design) has no content step: its redraw draws the placeholders in light colours (the call-to-action backdrop C01 stays dark), version 6 hides the live demo sections (the owner's request, December 2026; nothing is deleted), version 7 has no content step: it clears each user's saved dashboard language once, so the dashboard opens in English. Steps only fill empty fields and change a seeded title only if it is still unchanged; every upgrade redraws images flagged `isPlaceholder`, and a redrawn file always gets a new name (Payload never overwrites one), so no cache shows the old picture. Never make it overwrite editor content or bring back a section an editor deleted. Bump `CONTENT_VERSION` and add a new gated step for future content changes.
- **Collections**: `services`, `sectors`, `use-cases`, `faqs` (each with `order` + `published`), `pages` (About, Privacy… at `/ar/<slug>`), `media` (localized alt text, `isPlaceholder` flag, read-only `slot` code, `card`/`wide` sizes), `videos` (the service videos: MP4 or WebM, the type checked inside the file; each names its service and language; see Production checklist for how they reach Blob), `leads` (contact form submissions; admin-only access), `users`. Uploading a file into a placeholder unticks `isPlaceholder` (hook in `src/collections/Media.ts`); the seed and the upgrade pass `context: { placeholder: true }` to keep it ticked.
- **Service pages**: every service has a card and its own page at `/ar/services/<slug>` (`src/app/(frontend)/[locale]/services/[slug]/page.tsx`): hero with the highlights floating round the main picture, outcome, "What you get", steps, examples by sector, FAQ, related services and a contact form with the service filled in; gallery pictures sit after "What you get" (the first) and after the examples (the rest). It adds Service, BreadcrumbList and FAQPage JSON-LD. A service can have a video in each language. Each video names its service and language (`service` and `language` in `videos`; a new one takes the place of the service's old one in that language, and the old one stays in the list without a service: `oneVideoPerLanguage`), and the service's Video tab lists its videos (the join field `video.files`, whose Add new fills in the service) beside an optional cover picture and text. A new video needs its service, and a video with a service needs its language (`validateVideoService`, `validateVideoLanguage`); with a new file attached, the Save button (`VideoSaveButton`) checks both before the file is sent, since Payload checks only once the browser has sent the whole file to Blob. Content › Videos shows each video's service, written on the server (`VideoServiceCell`: Payload's own column showed "<No Service>" until the browser had loaded) and "No service: not shown on the site" for the others; bulk upload is off there. The page shows the one in its own language in a dark band after the hero, or the other one with a note saying its language (`videoFor` in `src/lib/video.ts`). The player (`VideoPlayer`) downloads nothing before play, starts inside the visitor's press so phones play it with sound, and ends on "Watch again" and "Request this service"; the hero's second button becomes "Watch the video" (it scrolls to the player and starts it), the service's cards get a "Video" badge, and the page adds VideoObject JSON-LD. The edit view has four tabs (Card, Service page, Video, Search engines); the slug is required and unique (`validateSlugPresent`, tidied by `formatSlug`). `/ar/services` (`services/page.tsx`) lists them all; its title, intro, picture and extra sections come from the Pages document with the slug `services` (seeded with "Show in footer" off). Links go through `servicesPath`/`servicePath` in `src/lib/links.ts`.
- Section blocks for services/sectors/use cases/FAQs pull the published items from their collection, sorted by `order` (`limit: 0` = all).
- Frontend renders blocks in `src/components/sections/RenderSections.tsx`. Adding a block = schema in `src/blocks` (wrapped in `section()`, with its anchor and "Add section" group), component in `src/components/sections` (wrap it in `<Section>`), a case in `RenderSections`, then `pnpm generate:types` and a Postgres migration (`pnpm migrate:create`, see the production checklist).
- Pages render at request time (`dynamic = 'force-dynamic'`), so dashboard edits show on the next page load.
- Saving checks links (`#section`, `/page` or a full URL; no `javascript:`), section anchors, page slugs (tidied to `about-us` style), social URLs and the WhatsApp number, with messages in the dashboard's language (`src/fields/validate.ts`). Internal links in rich text can only point at pages.
- SEO: each page sets its own canonical and hreflang links (`src/lib/seo.ts`). `/robots.txt` and `/sitemap.xml` come from `src/app/robots.ts` and `src/app/sitemap.ts` and use `NEXT_PUBLIC_SERVER_URL`; the sitemap lists the services page and every published service.

## Live demo

The demo is hidden for now (December 2026, the owner's request): content version 6 ticked "Hide this section" on it, and the seed adds it hidden. To bring it back, untick that switch on the homepage; its menu link, buttons, footer link and announcement bar come back with it.

`liveDemo` is a scripted, no-AI demo: answers, keywords and sources are entered in the dashboard and matched in the browser (`DemoChat.tsx`, with light Arabic normalisation). It must stay labelled as a demo for a fictional company. To connect a real assistant later (e.g. SupportFlow AI), call an API from `DemoChat` and keep the same UI.

## Contact form

`src/app/(frontend)/[locale]/actions.ts` is a server action: validates input, drops bots via a hidden honeypot field, then creates a `lead` with `overrideAccess`. The public REST API cannot read or write leads. No email is sent yet (no email adapter configured).

On an error the action sends back what the visitor typed, so the form keeps it, and focus moves to the first wrong field. Each IP can send 5 messages per 10 minutes (`src/lib/rateLimit.ts`). The count is kept in memory per server instance, so on Vercel it is a soft limit; move it to a shared store (e.g. Upstash Redis) if the form gets real abuse.

## Content rules (from the website plan)

- No client logos, testimonials, accuracy percentages or invented numbers until there are real clients.
- No prices on the site.
- Images: every picture is made with AI, people included. The owner decided this in December 2026, in place of the earlier rule (real photos for people, real screenshots for the use cases). Pictures of people show Saudi men and women at work in bright, modern places; 3D renders cover the service cards, one wide picture on each service page and the call-to-action backdrop. No text in pictures. The prompts and the full rules are in `docs/image-prompts.md`.
- No AI picture stands for a real, named person. The site labels `F01` as the founder's photo, so it is a consultation scene, not an AI portrait: use a real photo of the founder when there is one. No AI clients or testimonials either. Upload pictures in the dashboard; don't add them to the repository.
- Manhal screenshots: use dummy data and don't name the client without permission.
- Every image needs alt text in both languages.
- Seeded images are placeholders: abstract drawings in the palette (`src/seed/placeholders.ts`, light colours; `paletteFor` keeps the call-to-action backdrop dark) with `isPlaceholder` ticked and a "Placeholder image" badge that shows their code (`slot`: H01, S01-A, T01…). `docs/image-prompts.md` gives every code a ready AI prompt and its size (and alt text for pictures of people): keep it in step when you add a placeholder. Replace them in Pictures (الصور, the `media` collection, sortable by code); the welcome panel counts the ones left.

## Production checklist

On Vercel the `vercel-build` script runs instead of `build` (`scripts/vercel-build.mjs`): it checks `DATABASE_URL` is Postgres, runs `payload migrate`, seeds only if the site is empty, then `next build`.

1. Database: Vercel project > Storage > Create Database > Neon (Free), connected to the project. It sets `DATABASE_URL`.
2. Images: a Vercel Blob store connected to the project sets `BLOB_READ_WRITE_TOKEN`; uploads then go to Blob (`@payloadcms/storage-vercel-blob`). Without the token they stay in `./media` (local dev). Videos go to Blob from the browser itself (`clientUploads` on a second storage plugin), because a request to the site on Vercel can carry only 4.5 MB; Payload then reads each file once to check its type, and the site plays it from Blob's own address. Payload 3.97 stores a browser upload whose file name is already taken under one name and saves it under another (`intro.mp4` and `intro-1.mp4`), so `freeClientUploadNames` (`src/lib/clientUploads.ts`) gives each one a free name before it starts. On the Hobby plan (December 2026) Blob includes 1 GB of storage and 10 GB of transfer a month for pictures and videos together, and going over blocks the store for 30 days instead of billing it, so the Video tab asks for videos under 30 MB.
3. Env vars: `PAYLOAD_SECRET` (long random string) is optional on Postgres: without it the secret is derived from `DATABASE_URL` (changing the DB password then signs admins out). `NEXT_PUBLIC_SERVER_URL` once the real domain is known.
4. Schema changes: after editing collections/globals/blocks, run `DATABASE_URL=postgresql://u:p@localhost/x BLOB_READ_WRITE_TOKEN=vercel_blob_rw_x_y pnpm migrate:create <name>` (works offline; the dummy Blob token makes the migration include the Blob storage column) and commit `src/migrations`. The token also adds `_objectKey` to `src/payload-types.ts`: run `pnpm generate:types` again without it afterwards. Payload runs each migration in one transaction, and Postgres refuses an enum value added in the same transaction (`ALTER TYPE … ADD VALUE` followed by a `SET DEFAULT` to it fails with "unsafe use of new value"): when a new select option is also the default, recreate the enum type instead, as `src/migrations/20261219_223453_service_pages.ts` does.
5. Fill Site settings: email, WhatsApp number, social links. Replace placeholder images. Review the privacy policy draft.

## Don'ts

- Don't commit `.env`, `*.db` or `media/`.
- Don't hardcode visible copy in components: add a field in Payload instead. The only fixed strings are screen-reader labels and fallbacks in `src/lib/i18n.ts`.
- Don't use colours outside the palette above (the one exception is `--error` for form errors).
