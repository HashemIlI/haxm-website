/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import React from 'react'

import type { Locale, UiStrings } from '@/lib/i18n'
import { socialLabel } from '@/lib/social'
import type { Page, SiteSetting } from '@/payload-types'

import { Logo } from './Logo'
import { SmartLink } from './SmartLink'

export const Footer = ({ locale, t, settings, pages }: { locale: Locale; t: UiStrings; settings: SiteSetting; pages: Page[] }) => {
  const year = new Date().getFullYear()
  const columns = settings.footerColumns ?? []
  const showPages = settings.showPagesInFooter !== false && pages.length > 0
  const hasContact = Boolean(settings.email || settings.location || settings.socialLinks?.length)
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href={`/${locale}`} className="site-footer__logo">
              <Logo locale={locale} override={settings.logoOverride} />
            </Link>
            {settings.tagline ? <p className="site-footer__tagline">{settings.tagline}</p> : null}
            {settings.footerText ? <p className="site-footer__text">{settings.footerText}</p> : null}
          </div>
          <nav className="site-footer__cols" aria-label={t.footerNav}>
            {columns.map((col) => (
              <div key={col.id} className="site-footer__col">
                <p className="site-footer__heading">{col.title}</p>
                <ul>
                  {(col.links ?? []).map((l) => (
                    <li key={l.id}>
                      <SmartLink href={l.href} locale={locale}>
                        {l.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {showPages ? (
              <div className="site-footer__col">
                <p className="site-footer__heading">{settings.pagesColumnTitle || t.pagesColumn}</p>
                <ul>
                  {pages.map((p) => (
                    <li key={p.id}>
                      <Link href={`/${locale}/${p.slug}`}>{p.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {hasContact ? (
              <div className="site-footer__col">
                <p className="site-footer__heading">{settings.contactColumnTitle || t.contactColumn}</p>
                <ul>
                  {settings.email ? (
                    <li>
                      <a href={`mailto:${settings.email}`} dir="ltr">
                        {settings.email}
                      </a>
                    </li>
                  ) : null}
                  {settings.location ? <li className="site-footer__muted">{settings.location}</li> : null}
                  {(settings.socialLinks ?? []).map((s, i) => (
                    <li key={s.id ?? `${i}-${s.url}`}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {socialLabel(s.platform)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </nav>
        </div>
        <div className="site-footer__mark" aria-hidden="true">
          <img src={locale === 'ar' ? '/haxm-logo-ar-on-dark.svg' : '/haxm-logo-en-on-dark.svg'} alt="" />
        </div>
        <div className="site-footer__bottom">
          <p>
            © {year} {settings.copyright || settings.siteName || 'HAXM.AI'}
          </p>
          {settings.bottomLinks?.length ? (
            <ul>
              {settings.bottomLinks.map((l) => (
                <li key={l.id}>
                  <SmartLink href={l.href} locale={locale}>
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
