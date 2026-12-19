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
- Plain CSS with custom properties and logical properties (`src/app/(frontend)/styles.css`). No Tailwind.
- Icons: `lucide-react`, thin stroke, one colour. The list lives in `src/fields/icon.ts` and `src/components/site/Icon.tsx` (keep both in sync).

## Run it locally

```bash
pnpm install
cp .env.example .env        # then set PAYLOAD_SECRET (openssl rand -hex 32)
pnpm seed                   # first content + placeholder images (only if the homepage is empty)
pnpm dev                    # http://localhost:3000 → redirects to /ar
```

Open `http://localhost:3000/admin` and create the first admin user (Payload asks on first visit).
`pnpm seed:force` wipes the seeded content (services, sectors, use cases, FAQs, about/privacy pages, placeholder images) and seeds again. It never touches users or leads.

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

- **Dark-first.** The site has no light theme.
- **Fonts:** Readex Pro for body (Arabic and English), Reem Kufi for Arabic headings. Loaded with `next/font/google` in `src/app/(frontend)/[locale]/layout.tsx`.
- **Logos:** use the kit SVGs in `public/` as they are. Never recolour, stretch or add effects.
  - English pages: `/haxm-logo-en-on-dark.svg`; Arabic pages: `/haxm-logo-ar-on-dark.svg`.
  - Animated logo (hero only): `/haxm-logo-animated-en-on-dark.svg`, `/brand/haxm-logo-animated-ar-on-dark.svg`. They respect `prefers-reduced-motion`.
  - Minimum sizes: wordmark 96 px wide, mark 16 px. EN logo is 65×10 units, AR logo 38.9×14, so the AR logo needs ≥ 35 px height to reach 96 px. Header uses 24 px (EN) and 36 px (AR).
  - Clear space around the logo = height of the X (`--logo-clear` in CSS).
- Favicons, manifest and OG image come from `website-public/` (copied into `public/`).

## Arabic, English and RTL

- Locales: `ar` (default, RTL) and `en`. URLs: `/ar/...` and `/en/...`; `/` redirects to `/ar`.
- `<html lang dir>` is set per locale in the `[locale]` layout. Use CSS logical properties (`margin-inline-start`, `inset-inline-end`, …) so layouts flip by themselves. Don't flip the logo, the X, numbers or charts.
- Use Western digits in both languages. Product names stay in English with a short Arabic explanation.
- The language switch shows the other language in its own script (English / العربية).
- **Write Arabic first**, not as a late translation.

## Content model (everything is editable in `/admin`)

Every text field is `localized` (Arabic + English, switch language at the top of the admin).

- **Globals**
  - `homepage` → `sections` (blocks, drag to reorder, "Hide this section" per block) + SEO.
    Blocks (`src/blocks/index.ts`): hero, problem, services, liveDemo, howWeWork, sectors, useCases, whyUs, trust, faq, cta, contact.
  - `site-settings` → names, tagline, optional logo override, nav links, header button, email, WhatsApp number/message, floating WhatsApp switch, location, social links, footer, default SEO.
- **Collections**: `services`, `sectors`, `use-cases`, `faqs` (each with `order` + `published`), `pages` (About, Privacy… at `/ar/<slug>`), `media` (localized alt text, `isPlaceholder` flag, `card`/`wide` sizes), `leads` (contact form submissions; admin-only access), `users`.
- Section blocks for services/sectors/use cases/FAQs pull the published items from their collection, sorted by `order` (`limit: 0` = all).
- Frontend renders blocks in `src/components/sections/RenderSections.tsx`. Adding a block = schema in `src/blocks`, component in `src/components/sections`, a case in `RenderSections`, then `pnpm generate:types`.
- Pages render at request time (`dynamic = 'force-dynamic'`), so dashboard edits show on the next page load.

## Live demo

`liveDemo` is a scripted, no-AI demo: answers, keywords and sources are entered in the dashboard and matched in the browser (`DemoChat.tsx`, with light Arabic normalisation). It must stay labelled as a demo for a fictional company. To connect a real assistant later (e.g. SupportFlow AI), call an API from `DemoChat` and keep the same UI.

## Contact form

`src/app/(frontend)/[locale]/actions.ts` is a server action: validates input, drops bots via a hidden honeypot field, then creates a `lead` with `overrideAccess`. The public REST API cannot read or write leads. No email is sent yet (no email adapter configured).

## Content rules (from the website plan)

- No client logos, testimonials, accuracy percentages or invented numbers until there are real clients.
- No prices on the site.
- Images: real screenshots of HAXM.AI work (with fake data), sector photos tinted to the palette, the founder's real photo. AI-generated images only for abstract backgrounds, never people or offices.
- Manhal screenshots: use dummy data and don't name the client without permission.
- Every image needs alt text in both languages.
- Seeded images are placeholders (dashed mint border, "PLACEHOLDER" text, `isPlaceholder` ticked). Replace them in Media.

## Production checklist

1. Hosted Postgres (e.g. Neon) → `DATABASE_URL=postgresql://…`.
2. Image storage: local `media/` uploads don't persist on Vercel. Add `@payloadcms/storage-vercel-blob` (or S3) before going live.
3. Set `PAYLOAD_SECRET` and `NEXT_PUBLIC_SERVER_URL` in Vercel env vars.
4. Deploy on Vercel, then run `pnpm seed` once against the production database (or enter content by hand).
5. Fill Site settings: email, WhatsApp number, social links. Replace placeholder images. Review the privacy policy draft.
6. For Postgres in production, generate migrations (`pnpm payload migrate:create`) instead of relying on dev schema push.

## Don'ts

- Don't commit `.env`, `*.db` or `media/`.
- Don't hardcode visible copy in components: add a field in Payload instead. The only fixed strings are screen-reader labels and fallbacks in `src/lib/i18n.ts`.
- Don't use colours outside the palette above.
