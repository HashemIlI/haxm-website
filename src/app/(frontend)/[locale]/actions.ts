'use server'

import { headers } from 'next/headers'

import { defaultLocale, isLocale } from '@/lib/i18n'
import { getPayloadClient, getUi } from '@/lib/payload'
import { rateLimit } from '@/lib/rateLimit'

export type LeadField = 'name' | 'company' | 'email' | 'phone' | 'service' | 'message'

export type LeadState = {
  status: 'idle' | 'success' | 'error'
  /** What the visitor typed, sent back so the form keeps it after an error. */
  values?: Partial<Record<LeadField, string>>
  fieldErrors?: Partial<Record<LeadField, string>>
  /** A message for errors that are not about one field (too many messages, server error). */
  message?: string
}

const LIMITS: Record<LeadField, number> = {
  name: 120,
  company: 160,
  email: 200,
  phone: 40,
  service: 160,
  message: 4000,
}

/** At most this many messages per visitor (IP) in the time window. */
const MAX_LEADS = 5
const WINDOW_MS = 10 * 60 * 1000

const clean = (v: FormDataEntryValue | null, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

/** The visitor's IP as the hosting proxy reports it (Vercel sets x-forwarded-for), or null when unknown. */
const clientIp = async () => {
  const h = await headers()
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip')?.trim() || null
}

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const localeRaw = clean(formData.get('locale'), 5)
  const locale = isLocale(localeRaw) ? localeRaw : defaultLocale
  const t = await getUi(locale)

  // Bots fill the hidden field; pretend it worked and store nothing.
  if (clean(formData.get('website'), 200)) return { status: 'success' }

  const values = Object.fromEntries(
    (Object.keys(LIMITS) as LeadField[]).map((field) => [field, clean(formData.get(field), LIMITS[field])]),
  ) as Record<LeadField, string>

  const fieldErrors: LeadState['fieldErrors'] = {}
  if (!values.name) fieldErrors.name = t.required
  if (!values.email) fieldErrors.email = t.required
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) fieldErrors.email = t.invalidEmail
  if (!values.message) fieldErrors.message = t.required
  if (Object.keys(fieldErrors).length) return { status: 'error', values, fieldErrors }

  // Only valid submissions count, so a visitor fixing typos is never blocked.
  // Without an IP every visitor would share one counter, so the limit is skipped rather than block real leads.
  const ip = await clientIp()
  if (ip && !rateLimit(`lead:${ip}`, MAX_LEADS, WINDOW_MS)) {
    return { status: 'error', values, message: t.formTooMany }
  }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'leads',
      data: {
        name: values.name,
        email: values.email,
        message: values.message,
        company: values.company || undefined,
        phone: values.phone || undefined,
        service: values.service || undefined,
        locale,
        status: 'new',
      },
      overrideAccess: true,
    })
    return { status: 'success' }
  } catch (error) {
    // A database error repeats the whole message (name, email, phone…), so only its code goes to the logs.
    const code = (error as { cause?: { code?: unknown } } | null)?.cause?.code
    console.error('Lead submission failed:', error instanceof Error ? error.name : 'unknown error', code ?? '')
    return { status: 'error', values }
  }
}
