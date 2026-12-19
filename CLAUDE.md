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
pnpm dev                    # http://localhost:3000 → redirects to /ar
```

Open `http://localhost:3000/admin` and create the first admin user (Payload asks on first visit).
`pnpm seed` stops if the site already has content (homepage sections, services, sectors, use cases, FAQs or the about/privacy pages), so it never duplicates anything.
`pnpm seed:force` deletes **all** services, sectors, use cases and FAQs, the about/privacy pages and the placeholder images, seeds them again and rewrites the homepage and site-settings text. It keeps the email, WhatsApp number and social links, and never touches users or leads.

Other scripts: `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm generate:types` (after changing any collection, global or block), `pnpm generate:importmap` (after adding admin components).

## Identity rules (from the brand kit)

| Token | Hex | Use |
|---|---|---|
| Graphite | `#101316` | Page background |
| Graphite 2 | `#1B2026` | Cards and tiles |
| Cloud | `#ECEFF2` | Text on dark |
| Mint | `#2FD3A1` | Accents only: main button, the X, the one number that matters |
| Mint Dark | `#0E9F72` | Mint on light backgrounds (never plain Mint on light) |
| Muted | `#8A939E` | Secondary text |

The only colour outside this palette is `--error` (`#F2777A`), for form errors, which must not look like Mint. Other shades are palette colours with transparency or a `color-mix()` of two palette colours (`--line`, `--surface-2`, `--ring`): never a new hex value, black or white.

- **Dark site.** Every section is dark unless an editor picks otherwise: "Automatic" alternates Graphite and a slightly lighter Graphite band (see Design system). The owner asked for no white sections. Light (Cloud) and Mint stay available as a deliberate choice per section: on them text is Graphite; on Cloud, Mint Dark is only for shapes and icons (as text it is 2.9:1, too faint), the main button is Graphite and highlighted words get a Mint Dark marker instead of mint letters.
- **Fonts:** Readex Pro for body (Arabic and English), Reem Kufi for Arabic headings. Loaded with `next/font/google` in `src/app/(frontend)/[locale]/layout.tsx`.
- **Logos:** use the kit SVGs in `public/` as they are. Never recolour, stretch or add effects, and don't fade, crop, rotate or tile the logo or app icon as a background or watermark (the footer ends with the tagline as a sign-off instead).
  - English pages: `/haxm-logo-en-on-dark.svg`; Arabic pages: `/haxm-logo-ar-on-dark.svg`.
  - Animated logo (hero only): `/haxm-logo-animated-en-on-dark.svg`, `/brand/haxm-logo-animated-ar-on-dark.svg`; on a light or mint hero, `/brand/haxm-logo-animated-{en,ar}-on-light.svg`. They respect `prefers-reduced-motion`.
  - Minimum sizes: wordmark 96 px wide, mark 16 px. EN logo is 65×10 units, AR logo 38.9×14, so the AR logo needs ≥ 35 px height to reach 96 px. Header uses 24 px (EN) and 36 px (AR).
  - Clear space around the logo = height of the X (`--logo-clear` in CSS).
- Favicons, manifest and OG image come from `website-public/` (copied into `public/`).

## Arabic, English and RTL

- Locales: `ar` (default, RTL) and `en`. URLs: `/ar/...` and `/en/...`; `/` redirects to `/ar`, and a URL without a language (`/about`) redirects to `/ar/about`.
- Unknown URLs get the bilingual 404 (`NotFoundContent`): inside the site layout via `[locale]/not-found.tsx`, and for paths that match no route via `src/app/global-not-found.tsx` (Next.js `experimental.globalNotFound`). The `[locale]` layout must not call `notFound()` itself: from a root layout Next.js can only show its plain default 404.
- `<html lang dir>` is set per locale in the `[locale]` layout. Use CSS logical properties (`margin-inline-start`, `inset-inline-end`, …) so layouts flip by themselves. Don't flip the logo, the X, numbers or charts.
- Use Western digits in both languages. Product names stay in English with a short Arabic explanation.
- The language switch shows the other language in its own script (English / العربية).
- **Write Arabic first**, not as a late translation.

## Content model (everything is editable in `/admin`)

Every text field is `localized` (Arabic + English, switch language at the top of the admin).

