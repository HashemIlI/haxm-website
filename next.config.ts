import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  images: {
    // Payload media URLs never carry a query string; `search: ''` refuses any other variant.
    localPatterns: [{ pathname: '/api/media/file/**', search: '' }],
  },
  experimental: {
    // Branded 404 (src/app/global-not-found.tsx) for URLs outside /ar and /en.
    globalNotFound: true,
  },
  // English is the default language (defaultLocale in src/lib/i18n.ts).
  async redirects() {
    return [{ source: '/', destination: '/en', permanent: false }]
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

export default withPayload(nextConfig, { devBundleServerPackages: false })
