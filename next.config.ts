import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

/**
 * Sent with every response. Only the site itself may show its pages in a frame (the dashboard's live preview
 * does), so no other website can lay the dashboard under its own buttons.
 */
const securityHeaders = [
  { key: 'Content-Security-Policy', value: "base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'" },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), geolocation=(), microphone=()' },
]

/** An uploaded file opened by its own address may not run anything. A header set here replaces Payload's own for SVG files. */
const uploadedFileHeaders = [
  { key: 'Content-Security-Policy', value: "base-uri 'none'; frame-ancestors 'self'; frame-src 'none'; object-src 'none'; script-src 'none'" },
]

const nextConfig: NextConfig = {
  // No "X-Powered-By: Next.js, Payload" telling every visitor what the site runs on.
  poweredByHeader: false,
  images: {
    // Payload media URLs never carry a query string; `search: ''` refuses any other variant.
    localPatterns: [{ pathname: '/api/media/file/**', search: '' }],
  },
  experimental: {
    // Branded 404 (src/app/global-not-found.tsx) for URLs outside /ar and /en.
    globalNotFound: true,
  },
  async headers() {
    // When two rules set the same header, the last one wins.
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/api/:collection/file/:path*', headers: uploadedFileHeaders },
    ]
  },
  // English is the default language (defaultLocale in src/lib/i18n.ts).
  async redirects() {
    // Permanent, so search engines count links to the bare domain towards the English homepage.
    return [{ source: '/', destination: '/en', permanent: true }]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

const config = withPayload(nextConfig, { devBundleServerPackages: false })

/**
 * Payload asks every visitor's browser whether it prefers light or dark (Critical-CH), which only the dashboard
 * has a use for. Chrome answers by requesting the first page of a visit twice, so the site doesn't ask.
 */
export default {
  ...config,
  headers: async () =>
    (await config.headers!()).map((rule) =>
      rule.headers.some(({ key }) => key === 'Critical-CH') ? { ...rule, source: '/admin/:path*' } : rule,
    ),
} satisfies NextConfig
