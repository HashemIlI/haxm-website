/* eslint-disable @next/next/no-img-element */
import React from 'react'

import type { Locale } from '@/lib/i18n'
import { asMedia, toLocalMediaUrl } from '@/lib/media'
import type { Media } from '@/payload-types'

/**
 * Brand-kit logo. Sizes respect the kit's minimum (wordmark >= 96px wide):
 * EN logo is 65x10 units, AR logo 38.9x14 units.
 */
export const Logo = ({ locale, override, height }: { locale: Locale; override?: number | Media | null; height?: number }) => {
  const custom = asMedia(override)
  if (custom?.url) {
    const h = height ?? 32
    const w = custom.width && custom.height ? Math.round((h * custom.width) / custom.height) : undefined
    return <img src={toLocalMediaUrl(custom.url)} alt={custom.alt || 'HAXM.AI'} className="logo" width={w} height={h} style={{ height: h }} />
  }
  if (locale === 'ar') {
    const h = height ?? 36
    return <img src="/haxm-logo-ar-on-dark.svg" alt="هاكزم HAXM.AI" className="logo" width={Math.round((h * 38.9) / 14)} height={h} />
  }
  const h = height ?? 24
  return <img src="/haxm-logo-en-on-dark.svg" alt="HAXM.AI" className="logo" width={Math.round((h * 65) / 10)} height={h} />
}
