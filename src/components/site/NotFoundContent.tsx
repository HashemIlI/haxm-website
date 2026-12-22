import Link from 'next/link'
import React from 'react'

import { dirFor, type Locale, locales, ui, type UiStrings } from '@/lib/i18n'

/** 404 message in both languages: a not-found page is not told which language the visitor wanted. */
export const NotFoundContent = ({ texts }: { texts?: Partial<Record<Locale, UiStrings>> }) => (
  <section className="section theme-light not-found">
    <div className="container container--narrow">
      <h1 className="not-found__code">404</h1>
      {locales.map((l) => (
        <p key={l} className="lead" lang={l} dir={dirFor(l)}>
          {(texts?.[l] ?? ui[l]).notFound}
        </p>
      ))}
      <p className="not-found__actions">
        {locales.map((l) => (
          <Link key={l} href={`/${l}`} className="btn btn--line" lang={l} hrefLang={l}>
            {(texts?.[l] ?? ui[l]).backHome}
          </Link>
        ))}
      </p>
    </div>
  </section>
)
