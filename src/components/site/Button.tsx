import { ArrowRight } from 'lucide-react'
import React from 'react'

import type { Locale } from '@/lib/i18n'

import { SmartLink } from './SmartLink'

type Props = {
  link?: { label?: string | null; href?: string | null } | null
  locale: Locale
  variant?: 'primary' | 'line' | 'dark' | 'text'
  size?: 'sm' | 'md'
  arrow?: boolean
}

/** A button set in the dashboard: shown only when it has a label. */
export const Button = ({ link, locale, variant = 'primary', size = 'md', arrow = true }: Props) => {
  if (!link?.label) return null
  return (
    <SmartLink href={link.href} locale={locale} className={`btn btn--${variant} ${size === 'sm' ? 'btn--sm' : ''}`}>
      <span>{link.label}</span>
      {arrow ? <ArrowRight size={18} strokeWidth={1.75} className="btn__arrow flip-rtl" aria-hidden="true" /> : null}
    </SmartLink>
  )
}
