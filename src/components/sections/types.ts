import type { Locale, UiStrings } from '@/lib/i18n'

import type { Theme } from './Section'

/** What every section component gets from RenderSections. */
export type SectionContext = {
  locale: Locale
  t: UiStrings
  theme: Theme
  index?: number
}
