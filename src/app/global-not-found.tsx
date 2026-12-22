import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/site/Logo'
import { NotFoundContent } from '@/components/site/NotFoundContent'
import { fontVariables } from '@/lib/fonts'
import { defaultLocale, dirFor } from '@/lib/i18n'

import './(frontend)/styles.css'

export const metadata: Metadata = { title: '404 · HAXM.AI' }
export const viewport: Viewport = { themeColor: '#eceff2', colorScheme: 'light' }

/**
 * 404 for addresses outside /ar and /en (e.g. /about or /foo/bar). The app has two
 * root layouts (site and Payload admin) and the site's lives under [locale], so
 * Next.js would otherwise show its unstyled default page. Enabled by
 * experimental.globalNotFound in next.config.ts.
 */
export default function GlobalNotFound() {
  return (
    <html lang={defaultLocale} dir={dirFor(defaultLocale)} className={fontVariables}>
      <body>
        <header className="site-header">
          <div className="container site-header__inner">
            <Link href={`/${defaultLocale}`} className="site-header__brand">
              <Logo locale={defaultLocale} />
            </Link>
          </div>
        </header>
        <main id="main">
          <NotFoundContent />
        </main>
      </body>
    </html>
  )
}
