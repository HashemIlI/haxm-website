'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

import { type Locale, localeNames, otherLocale, ui } from '@/lib/i18n'

export const LanguageSwitch = ({ locale }: { locale: Locale }) => {
  const pathname = usePathname() || `/${locale}`
  const next = otherLocale(locale)
  const rest = pathname.replace(/^\/(ar|en)(?=\/|$)/, '')
  // The accessible name keeps the visible word ("English") and adds what the link does.
  return (
    <Link href={`/${next}${rest}`} hrefLang={next} className="lang-switch">
      <span className="sr-only">{ui[locale].switchLanguage}: </span>
      <span lang={next}>{localeNames[next]}</span>
    </Link>
  )
}
