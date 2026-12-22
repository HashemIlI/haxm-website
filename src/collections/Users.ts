import { type CollectionBeforeOperationHook, type CollectionConfig, ValidationError } from 'payload'

import { adminTexts, pick } from '../fields/adminTexts'

/** Also written in the messages: passwordTooShort and passwordRule in adminTexts. */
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

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: { en: 'User', ar: 'مستخدم' }, plural: { en: 'Users', ar: 'المستخدمون' } },
  admin: { useAsTitle: 'email', group: { en: 'Admin', ar: 'الإدارة' } },
  auth: {
    // On the live site the browser sends the sign-in cookie over https only.
    cookies: { secure: process.env.NODE_ENV === 'production' },
  },
  hooks: { beforeOperation: [longPassword] },
  fields: [{ name: 'name', type: 'text' }],
}
