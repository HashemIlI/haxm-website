import type { Access } from 'payload'

/**
 * Only people signed in to the dashboard. This is the rule for reading too: the site reads its content on
 * the server (Local API, src/lib/payload.ts), so the public API has nothing to give a visitor. Open to
 * everyone, it would also list what is marked as not published and the hidden sections.
 */
export const loggedIn: Access = ({ req }) => Boolean(req.user)

/** For pictures and videos: a visitor's browser may load a file, but not the list of files and their details. */
export const loggedInOrFile: Access = ({ req, isReadingStaticFile }) => Boolean(req.user) || Boolean(isReadingStaticFile)
