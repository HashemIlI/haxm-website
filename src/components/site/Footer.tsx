import Link from 'next/link'
import React from 'react'

import type { Locale, UiStrings } from '@/lib/i18n'
import { phoneText, telHref } from '@/lib/phone'
import { socialLabel } from '@/lib/social'
import type { Page, SiteSetting } from '@/payload-types'

import { Logo } from './Logo'
import { SmartLink } from './SmartLink'

export const Footer = ({ locale, t, settings, pages }: { locale: Locale; t: UiStrings; settings: SiteSetting; pages: Page[] }) => {
  const year = new Date().getFullYear()
  // A column whose links all point at hidden sections has nothing left to show.
  const columns = (settings.footerColumns ?? []).filter((col) => col.links?.length)
  const showPages = settings.showPagesInFooter !== false && pages.length > 0
  const tel = telHref(settings.phone)
  const hasContact = Boolean(settings.email || tel || settings.location || settings.socialLinks?.length)
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href={`/${locale}`} className="site-footer__logo">
              <Logo locale={locale} override={settings.logoOverride} on="dark" />
            </Link>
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
                  {settings.phone && tel ? (
                    <li>
                      <a href={tel} dir="ltr">
                        {phoneText(settings.phone)}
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
        {/* The closing line is the tagline, set as the brand kit sets it (see .site-footer__sign). */}
        {settings.tagline ? <p className="site-footer__sign">{settings.tagline}</p> : null}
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
