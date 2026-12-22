import { after } from 'next/server'
import { addDataAndFileToRequest, APIError, type Endpoint } from 'payload'

import { EmailNotSent, emailIsSetUp, mailServerAnswers } from './email'
import { clientIp, MINUTE, rateLimit } from './rateLimit'

/** Looks for the account and sends it the link. A database error repeats the address, so only its code is logged. */
const sendLink = async (send: () => Promise<unknown>) => {
  try {
    await send()
  } catch (error) {
    const code = (error as { cause?: { code?: unknown } } | null)?.cause?.code
    console.error('Forgot password:', error instanceof EmailNotSent ? error.message : (error as Error | null)?.name, code ?? '')
  }
}

/**
 * POST /api/users/forgot-password, in place of Payload's own (Payload looks at a collection's endpoints
 * before its built-in ones). Payload's answer waited for the message to leave, so it came later for an
 * address with an account than for any other, and it was an error only for an account when the mail server
 * refused. Here everything that can change the answer is the same for every address, and nothing looks at
 * the address until the answer has left.
 *
 * Each visitor (IP) can ask 5 times in 10 minutes. The page that asks, components/admin/ForgotPasswordForm,
 * picks its words by the status codes.
 */
export const forgotPasswordEndpoint: Endpoint = {
  path: '/forgot-password',
  method: 'post',
  handler: async (req) => {
    if (!emailIsSetUp) throw new APIError('Email is not set up: add SMTP_USER and SMTP_PASSWORD.', 503)
    const ip = clientIp(req.headers)
    if (ip && !rateLimit(`reset:${ip}`, 5, 10 * MINUTE)) throw new APIError('Too many requests.', 429)

    await addDataAndFileToRequest(req)
    const email = typeof req.data?.email === 'string' ? req.data.email.trim() : ''
    if (!email) throw new APIError('Missing email.', 400)
    if (!(await mailServerAnswers())) throw new APIError('The mail server is not taking messages.', 502)

    after(() => sendLink(() => req.payload.forgotPassword({ collection: 'users', data: { email }, req })))
    return Response.json({ message: req.t('general:success') })
  },
}
