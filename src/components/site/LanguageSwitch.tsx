'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

import { type Locale, localeNames, otherLocale, ui } from '@/lib/i18n'

export const LanguageSwitch = ({ locale }: { locale: Locale }) => {
  const pathname = usePathname() || `/${locale}`
  const next = otherLocale(locale)
  const rest = pathname.replace(/^\/(ar|en)(?=\/|$)/, '')
  return (
    <Link href={`/${next}${rest}`} hrefLang={next} lang={next} className="lang-switch" aria-label={ui[locale].switchLanguage}>
      {localeNames[next]}
    </Link>
  )
}
