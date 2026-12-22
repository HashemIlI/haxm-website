import { revalidatePath } from 'next/cache'

/**
 * Pages read content at request time, so edits already show on the next load.
 * This also clears any cached render, and is a no-op outside a Next.js request (e.g. in the seed script).
 */
export const revalidateSite = ({ doc }: { doc: unknown }) => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // not inside Next.js
  }
  return doc
}
