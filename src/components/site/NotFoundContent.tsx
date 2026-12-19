import Link from 'next/link'
import React from 'react'

import { dirFor, locales, ui } from '@/lib/i18n'

/** 404 message in both languages: a not-found page is not told which language the visitor wanted. */
export const NotFoundContent = () => (
  <section className="section">
    <div className="container container--narrow section-head--center">
      <h1>404</h1>
      {locales.map((l) => (
        <p key={l} className="lead" lang={l} dir={dirFor(l)}>
          {ui[l].notFound}
        </p>
      ))}
      <p className="not-found__actions">
        {locales.map((l) => (
          <Link key={l} href={`/${l}`} className="btn btn--ghost" lang={l} hrefLang={l}>
            {ui[l].backHome}
          </Link>
        ))}
      </p>
    </div>
  </section>
)
