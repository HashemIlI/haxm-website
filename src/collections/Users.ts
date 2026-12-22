import { type AfterErrorHook, APIError, type CollectionBeforeOperationHook, type CollectionConfig, ValidationError } from 'payload'

import { adminTexts, pick } from '../fields/adminTexts'
import { emailIsSetUp } from '../lib/email'
import { clientIp, rateLimit } from '../lib/rateLimit'
import { resetEmail, resetSubject } from '../lib/resetEmail'

/** Also written in the messages: passwordTooShort, passwordRule and resetIntro in adminTexts. */
const MIN_PASSWORD = 12

/**
 * The password is the only lock on the dashboard, and Payload itself accepts one of three characters. This
 * covers every place a password is set: the first account, a new user, a change and a reset. A shorter
 * password set before the rule still signs in.
 */
const longPassword: CollectionBeforeOperationHook = ({ args, operation, req }) => {
  if (operation !== 'create' && operation !== 'update' && operation !== 'resetPassword') return args
  const password = 'data' in args ? (args.data as { password?: unknown } | undefined)?.password : undefined
  if (typeof password === 'string' && password.length < MIN_PASSWORD) {
    const message = pick(adminTexts.passwordTooShort, req.i18n.language)
    // The message shows at the field and the label in the dashboard's notice: the account page shows only the notice.
    throw new ValidationError({ collection: 'users', errors: [{ path: 'password', label: adminTexts.passwordRule, message }], req }, req.t)
  }
  return args
}

const MINUTE = 60 * 1000

/**
 * What stops a "forgot password" request is the same for every email address, so the answer never tells
 * whether an address has an account. Each visitor (IP) can ask 5 times in 10 minutes. The page that asks,
 * components/admin/ForgotPasswordForm, picks its words by these status codes.
 */
const beforeResetEmail: CollectionBeforeOperationHook = ({ args, operation, req }) => {
  if (operation !== 'forgotPassword') return args
  if (!emailIsSetUp) throw new APIError('Email is not set up: add SMTP_USER and SMTP_PASSWORD.', 503)
  const ip = clientIp(req.headers)
  if (ip && !rateLimit(`reset:${ip}`, 5, 10 * MINUTE)) throw new APIError('Too many requests.', 429)
  return args
}

/** Payload says that a reset link has expired in English only. */
const expiredLinkText: AfterErrorHook = ({ error, req }) => {
  if (error.message !== 'Token is either invalid or has expired.') return
  return { response: { errors: [{ message: pick(adminTexts.resetLinkExpired, req.i18n.language) }] } }
}

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: { en: 'User', ar: 'مستخدم' }, plural: { en: 'Users', ar: 'المستخدمون' } },
  admin: { useAsTitle: 'email', group: { en: 'Admin', ar: 'الإدارة' } },
  auth: {
    // On the live site the browser sends the sign-in cookie over https only.
    cookies: { secure: process.env.NODE_ENV === 'production' },
    forgotPassword: {
      // Also written in the texts: forgotSent and resetOnce in adminTexts.
      expiration: 60 * MINUTE,
      // At most one message in 3 minutes to an account. A new link cancels the one before it, and Gmail
      // stops sending after about 500 messages a day: shorter, a stranger could use both up.
      minRequestInterval: 3 * MINUTE,
      generateEmailSubject: (args) => resetSubject(args?.req?.i18n.language ?? 'ar'),
      generateEmailHTML: (args) => {
        const { admin, routes } = args!.req!.payload.config
        return resetEmail({ language: args!.req!.i18n.language, path: `${routes.admin}${admin.routes.reset}/${args!.token}` })
      },
    },
  },
  hooks: { beforeOperation: [longPassword, beforeResetEmail], afterError: [expiredLinkText] },
  fields: [{ name: 'name', type: 'text' }],
}
