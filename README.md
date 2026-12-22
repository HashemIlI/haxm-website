# HAXM.AI — Brand Kit

**Intelligence Built for Business · ذكاء مصمَّم للأعمال**

Final logo: the square-Kufi wordmark (B+) with the X and its square core.

## Name

- English: **HAXM.AI** — always written in full, with the `.AI`
- Arabic: **هاكزم** — use this spelling everywhere the name is typed as text (commercial register, contracts, invoices, emails, the website). In the Arabic logo the X takes the place of «كز».

## What's inside

| Folder | What it holds | Use it for |
|---|---|---|
| `website-public/` | Favicons, manifest, OG image and the main logo SVGs, already named for the web | Copy straight into your Next.js `public/` folder |
| `svg/` | Every logo as a vector | The website (crisp at any size) and print |
| `png/` | The same logos as transparent PNGs, in 3–4 sizes each | Places that won't take SVG (slides, Word, social posts) |
| `favicon/` | `favicon.ico`, `favicon.svg`, PNG icons, `apple-touch-icon.png`, `site.webmanifest` | The browser tab and phone home-screen icon |
| `social/` | Open Graph image, LinkedIn cover, profile avatar | Link previews and social profiles |
| `animated/` | The logo animation as SVG (loops, respects reduced-motion) | Website hero, loading screen, intro |

### Logo versions

- `haxm-logo-en-*` — HAXM.AI
- `haxm-logo-ar-*` — هاكزم
- `haxm-logo-stacked-*` — English over Arabic
- `haxm-logo-horizontal-*` — English | Arabic, side by side
- `haxm-mark-*` — the X on its own
- `haxm-app-icon-*` — the X on a rounded tile (dark, mint, light)

Each comes in four colourways:

- `on-dark` — light letters, for dark backgrounds (the main version)
- `on-light` — dark letters, for light backgrounds
- `black` / `white` — one colour, for stamps, embossing or photos

## Colours

| Name | Hex | Role |
|---|---|---|
| Graphite | `#101316` | Main background, dark text |
| Graphite 2 | `#1B2026` | Cards and tiles on graphite |
| Cloud | `#ECEFF2` | Letters on dark, light background |
| Mint | `#2FD3A1` | The X and the dot, on dark backgrounds |
| Mint Dark | `#0E9F72` | The X and the dot, on light backgrounds |
| Muted | `#8A939E` | Taglines and secondary text on dark |

## Fonts (for text around the logo)

The logo itself is drawn as shapes and needs no font.

- **Readex Pro** (Google Fonts) — English and Arabic body text, buttons, the English tagline (uppercase, wide letter-spacing)
- **Reem Kufi** (Google Fonts) — the Arabic tagline and Arabic headings

## Rules

- Keep clear space around the logo equal to the height of the X.
- Don't recolour the letters or the X outside the colourways above, stretch the logo, or add effects.
- Smallest sizes: wordmark 96 px wide, mark 16 px.

## Website setup (Next.js)

Copy everything in `website-public/` into `public/`, then in `app/layout.tsx`:

```tsx
export const metadata = {
  title: "HAXM.AI — Intelligence Built for Business",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: { images: ["/og-image.png"] },
};
```

For the logo in the header:

```tsx
<img src="/haxm-logo-en-on-dark.svg" alt="HAXM.AI" height={28} />
```

---

## The website

This repo also holds the HAXM.AI website (Next.js + Payload CMS, Arabic-first). How to run it, the content model and the identity rules for code are in [`CLAUDE.md`](CLAUDE.md).

```bash
pnpm install
cp .env.example .env   # set PAYLOAD_SECRET
pnpm seed              # first content + placeholder images
pnpm dev               # http://localhost:3000  ·  dashboard: /admin
```
