import Link from 'next/link'
import React from 'react'

import type { Locale } from '@/lib/i18n'
import type { Page, SiteSetting } from '@/payload-types'

import { Logo } from './Logo'
import { SmartLink } from './SmartLink'

export const Footer = ({ locale, settings, pages }: { locale: Locale; settings: SiteSetting; pages: Page[] }) => {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link href={`/${locale}`} className="site-footer__logo">
            <Logo locale={locale} override={settings.logoOverride} />
          </Link>
          {settings.tagline ? <p className="site-footer__tagline">{settings.tagline}</p> : null}
          {settings.footerText ? <p className="muted">{settings.footerText}</p> : null}
        </div>
        <nav className="site-footer__links" aria-label="Footer">
          <ul>
            {(settings.navLinks ?? []).map((l) => (
              <li key={l.id ?? l.href}>
                <SmartLink href={l.href} locale={locale}>
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </ul>
          <ul>
            {pages.map((p) => (
              <li key={p.id}>
                <Link href={`/${locale}/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-footer__contact">
          {settings.email ? (
            <a href={`mailto:${settings.email}`} dir="ltr">
              {settings.email}
            </a>
          ) : null}
          {settings.location ? <p className="muted">{settings.location}</p> : null}
          {settings.socialLinks?.length ? (
            <ul className="social">
              {settings.socialLinks.map((s) => (
                <li key={s.id ?? s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.platform}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
      <div className="container site-footer__bottom">
        <p className="muted">
          © {year} {settings.copyright || settings.siteName || 'HAXM.AI'}
        </p>
      </div>
    </footer>
  )
}
