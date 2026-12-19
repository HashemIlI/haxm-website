'use client'

import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'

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
  const toggleRef = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape closes the mobile menu and gives focus back to the menu button.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const t = ui[locale]
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container site-header__inner">
        <Link href={`/${locale}`} className="site-header__brand" onClick={close}>
          <Logo locale={locale} override={logo} />
        </Link>
        <nav id="site-nav" className="site-nav" aria-label={t.mainNav}>
          <ul>
            {links.map((l, i) => (
              <li key={`${i}-${l.href}`}>
                <SmartLink href={l.href} locale={locale} onClick={close}>
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </ul>
          <div className="site-nav__actions">
            <LanguageSwitch locale={locale} />
            {cta?.label ? (
              <SmartLink href={cta.href} locale={locale} className="btn btn--primary btn--sm" onClick={close}>
                {cta.label}
              </SmartLink>
            ) : null}
          </div>
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? t.close : t.menu}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
