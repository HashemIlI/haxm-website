'use client'

import React, { useActionState } from 'react'

import { submitLead, type LeadState } from '@/app/(frontend)/[locale]/actions'
import type { Locale } from '@/lib/i18n'

type Labels = Record<'name' | 'company' | 'email' | 'phone' | 'service' | 'message' | 'submit' | 'sending' | 'success' | 'error', string>

const initial: LeadState = { status: 'idle' }

export const ContactForm = ({ locale, labels }: { locale: Locale; labels: Labels }) => {
  const [state, action, pending] = useActionState(submitLead, initial)

  if (state.status === 'success') {
    return (
      <div className="form form--done" role="status">
        <p>{labels.success}</p>
      </div>
    )
  }

  const err = (name: string) => state.fieldErrors?.[name]

  return (
    <form action={action} className="form" noValidate>
      <input type="hidden" name="locale" value={locale} />
      {/* Honeypot: real visitors never see or fill this */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form__row">
        <label className="field">
          <span>{labels.name} *</span>
          <input name="name" required maxLength={120} autoComplete="name" aria-invalid={Boolean(err('name'))} />
          {err('name') ? <small className="field__error">{err('name')}</small> : null}
        </label>
        <label className="field">
          <span>{labels.company}</span>
          <input name="company" maxLength={160} autoComplete="organization" />
        </label>
      </div>
      <div className="form__row">
        <label className="field">
          <span>{labels.email} *</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" dir="ltr" aria-invalid={Boolean(err('email'))} />
          {err('email') ? <small className="field__error">{err('email')}</small> : null}
        </label>
        <label className="field">
          <span>{labels.phone}</span>
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" dir="ltr" />
        </label>
      </div>
      <label className="field">
        <span>{labels.service}</span>
        <input name="service" maxLength={160} />
      </label>
      <label className="field">
        <span>{labels.message} *</span>
        <textarea name="message" rows={5} required maxLength={4000} aria-invalid={Boolean(err('message'))} />
        {err('message') ? <small className="field__error">{err('message')}</small> : null}
      </label>
      {state.status === 'error' && !state.fieldErrors ? <p className="field__error">{labels.error}</p> : null}
      <button type="submit" className="btn btn--primary" disabled={pending}>
        {pending ? labels.sending : labels.submit}
      </button>
    </form>
  )
}
