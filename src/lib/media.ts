import type { Media } from '@/payload-types'

/**
 * Payload returns absolute URLs when serverURL is set. Files it serves itself
 * (/api/media/file/…, and locally /api/videos/file/…) are turned back into local paths: next/image
 * needs them, and the page keeps working on an address other than serverURL (a preview, local dev).
 */
export const toLocalMediaUrl = (url: string) => {
  try {
    const u = new URL(url)
    return u.pathname.startsWith('/api/media/') || u.pathname.startsWith('/api/videos/') ? `${u.pathname}${u.search}` : url
  } catch {
    return url // already relative
  }
}

/** The populated media document, or null when the field is empty or not populated. */
export const asMedia = (value?: number | Media | null): Media | null =>
  value && typeof value === 'object' && value.url ? value : null
