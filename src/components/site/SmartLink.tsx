import Link from 'next/link'
import React from 'react'

import type { Locale } from '@/lib/i18n'
import { isExternal, isWebUrl, localizeHref } from '@/lib/links'

type Props = {
  href?: string | null
  locale: Locale
  className?: string
  onClick?: () => void
  children: React.ReactNode
}

/** A link entered in the dashboard: internal links get the language prefix, other websites open in a new tab. */
export const SmartLink = ({ href, locale, className, onClick, children }: Props) => {
  const target = localizeHref(href, locale)
  if (isExternal(target)) {
    const newTab = isWebUrl(target) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={target} className={className} onClick={onClick} {...newTab}>
        {children}
      </a>
    )
  }
  return (
    <Link href={target} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