The dashboard itself is in Arabic and English too. Field names come from the dictionary in `src/fields/adminLabels.ts` (a Payload plugin, by field name) unless a field sets its own `label`. Write every `admin.description` as `{ en, ar }`, and give each new interface text a name in `uiLabels` (`src/globals/SiteSettings.ts`; the typecheck asks for it). Don't add a field the site doesn't use.

The dashboard is meant for a non-developer, so keep it simple:
- The dashboard opens with a welcome panel (`src/components/admin/Welcome.tsx`): big links to the homepage, settings, pages, lists, pictures (with the count of placeholders left) and client messages. Texts of the admin's own panels live in `src/fields/adminTexts.ts`.
- Every section block is built with `section()` in `src/blocks/index.ts`: "Hide this section" on top, then the content, then background and anchor folded in "Background and link (optional)". Its row label (`SectionRowLabel`) shows the number, type and title as typed, and "Hidden". Long blocks use tabs (hero, live demo); optional texts go in a collapsed panel (contact form texts). Sections that list a collection show a link to it (`ListLink`). Tabs, rows and collapsibles don't change the database.
- Live preview (`admin.livePreview` in `src/payload.config.ts`) shows the site beside the homepage, site settings and pages; `LivePreviewRefresh` in the `[locale]` layout reloads it on every save.

- **Globals**
  - `homepage` → `sections` (blocks, drag to reorder, "Hide this section" and a background choice per block) + SEO, in two tabs.
    Blocks (`src/blocks/index.ts`, `homepageBlocks`): hero, logoStrip, problem, stats, services, liveDemo, howWeWork, sectors, useCases, whyUs, trust, featureGrid, imageText, testimonials, richText, faq, cta, contact. The same list is available on every page (`pages.sections`).
  - `site-settings` → names, tagline, optional logo override, announcement bar, nav links, header button, email, WhatsApp number/message, floating WhatsApp switch, location, social links, footer text, footer link columns, bottom links, default SEO, and **Interface texts** (`uiTexts`: every fixed string in `src/lib/i18n.ts`, empty = default; read through `getUi(locale)`).
- **Design system (second design, Dec 2026)**: every section is wrapped in `<Section>` (`src/components/sections/Section.tsx`) with a theme: `dark`, `raised`, `light` or `accent`. "Automatic" (`theme: 'auto'`) alternates `dark` and `raised` (the lighter Graphite band, not offered in the dashboard) down the page (`resolveThemes` in `RenderSections.tsx`); hero is dark, logoStrip/stats follow the section before, and the final call to action gets a mint glow. Use `isDarkTheme()` where a component needs to know it sits on dark. Styles only use the palette variables set by `.theme-*` in `styles.css`. Titles support `[square brackets]` to highlight words (`Highlight`: mint letters on dark, a Mint Dark marker on light). Scroll reveals use CSS `animation-timeline: view()` (class `reveal`), so no script; everything respects `prefers-reduced-motion`.
- **Content upgrades**: `src/seed/upgrade.ts` runs on every Vercel build after the seed. While `site-settings.contentVersion` < `CONTENT_VERSION` (`src/seed/v2.ts`) it runs each version's step once (`if (version < n)`): version 2 adds the second-design sections and fills empty fields, version 3 puts a placeholder people photo in a hero that has none. Steps only fill empty fields and change a seeded title only if it is still unchanged; every upgrade redraws images flagged `isPlaceholder`. Never make it overwrite editor content or bring back a section an editor deleted. Bump `CONTENT_VERSION` and add a new gated step for future content changes.
- **Collections**: `services`, `sectors`, `use-cases`, `faqs` (each with `order` + `published`), `pages` (About, Privacy… at `/ar/<slug>`), `media` (localized alt text, `isPlaceholder` flag, `card`/`wide` sizes), `leads` (contact form submissions; admin-only access), `users`.
- Section blocks for services/sectors/use cases/FAQs pull the published items from their collection, sorted by `order` (`limit: 0` = all).
- Frontend renders blocks in `src/components/sections/RenderSections.tsx`. Adding a block = schema in `src/blocks` (wrapped in `section()`, with its anchor and "Add section" group), component in `src/components/sections` (wrap it in `<Section>`), a case in `RenderSections`, then `pnpm generate:types` and a Postgres migration (`pnpm migrate:create`, see the production checklist).
- Pages render at request time (`dynamic = 'force-dynamic'`), so dashboard edits show on the next page load.
- Saving checks links (`#section`, `/page` or a full URL; no `javascript:`), section anchors, page slugs (tidied to `about-us` style), social URLs and the WhatsApp number, with messages in the dashboard's language (`src/fields/validate.ts`). Internal links in rich text can only point at pages.
- SEO: each page sets its own canonical and hreflang links (`src/lib/seo.ts`). `/robots.txt` and `/sitemap.xml` come from `src/app/robots.ts` and `src/app/sitemap.ts` and use `NEXT_PUBLIC_SERVER_URL`.

