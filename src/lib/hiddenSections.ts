import { defaultLocale, locales } from './i18n'
import { localizeHref, sectionId } from './links'

type SectionLike = { hidden?: boolean | null; anchorId?: string | null }

const HOME_ANCHOR = new RegExp(`^/(?:${locales.join('|')})/?#(.+)$`)

/** The homepage section a link points at ('#demo', '/#demo', '/en#demo' -> 'demo'), or null for any other link. */
export const homeSectionOf = (href?: string | null): string | null => {
  const match = HOME_ANCHOR.exec(localizeHref(href, defaultLocale))
  if (!match) return null
  try {
    return sectionId(decodeURIComponent(match[1]!)) ?? null
  } catch {
    return null
  }
}

/** The anchors of the hidden homepage sections, except an anchor that a section on show also uses. */
export const hiddenAnchorsOf = (sections?: SectionLike[] | null): ReadonlySet<string> => {
  const hidden = new Set<string>()
  const shown = new Set<string>()
  for (const s of sections ?? []) {
    const id = sectionId(s.anchorId)
    if (id) (s.hidden ? hidden : shown).add(id)
  }
  for (const id of shown) hidden.delete(id)
  return hidden
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

/**
 * A copy of some content without its links to hidden homepage sections, so hiding a section
 * hides every way to it: a link in a list (the menu, a footer column, the hero's tags) is left
 * out, and a single link is removed with what it belongs to (a button, the header button, the
 * announcement bar with its text). Showing the section again brings them all back.
 */
export const withoutLinksTo = <T>(content: T, hidden: ReadonlySet<string>): T => {
  if (!hidden.size) return content
  const isDead = (v: unknown) => isRecord(v) && typeof v.href === 'string' && hidden.has(homeSectionOf(v.href) ?? '')
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.filter((item) => !isDead(item)).map(walk)
    if (!isRecord(v)) return v
    const out: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(v)) if (!isDead(value)) out[key] = walk(value)
    return out
  }
  return walk(content) as T
}
