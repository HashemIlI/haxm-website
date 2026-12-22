import type { Access } from 'payload'

/**
 * Only people signed in to the dashboard. This is the rule for reading too: the site reads its content on
 * the server (Local API, src/lib/payload.ts), so the public API has nothing to give a visitor. Open to
 * everyone, it would also list what is marked as not published and the hidden sections.
 */
export const loggedIn: Access = ({ req }) => Boolean(req.user)

/**
 * For pictures and videos: a visitor's browser may load a file, but not the list of files and their details.
 * For a file the answer is a query that every file matches, not `true`: Payload then finds the file itself and
 * hands it to the Vercel Blob plugin. Given `true`, the plugin looks the file up again with the visitor's own
 * rights, is refused, and every picture fails, on Vercel only.
 */
export const loggedInOrFile: Access = ({ req, isReadingStaticFile }) =>
  isReadingStaticFile ? { filename: { exists: true } } : Boolean(req.user)
