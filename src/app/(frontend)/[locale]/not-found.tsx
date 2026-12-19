import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container container--narrow section-head--center">
        <h1>404</h1>
        <p className="lead">الصفحة غير موجودة · Page not found</p>
        <p>
          <Link href="/ar" className="btn btn--ghost">
            العودة للرئيسية
          </Link>{' '}
          <Link href="/en" className="btn btn--ghost">
            Back to home
          </Link>
        </p>
      </div>
    </section>
  )
}
