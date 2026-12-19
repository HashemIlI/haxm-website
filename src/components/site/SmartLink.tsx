import Link from 'next/link'
import React from 'react'

import type { Locale } from '@/lib/i18n'
import { isExternal, localizeHref } from '@/lib/links'

type Props = {
  href?: string | null
  locale: Locale
  className?: string
  children: React.ReactNode
}

export const SmartLink = ({ href, locale, className, children }: Props) => {
  const target = localizeHref(href, locale)
  if (isExternal(target)) {
    return (
      <a href={target} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }
  return (
    <Link href={target} className={className}>
      {children}
    </Link>
  )
}
