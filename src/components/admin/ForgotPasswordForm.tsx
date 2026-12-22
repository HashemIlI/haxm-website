'use client'

import { Banner, EmailField, Form, FormSubmit, Link, useConfig, useFormFields, useFormProcessing, useTranslation } from '@payloadcms/ui'
import { formatAdminURL } from 'payload/shared'
import React, { useEffect, useState } from 'react'

import { type AdminTextKey, adminTexts, pick } from '@/fields/adminTexts'

type Sent = { to: string; at: number }

/** The fields at the start. It stays outside the component: the form starts over whenever it gets a new one. */
const empty = { email: { initialValue: '', valid: true, value: '' } }

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

/**
 * The form of /admin/forgot. It says that the message is on its way only when the server says so, and
 * otherwise what went wrong.
 */
export const ForgotPasswordForm = () => {
  const { config } = useConfig()
  const { i18n, t: payloadText } = useTranslation()
  const text = (key: AdminTextKey) => pick(adminTexts[key], i18n.language)
  const [sent, setSent] = useState<Sent>()
  const [problem, setProblem] = useState<AdminTextKey>()

  // Payload's form shows a problem in a notice that soon goes away. These words stay on the page, so this reads
  // the answer itself and tells the form that all went well: it expects a response, whatever its type says.
  const send = async (body: FormData): Promise<void> => {
    const url = formatAdminURL({ apiRoute: config.routes.api, path: `/${config.admin.user}/forgot-password` })
    const { ok, status } = await fetch(url, { method: 'POST', body, headers: { 'Accept-Language': i18n.language } }).catch(() => Response.error())
    setProblem(ok ? undefined : status === 429 ? 'forgotTooMany' : status === 503 ? 'emailOff' : 'forgotNotSent')
    if (ok) setSent({ to: JSON.parse(String(body.get('_payload'))).email, at: Date.now() })
    return Response.json({}) as never
  }

  return (
    <>
      <div className="form-header" aria-live="polite">
        <h1>{sent ? text('forgotSentTitle') : payloadText('authentication:forgotPassword')}</h1>
        <p>{sent ? text('forgotSent') : text('forgotIntro')}</p>
        {problem ? <Banner type="error">{text(problem)}</Banner> : null}
      </div>
      <Form action={send} disableSuccessStatus initialState={empty}>
        <EmailField
          field={{ name: 'email', admin: { autoComplete: 'email' }, label: payloadText('general:email'), required: true }}
          path="email"
          validate={(value) => /^\S+@\S+\.\S+$/.test(String(value ?? '').trim()) || payloadText('validation:emailAddress')}
        />
        <SendButton sent={sent} text={text} />
      </Form>
      <Link href={formatAdminURL({ adminRoute: config.routes.admin, path: config.admin.routes.login })} prefetch={false}>
        {payloadText('authentication:backToLogin')}
      </Link>
    </>
  )
}

/**
 * The server sends an account one message in a few minutes and quietly skips a request before that, so for
 * the address that was just used the button counts down to the time when it works again.
 */
const SendButton = ({ sent, text }: { sent?: Sent; text: (key: AdminTextKey) => string }) => {
  const { config, getEntityConfig } = useConfig()
  const interval = getEntityConfig({ collectionSlug: config.admin.user })?.auth?.forgotPassword?.minRequestInterval ?? 0
  const email = useFormFields(([fields]) => fields.email?.value)
  const processing = useFormProcessing()
  const [now, setNow] = useState(0)

  const again = Boolean(sent) && sent?.to === email
  const wait = again && sent ? Math.ceil((sent.at + interval - Math.max(now, sent.at)) / 1000) : 0
  const waiting = wait > 0
  useEffect(() => {
    if (!waiting) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [waiting])

  return (
    <FormSubmit disabled={waiting} size="large">
      {processing ? text('forgotSending') : !again ? text('forgotSend') : waiting ? `${text('forgotAgain')} (${clock(wait)})` : text('forgotAgain')}
    </FormSubmit>
  )
}
