import { createTransport } from 'nodemailer'
import type { EmailAdapter } from 'payload'

import { MINUTE } from './rateLimit'

/**
 * The site sends email through the SMTP server named in the environment. Its only message today is the
 * dashboard's "forgot password" link (src/lib/resetEmail.ts).
 *
 * With Gmail, SMTP_USER (the address) and SMTP_PASSWORD are enough. The password is an app password made
 * at myaccount.google.com/apppasswords: Gmail refuses the account's own password here. Another service
 * needs SMTP_HOST as well, SMTP_PORT if it isn't 465, and EMAIL_FROM if SMTP_USER isn't an address.
 */
const setting = (name: string) => process.env[name]?.trim() || undefined

const host = setting('SMTP_HOST') ?? 'smtp.gmail.com'
const port = Number(setting('SMTP_PORT') ?? 465)
const user = setting('SMTP_USER')
const from = setting('EMAIL_FROM') ?? user
// Google shows an app password in four groups with spaces between them, which aren't part of it.
const pass = host === 'smtp.gmail.com' ? setting('SMTP_PASSWORD')?.replace(/\s/g, '') : setting('SMTP_PASSWORD')

/** Whether the environment names everything an email needs. */
export const emailIsSetUp = Boolean(user && pass && from?.includes('@'))

/** The message for mail programs that show no HTML: each text on its own line, links as addresses. */
const plainText = (html: string) =>
  html
    .replace(/<head>.*?<\/head>/s, '')
    .replace(/<a href="([^"]*)"[^>]*>(.*?)<\/a>/gs, (_, href: string, label: string) => (label === href ? href : `${label}: ${href}`))
    .replace(/<[^>]*>/g, '\n')
    .replace(/\s*\n\s*/g, '\n\n')
    .trim()

/** The connection is always encrypted: from the start on port 465, before the sign-in on any other. */
const transport = createTransport({
  host,
  port,
  secure: port === 465,
  requireTLS: true,
  auth: { user, pass },
  connectionTimeout: 10_000,
  greetingTimeout: 10_000,
  socketTimeout: 20_000,
})

/** Why a message did not leave. The library's own error also holds the address it was for. */
const reason = (error: unknown) => {
  const { code, command, responseCode } = error as { code?: string; command?: string; responseCode?: number }
  const refused = code === 'EAUTH' ? '. The mail server refused SMTP_USER or SMTP_PASSWORD (changing a Google password cancels its app passwords)' : ''
  return [code, command, responseCode].filter(Boolean).join(' ') + refused
}

/** Its message is safe to log: it never holds the address. */
export class EmailNotSent extends Error {}

let lastCheck: { at: number; answers: Promise<boolean> } | undefined

/**
 * Whether the mail server can be reached and accepts SMTP_USER and SMTP_PASSWORD. Nothing is sent. The answer
 * is kept for a minute, so many requests in a row don't become as many sign-ins at Gmail.
 */
export const mailServerAnswers = () => {
  if (!lastCheck || Date.now() - lastCheck.at > MINUTE) {
    const answers = transport.verify().then(
      () => true,
      (error) => {
        console.error(`The mail server is not taking messages: ${reason(error)}`)
        return false
      },
    )
    lastCheck = { at: Date.now(), answers }
  }
  return lastCheck.answers
}

const smtpAdapter: EmailAdapter = () => ({
  name: 'smtp',
  defaultFromName: 'HAXM.AI',
  defaultFromAddress: from ?? '',
  sendEmail: async (message) => {
    try {
      const html = typeof message.html === 'string' ? message.html : undefined
      return await transport.sendMail({ ...message, text: message.text ?? (html && plainText(html)) })
    } catch (error) {
      throw new EmailNotSent(`The email was not sent: ${reason(error)}`)
    }
  },
})

/** For `email` in payload.config.ts. Undefined until the environment is filled in. */
export const emailAdapter = emailIsSetUp ? smtpAdapter : undefined
