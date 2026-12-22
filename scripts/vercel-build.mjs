// Build used on Vercel (Vercel runs the "vercel-build" script instead of "build").
// 1. Checks the database is Postgres (Vercel's disk is not kept, so SQLite can't work there).
// 2. Applies database migrations.
// 3. Seeds the first content only if the site is still empty (never overwrites edits).
// 4. Upgrades content seeded by an older design: adds new sections once and fills
//    only empty fields (never overwrites edits). See src/seed/upgrade.ts.
// 5. Builds Next.js.
import { execSync } from 'node:child_process'

const url = process.env.DATABASE_URL || ''
if (!/^postgres(ql)?:\/\//.test(url)) {
  console.error(
    '\n✖ DATABASE_URL is not a Postgres connection string.\n' +
      '  On Vercel: open the project > Storage > Create Database > Neon (Free), and connect it to this project.\n' +
      '  That adds DATABASE_URL automatically. Then redeploy.\n',
  )
  process.exit(1)
}
if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.warn('\n⚠ BLOB_READ_WRITE_TOKEN is not set: uploaded images will not be kept on Vercel. Connect a Vercel Blob store to the project.\n')
}

const run = (cmd) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, NODE_OPTIONS: '--no-deprecation' } })

run('pnpm payload migrate')
run('pnpm payload run src/seed/index.ts')
run('pnpm payload run src/seed/upgrade.ts')
run('pnpm build')
