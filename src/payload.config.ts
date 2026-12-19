import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { ar } from '@payloadcms/translations/languages/ar'
import { en } from '@payloadcms/translations/languages/en'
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
import { Homepage } from './globals/Homepage'
import { SiteSettings } from './globals/SiteSettings'
import { revalidateSite } from './lib/revalidate'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Local dev: SQLite file (no account needed). Production: a Postgres URL (e.g. Neon).
const databaseURL = process.env.DATABASE_URL || 'file:./haxm.db'
const isPostgres = /^postgres(ql)?:\/\//.test(databaseURL)

if (!process.env.PAYLOAD_SECRET && process.env.NODE_ENV === 'production') {
  throw new Error('PAYLOAD_SECRET is missing. Copy .env.example to .env and set it.')
}

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    theme: 'dark',
    meta: {
      titleSuffix: ' · HAXM.AI',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }],
    },
    components: {
      graphics: {
        Logo: '/components/admin/Logo#Logo',
        Icon: '/components/admin/Icon#Icon',
      },
    },
    importMap: { baseDir: path.resolve(dirname) },
  },
  i18n: {
    supportedLanguages: { ar, en },
    fallbackLanguage: 'ar',
  },
  localization: {
    locales: [
      { label: 'العربية', code: 'ar', rtl: true },
      { label: 'English', code: 'en' },
    ],
    defaultLocale: 'ar',
    fallback: true,
  },
  collections: [Services, Sectors, UseCases, FAQs, Pages, Media, Leads, Users].map((c) =>
    c.slug === 'leads' || c.slug === 'users'
      ? c
      : { ...c, hooks: { ...c.hooks, afterChange: [...(c.hooks?.afterChange ?? []), revalidateSite], afterDelete: [...(c.hooks?.afterDelete ?? []), revalidateSite] } },
  ),
  globals: [Homepage, SiteSettings].map((g) => ({
    ...g,
    hooks: { ...g.hooks, afterChange: [...(g.hooks?.afterChange ?? []), revalidateSite] },
  })),
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'dev-only-secret-change-me',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: isPostgres
    ? postgresAdapter({ pool: { connectionString: databaseURL } })
    : sqliteAdapter({ client: { url: databaseURL } }),
  sharp,
  plugins: [],
})
