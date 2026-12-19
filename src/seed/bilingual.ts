import type { Bi } from './v2'

export type Locale = 'ar' | 'en'

const isBi = (v: unknown): v is Bi => typeof v === 'object' && v !== null && (v as Bi).__bi === true

/** Picks one language out of the bilingual seed data. */
export const pick = (value: unknown, locale: Locale): unknown => {
  if (isBi(value)) return value[locale]
  if (Array.isArray(value)) return value.map((v) => pick(v, locale))
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, pick(v, locale)]))
  }
  return value
}

/**
 * Re-uses the row ids Payload gave the Arabic version, so saving the English
 * version fills the same array rows and blocks instead of replacing them.
 */
export const withIds = (saved: unknown, next: unknown): unknown => {
  if (Array.isArray(next)) {
    const prev = Array.isArray(saved) ? saved : []
    return next.map((item, i) => withIds(prev[i], item))
  }
  if (next && typeof next === 'object') {
    const prev = (saved && typeof saved === 'object' ? saved : {}) as Record<string, unknown>
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(next)) out[k] = withIds(prev[k], v)
    if (prev.id !== undefined && !('id' in out) && typeof prev.id === 'string') out.id = prev.id
    return out
  }
  return next
}
