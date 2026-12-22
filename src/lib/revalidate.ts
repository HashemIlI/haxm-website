import { revalidatePath } from 'next/cache'

/**
 * Clears every kept page after a save in the dashboard, so the next visitor gets the new content (the pages
 * are kept: see `revalidate` in the [locale] layout). Any text can show on many pages, in the menu or the
 * footer for example, so all of them go. Outside Next.js (the seed and upgrade scripts) it does nothing.
 */
export const revalidateSite = ({ doc }: { doc: unknown }) => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // not inside Next.js
  }
  return doc
}
