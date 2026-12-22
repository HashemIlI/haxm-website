import { Link } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import type { AdminViewServerProps } from 'payload'
import { formatAdminURL } from 'payload/shared'
import React from 'react'

import { adminTexts, pick } from '@/fields/adminTexts'
import { emailIsSetUp } from '@/lib/email'

import { ForgotPasswordForm } from './ForgotPasswordForm'

/**
 * /admin/forgot: asks for the link that opens "Reset password", in place of Payload's own page, which says
 * that the email was sent whatever happened. Without an email service it says how to add one.
 */
export const ForgotPassword = ({ initPageResult }: AdminViewServerProps) => {
  const { i18n, payload, user } = initPageResult.req
  const { admin, routes } = payload.config
  const adminUrl = (path: `/${string}`) => formatAdminURL({ adminRoute: routes.admin, path })
  // Someone signed in changes the password in their account.
  if (user) redirect(adminUrl(admin.routes.account))
  if (emailIsSetUp) return <ForgotPasswordForm />

  return (
    <>
      <div className="form-header">
        <h1>{pick(adminTexts.emailOffTitle, i18n.language)}</h1>
        <p>{pick(adminTexts.emailOff, i18n.language)}</p>
      </div>
      <Link href={adminUrl(admin.routes.login)} prefetch={false}>
        {i18n.t('authentication:backToLogin')}
      </Link>
    </>
  )
}
