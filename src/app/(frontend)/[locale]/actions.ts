'use server'

import { isLocale, ui } from '@/lib/i18n'
import { getPayloadClient } from '@/lib/payload'

export type LeadState = {
  status: 'idle' | 'success' | 'error'
  fieldErrors?: Record<string, string>
}

const clean = (v: FormDataEntryValue | null, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const localeRaw = clean(formData.get('locale'), 5)
  const locale = isLocale(localeRaw) ? localeRaw : 'ar'
  const t = ui[locale]

  // Bots fill the hidden field; pretend it worked and store nothing.
  if (clean(formData.get('website'), 200)) return { status: 'success' }

  const data = {
    name: clean(formData.get('name'), 120),
    company: clean(formData.get('company'), 160),
    email: clean(formData.get('email'), 200),
    phone: clean(formData.get('phone'), 40),
    service: clean(formData.get('service'), 160),
    message: clean(formData.get('message'), 4000),
  }

  const fieldErrors: Record<string, string> = {}
  if (!data.name) fieldErrors.name = t.required
  if (!data.email) fieldErrors.email = t.required
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) fieldErrors.email = t.invalidEmail
  if (!data.message) fieldErrors.message = t.required
  if (Object.keys(fieldErrors).length) return { status: 'error', fieldErrors }

  try {
    const payload = await getPayloadClient()
    await payload.create({ collection: 'leads', data: { ...data, locale, status: 'new' }, overrideAccess: true })
    return { status: 'success' }
  } catch (error) {
    console.error('Lead submission failed', error)
    return { status: 'error' }
  }
}
