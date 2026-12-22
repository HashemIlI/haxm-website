'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

import { type Locale, localeShortNames, locales } from '@/lib/i18n'

const LOCALE_PREFIX = new RegExp(`^/(${locales.join('|')})(?=/|$)`)

/**
 * Both languages side by side (EN | عربي), the current one filled: one tap on the other
 * opens the same page in that language. It stays in the header bar on phones too.
 */
export const LanguageSwitch = ({ locale, label }: { locale: Locale; label: string }) => {
  const pathname = usePathname() || `/${locale}`
  const rest = pathname.replace(LOCALE_PREFIX, '')
  return (
    <div className="lang-switch" role="group" aria-label={label}>
      {locales.map((l) =>
        l === locale ? (
          <span key={l} className="lang-switch__option is-current" lang={l} aria-current="true">
            {localeShortNames[l]}
          </span>
        ) : (
          <Link key={l} href={`/${l}${rest}`} hrefLang={l} lang={l} className="lang-switch__option">
            {localeShortNames[l]}
          </Link>
        ),
      )}
    </div>
  )
}
