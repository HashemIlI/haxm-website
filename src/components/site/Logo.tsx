/* eslint-disable @next/next/no-img-element */
import React from 'react'

import type { Locale } from '@/lib/i18n'
import { asMedia, toLocalMediaUrl } from '@/lib/media'
import type { Media } from '@/payload-types'

/**
 * Brand-kit logo in the colourway for its background: dark letters ("on-light") in the light header,
 * light letters ("on-dark") in the dark footer. Sizes respect the kit's minimum (wordmark >= 96px wide):
 * EN logo is 65x10 units, AR logo 38.9x14 units. A logo uploaded in Site settings replaces both.
 */
export const Logo = ({
  locale,
  override,
  height,
  on = 'light',
}: {
  locale: Locale
  override?: number | Media | null
  height?: number
  /** The background the logo sits on. */
  on?: 'light' | 'dark'
}) => {
  const custom = asMedia(override)
  if (custom?.url) {
    const h = height ?? 32
    const w = custom.width && custom.height ? Math.round((h * custom.width) / custom.height) : undefined
    return <img src={toLocalMediaUrl(custom.url)} alt={custom.alt || 'HAXM.AI'} className="logo" width={w} height={h} style={{ height: h }} />
  }
  if (locale === 'ar') {
    const h = height ?? 36
    return <img src={`/haxm-logo-ar-on-${on}.svg`} alt="هاكزم HAXM.AI" className="logo" width={Math.round((h * 38.9) / 14)} height={h} />
  }
  const h = height ?? 24
  return <img src={`/haxm-logo-en-on-${on}.svg`} alt="HAXM.AI" className="logo" width={Math.round((h * 65) / 10)} height={h} />
}
