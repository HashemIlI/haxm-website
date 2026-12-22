export const MINUTE = 60 * 1000

/**
 * Small in-memory, fixed-window rate limiter (used by the contact form, the dashboard's sign-in and
 * the "forgot password" email).
 *
 * The count lives in the memory of one server instance, so on serverless hosting each
 * instance counts on its own and a cold start resets it. It slows down floods and
 * accidental double submissions; it is not a hard guarantee. Swap in a shared store
 * (e.g. Upstash Redis) if the form starts receiving real abuse.
 */
const MAX_KEYS = 10_000
const hits = new Map<string, { count: number; resetAt: number }>()

/** Returns true when the action is allowed, false when `key` used up its `limit` for this window. */
export const rateLimit = (key: string, limit: number, windowMs: number): boolean => {
  const now = Date.now()

  if (hits.size >= MAX_KEYS) {
    for (const [k, entry] of hits) if (entry.resetAt <= now) hits.delete(k)
    // Still full (many distinct visitors in one window): start over rather than grow without bound.
    if (hits.size >= MAX_KEYS) hits.clear()
  }

  const entry = hits.get(key)
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }
  entry.count += 1
  return entry.count <= limit
}

/** The visitor's IP as the hosting proxy reports it (Vercel sets x-forwarded-for itself), or null when unknown. */
export const clientIp = (headers: Pick<Headers, 'get'>) =>
  headers.get('x-forwarded-for')?.split(',')[0]?.trim() || headers.get('x-real-ip')?.trim() || null
