'use client'

import React, { useActionState, useEffect, useId, useRef } from 'react'

import { submitLead, type LeadField, type LeadState } from '@/app/(frontend)/[locale]/actions'
import type { Locale } from '@/lib/i18n'

export type ContactLabels = Record<LeadField | 'submit' | 'sending' | 'success' | 'error', string>

const initial: LeadState = { status: 'idle' }

/** `service` fills the service field in advance, e.g. on a service's own page. */
export const ContactForm = ({ locale, labels, service }: { locale: Locale; labels: ContactLabels; service?: string }) => {
  const [state, action, pending] = useActionState(submitLead, initial)
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)

  // Move focus to the result so keyboard and screen-reader users hear it:
  // the first field with an error, or the thank-you message.
  useEffect(() => {
    if (state.status === 'success') doneRef.current?.focus()
    else if (state.status === 'error') formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [state])

  if (state.status === 'success') {
    return (
      <div ref={doneRef} className="form form--done" role="status" tabIndex={-1}>
        <p>{labels.success}</p>
      </div>
    )
  }

  // React resets a form after its action runs; the server sends the values back and
  // they become the inputs' defaults, so nothing typed is lost when there is an error.
  const value = (name: LeadField) => state.values?.[name] ?? ''
  const error = (name: LeadField) => state.fieldErrors?.[name]
  const errorId = (name: LeadField) => `${uid}-${name}-error`
  const a11y = (name: LeadField) =>
    error(name) ? { 'aria-invalid': true as const, 'aria-describedby': errorId(name) } : {}
  const errorText = (name: LeadField) =>
    error(name) ? (
      <small id={errorId(name)} className="field__error">
        {error(name)}
      </small>
    ) : null
  const formError = state.status === 'error' && !state.fieldErrors ? state.message || labels.error : null

  return (
    <form ref={formRef} action={action} className="form" noValidate>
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
          <input name="name" required maxLength={120} autoComplete="name" defaultValue={value('name')} {...a11y('name')} />
          {errorText('name')}
        </label>
        <label className="field">
          <span>{labels.company}</span>
          <input name="company" maxLength={160} autoComplete="organization" defaultValue={value('company')} />
        </label>
      </div>
      <div className="form__row">
        <label className="field">
          <span>{labels.email} *</span>
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            dir="ltr"
            defaultValue={value('email')}
            {...a11y('email')}
          />
          {errorText('email')}
        </label>
        <label className="field">
          <span>{labels.phone}</span>
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" dir="ltr" defaultValue={value('phone')} />
        </label>
      </div>
      <label className="field">
        <span>{labels.service}</span>
        <input name="service" maxLength={160} defaultValue={state.values ? value('service') : (service ?? '')} />
      </label>
      <label className="field">
        <span>{labels.message} *</span>
        <textarea name="message" rows={5} required maxLength={4000} defaultValue={value('message')} {...a11y('message')} />
        {errorText('message')}
      </label>
      {formError ? (
        <p className="field__error" role="alert">
          {formError}
        </p>
      ) : null}
      <button type="submit" className="btn btn--primary" disabled={pending}>
        {pending ? labels.sending : labels.submit}
      </button>
    </form>
  )
}
