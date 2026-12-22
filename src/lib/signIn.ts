import { pbkdf2 } from 'crypto'
import { type AfterErrorHook, APIError, type CollectionBeforeOperationHook } from 'payload'
import { promisify } from 'util'

import { adminTexts, pick } from '../fields/adminTexts'
import { clientIp, MINUTE, rateLimit } from './rateLimit'

/**
 * A refused sign-in must not tell whether the address has an account. Payload's own did: it checks a
 * password (slow on purpose) only for an account that exists and isn't locked, it says "locked" only about
 * an account, and many tries at the same moment could end in an error of the database that showed the
 * account's id. Here every refusal has one text, takes the same work and arrives on a step of this many
 * milliseconds, which covers the few that the database adds for an account.
 */
const ANSWER_STEP = 1500

const hash = promisify(pbkdf2)

/** Each visitor (IP) can try 20 times in 10 minutes, whatever the address: Payload counts tries per account only. */
export const beforeSignIn: CollectionBeforeOperationHook = async ({ args, operation, req }) => {
  if (operation !== 'login') return args
  const ip = clientIp(req.headers)
  if (ip && !rateLimit(`login:${ip}`, 20, 10 * MINUTE)) throw new APIError(pick(adminTexts.forgotTooMany, req.i18n.language), 429)

  const { email, password } = (args as { data: { email?: string; password?: string } }).data
  // Payload asks for what is missing, before it looks for an account.
  if (!email?.trim() || !password?.trim()) return args

  const started = Date.now()
  const account = await req.payload.db.findOne<{ id: number; lockUntil?: string | null }>({
    collection: 'users',
    req,
    select: { lockUntil: true },
    where: { email: { equals: email.toLowerCase().trim() } },
  })
  // From here on the database works, so whatever goes wrong gets the one refusal (sameRefusal).
  req.context.signInStarted = started
  // Payload will refuse these without checking the password, so the same work is done here.
  if (!account || (account.lockUntil && Date.parse(account.lockUntil) > Date.now())) {
    await hash(password, 'salt', req.payload.config.auth.passwordHashIterations, 32, 'sha256')
  }
  return args
}

/** The log still has the real reason: Payload writes it before it asks here. */
export const sameRefusal: AfterErrorHook = async ({ req }) => {
  const started = req.context.signInStarted
  if (typeof started !== 'number') return
  await new Promise((resolve) => setTimeout(resolve, ANSWER_STEP - ((Date.now() - started) % ANSWER_STEP)))
  return { response: { errors: [{ message: pick(adminTexts.signInRefused, req.i18n.language) }] }, status: 401 }
}