## Live demo

`liveDemo` is a scripted, no-AI demo: answers, keywords and sources are entered in the dashboard and matched in the browser (`DemoChat.tsx`, with light Arabic normalisation). It must stay labelled as a demo for a fictional company. To connect a real assistant later (e.g. SupportFlow AI), call an API from `DemoChat` and keep the same UI.

## Contact form

`src/app/(frontend)/[locale]/actions.ts` is a server action: validates input, drops bots via a hidden honeypot field, then creates a `lead` with `overrideAccess`. The public REST API cannot read or write leads. No email is sent yet (no email adapter configured).

On an error the action sends back what the visitor typed, so the form keeps it, and focus moves to the first wrong field. Each IP can send 5 messages per 10 minutes (`src/lib/rateLimit.ts`). The count is kept in memory per server instance, so on Vercel it is a soft limit; move it to a shared store (e.g. Upstash Redis) if the form gets real abuse.

## Content rules (from the website plan)

- No client logos, testimonials, accuracy percentages or invented numbers until there are real clients.
- No prices on the site.
- Images: real screenshots of HAXM.AI work (with fake data), sector photos tinted to the palette, the founder's real photo. AI-generated images only for abstract backgrounds, never people or offices.
- Photos of people (the hero photo behind the assistant window, the founder photo, sector tiles): real photos only, the team's own or stock photos whose licence allows commercial use and covers the people shown (model release). Don't add third-party photos to the repository.
- Manhal screenshots: use dummy data and don't name the client without permission.
- Every image needs alt text in both languages.
- Seeded images are placeholders (dashed mint border, "PLACEHOLDER" text, `isPlaceholder` ticked). Replace them in Pictures (الصور, the `media` collection); the welcome panel counts the ones left.

## Production checklist

On Vercel the `vercel-build` script runs instead of `build` (`scripts/vercel-build.mjs`): it checks `DATABASE_URL` is Postgres, runs `payload migrate`, seeds only if the site is empty, then `next build`.

1. Database: Vercel project > Storage > Create Database > Neon (Free), connected to the project. It sets `DATABASE_URL`.
2. Images: a Vercel Blob store connected to the project sets `BLOB_READ_WRITE_TOKEN`; uploads then go to Blob (`@payloadcms/storage-vercel-blob`). Without the token they stay in `./media` (local dev).
3. Env vars: `PAYLOAD_SECRET` (long random string) is optional on Postgres: without it the secret is derived from `DATABASE_URL` (changing the DB password then signs admins out). `NEXT_PUBLIC_SERVER_URL` once the real domain is known.
4. Schema changes: after editing collections/globals/blocks, run `DATABASE_URL=postgresql://u:p@localhost/x BLOB_READ_WRITE_TOKEN=vercel_blob_rw_x_y pnpm migrate:create <name>` (works offline; the dummy Blob token makes the migration include the Blob storage column) and commit `src/migrations`. The token also adds `_objectKey` to `src/payload-types.ts`: run `pnpm generate:types` again without it afterwards.
5. Fill Site settings: email, WhatsApp number, social links. Replace placeholder images. Review the privacy policy draft.

## Don'ts

- Don't commit `.env`, `*.db` or `media/`.
- Don't hardcode visible copy in components: add a field in Payload instead. The only fixed strings are screen-reader labels and fallbacks in `src/lib/i18n.ts`.
- Don't use colours outside the palette above (the one exception is `--error` for form errors).
