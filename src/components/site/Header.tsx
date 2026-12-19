'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import { type Locale, ui } from '@/lib/i18n'
import type { Media } from '@/payload-types'

import { LanguageSwitch } from './LanguageSwitch'
import { Logo } from './Logo'
import { SmartLink } from './SmartLink'

type Props = {
  locale: Locale
  logo?: number | Media | null
  links: { label: string; href: string }[]
  cta?: { label?: string | null; href?: string | null } | null
}

export const Header = ({ locale, logo, links, cta }: Props) => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container site-header__inner">
        <Link href={`/${locale}`} className="site-header__brand" onClick={() => setOpen(false)}>
          <Logo locale={locale} override={logo} />
        </Link>
        <nav className="site-nav" aria-label="Main">
          <ul>
            {links.map((l) => (
              <li key={l.href + l.label}>
                <span onClick={() => setOpen(false)}>
                  <SmartLink href={l.href} locale={locale}>
                    {l.label}
                  </SmartLink>
                </span>
              </li>
            ))}
          </ul>
          <div className="site-nav__actions">
            <LanguageSwitch locale={locale} />
            {cta?.label ? (
              <span onClick={() => setOpen(false)}>
                <SmartLink href={cta.href} locale={locale} className="btn btn--primary btn--sm">
                  {cta.label}
                </SmartLink>
              </span>
            ) : null}
          </div>
        </nav>
        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-label={open ? ui[locale].close : ui[locale].menu}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
