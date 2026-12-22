import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { LinkFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { ar } from '@payloadcms/translations/languages/ar'
import { en } from '@payloadcms/translations/languages/en'
import { createHash } from 'crypto'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { FAQs } from './collections/FAQs'
import { Leads } from './collections/Leads'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Sectors } from './collections/Sectors'
import { Services } from './collections/Services'
import { UseCases } from './collections/UseCases'
import { Users } from './collections/Users'
import { Videos } from './collections/Videos'
import { adminLabels } from './fields/adminLabels'
import { Homepage } from './globals/Homepage'
import { SiteSettings } from './globals/SiteSettings'
import { freeClientUploadNames } from './lib/clientUploads'
import { emailAdapter } from './lib/email'
import { revalidateSite } from './lib/revalidate'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Local dev: SQLite file (no account needed). Production: a Postgres URL (e.g. Neon).
const databaseURL = process.env.DATABASE_URL || 'file:./haxm.db'
const isPostgres = /^postgres(ql)?:\/\//.test(databaseURL)

// The secret signs admin logins. In production it must be set, and not left at the .env.example value.
// Fallback: on a hosted Postgres (e.g. the Neon integration on Vercel), when PAYLOAD_SECRET is not set,
// derive it from DATABASE_URL, which already holds the database password and is never public.
// Trade-off: changing the database password changes the secret, which signs everyone out of /admin.
// Setting PAYLOAD_SECRET later replaces the fallback (and also signs everyone out once).
const derivedSecret = isPostgres ? createHash('sha256').update(`haxm-payload-secret:${databaseURL}`).digest('hex') : undefined
const explicitSecret = process.env.PAYLOAD_SECRET
if (explicitSecret === 'change-me-to-a-long-random-string' && process.env.NODE_ENV === 'production') {
  throw new Error('PAYLOAD_SECRET is still the .env.example value. Set it to a long random string (openssl rand -hex 32), or remove it.')
}
const secret = explicitSecret || derivedSecret
if (process.env.NODE_ENV === 'production' && !secret) {
  throw new Error('PAYLOAD_SECRET is missing. Set it to a long random string (openssl rand -hex 32), or use a Postgres DATABASE_URL.')
}

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    theme: 'dark',
    // Payload's own icon for the account. Its default asks gravatar.com for a picture by the user's email.
    avatar: 'default',
    meta: {
      titleSuffix: ' · HAXM.AI',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }],
      // Payload draws its own share picture at /api/og: anyone could have it write any words beside our icon.
      defaultOGImageType: 'off',
    },
    components: {
      graphics: {
        Logo: '/components/admin/Logo#Logo',
        Icon: '/components/admin/Icon#Icon',
      },
      // Big links to the places editors use most, at the top of the dashboard.
      beforeDashboard: ['/components/admin/Welcome#Welcome'],
      // Payload's own page says "Email sent" even when nothing could be sent.
      views: { forgot: { Component: '/components/admin/ForgotPassword#ForgotPassword' } },
    },
    // The site beside the form while editing; it refreshes on every save (LivePreviewRefresh on the site).
    livePreview: {
      globals: ['homepage', 'site-settings'],
      collections: ['pages', 'services'],
      openByDefault: true,
      url: ({ data, locale, collectionConfig }) => {
        const code = locale?.code === 'ar' ? 'ar' : 'en'
        const slug = typeof data?.slug === 'string' && data.slug ? data.slug : null
        if (collectionConfig?.slug === 'pages') return slug ? `/${code}/${slug}` : null
        if (collectionConfig?.slug === 'services') return slug ? `/${code}/services/${slug}` : null
        return `/${code}`
      },
      breakpoints: [
        { name: 'mobile', label: 'Mobile · جوال', width: 390, height: 844 },
        { name: 'tablet', label: 'Tablet · لوحي', width: 820, height: 1180 },
        { name: 'desktop', label: 'Desktop · سطح المكتب', width: 1440, height: 900 },
      ],
    },
    importMap: { baseDir: path.resolve(dirname) },
  },
  i18n: {
    supportedLanguages: { ar, en },
    fallbackLanguage: 'ar',
  },
  // English first, as on the site (December 2026, the owner's request): the dashboard opens each text in
  // English and lists English before Arabic.
  // No automatic fallback: the dashboard, the API and the seed and upgrade scripts read and write each
  // language's own text. (With it, a script that saves part of a global in one language copies the other
  // language into that language's empty fields.) The site asks for the fallback itself (src/lib/payload.ts):
  // a text left empty in one language shows the other one there instead of nothing.
  localization: {
    locales: [
      { label: 'English', code: 'en' },
      { label: 'العربية', code: 'ar', rtl: true },
    ],
    defaultLocale: 'en',
    fallback: false,
  },
  // The dashboard's side menu follows this order: Site (pages, then the homepage and settings), Content, Inbox, Admin.
  collections: [Pages, Services, Sectors, UseCases, FAQs, Media, Videos, Leads, Users].map((c) =>
    c.slug === 'leads' || c.slug === 'users'
      ? c
      : { ...c, hooks: { ...c.hooks, afterChange: [...(c.hooks?.afterChange ?? []), revalidateSite], afterDelete: [...(c.hooks?.afterDelete ?? []), revalidateSite] } },
  ),
  globals: [Homepage, SiteSettings].map((g) => ({
    ...g,
    hooks: { ...g.hooks, afterChange: [...(g.hooks?.afterChange ?? []), revalidateSite] },
  })),
  // The site and the dashboard use the Local API and REST. GraphQL would only be one more door to guard.
  graphQL: { disable: true },
  editor: lexicalEditor({
    // Internal links may only point at pages, the only documents with their own URL (/ar/<slug>).
    features: ({ defaultFeatures }) =>
      defaultFeatures.map((feature) => (feature.key === 'link' ? LinkFeature({ enabledCollections: ['pages'] }) : feature)),
  }),
  secret: secret || 'dev-only-secret-change-me',
  // Sends the "forgot password" link.
  email: emailAdapter,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: isPostgres
    ? postgresAdapter({
        // Neon's address asks for sslmode=require. The Postgres library treats it as verify-full (the
        // certificate is checked), but it logs a warning at every start, because its next major version
        // will check less. The full name keeps the check, and the warning out of the error log.
        pool: { connectionString: databaseURL.replace(/\bsslmode=require\b/, 'sslmode=verify-full') },
        // Production schema changes go through migrations (src/migrations), run by `pnpm vercel-build`.
        migrationDir: path.resolve(dirname, 'migrations'),
        // Never push the schema to Postgres. Without this, any script run without NODE_ENV=production
        // (the seed and upgrade steps of vercel-build, or `pnpm dev` pointed at the live database) would
        // change the tables directly: on a build server that stops at a data-loss prompt, and elsewhere
        // it marks the database as pushed, so later `payload migrate` runs ask for confirmation.
        push: false,
      })
    : // Local dev uses schema push; keep SQLite apart from the Postgres migrations.
      sqliteAdapter({ client: { url: databaseURL }, migrationDir: path.resolve(dirname, 'migrations-sqlite') }),
  sharp,
  plugins: [
    // Uploads go to Vercel Blob when its token is set (Vercel's disk is not kept between requests).
    // Locally, without the token, uploads stay in ./media.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
    // Videos are far larger than the 4.5 MB a request to the site may carry on Vercel, so the dashboard
    // sends them from the browser straight to Vercel Blob (clientUploads), and the site plays them from
    // Blob's own address, which streams the parts a video player asks for without going through the site.
    // Payload still reads each new file once on the server, to check that it really is a video.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { videos: { prefix: 'videos', disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
      clientUploads: true,
    }),
    // A free file name for each of those uploads, before it starts.
    freeClientUploadNames,
    // Arabic and English names for every field that sets no label of its own.
    adminLabels,
  ],
})
