'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'

import type { Locale, UiStrings } from '@/lib/i18n'
import type { Media } from '@/payload-types'

import { LanguageSwitch } from './LanguageSwitch'
import { Logo } from './Logo'
import { SmartLink } from './SmartLink'

type Link_ = { label?: string | null; href?: string | null }

type Props = {
  locale: Locale
  t: UiStrings
  logo?: number | Media | null
  links: { label: string; href: string }[]
  cta?: Link_ | null
  announcement?: { enabled?: boolean | null; text?: string | null; linkLabel?: string | null; href?: string | null } | null
}

export const Header = ({ locale, t, logo, links, cta, announcement }: Props) => {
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

  const showBar = Boolean(announcement?.enabled && announcement.text)
  return (
    <>
      {showBar ? (
        <div className="announce">
          <div className="container announce__inner">
            <span className="announce__dot" aria-hidden="true" />
            <p>{announcement?.text}</p>
            {announcement?.linkLabel && announcement.href ? (
              <SmartLink href={announcement.href} locale={locale} className="announce__link">
                {announcement.linkLabel}
                <ArrowRight size={14} className="flip-rtl" aria-hidden="true" />
              </SmartLink>
            ) : null}
          </div>
        </div>
      ) : null}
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
            {cta?.label ? (
              <div className="site-nav__actions">
                <SmartLink href={cta.href} locale={locale} className="btn btn--primary btn--sm" onClick={close}>
                  <span>{cta.label}</span>
                  <ArrowRight size={16} strokeWidth={1.75} className="btn__arrow flip-rtl" aria-hidden="true" />
                </SmartLink>
              </div>
            ) : null}
          </nav>
          {/* Outside the menu, so it stays in the bar on phones: one tap changes the language. */}
          <LanguageSwitch locale={locale} label={t.switchLanguage} />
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
    </>
  )
}
