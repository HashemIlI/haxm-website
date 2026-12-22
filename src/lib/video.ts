import type { Service, Video } from '@/payload-types'

import { type Locale, otherLocale } from './i18n'
import { toLocalMediaUrl } from './media'

/** The populated video document, or null when it is missing or not populated. */
export const asVideo = (value?: number | Video | null): Video | null =>
  value && typeof value === 'object' && value.url ? value : null

type WithVideos = Pick<Service, 'video'>

/** The video of a service in one language: each video names its service and language (Content › Videos). */
const videoIn = (service: WithVideos, lang: Locale) =>
  (service.video?.files?.docs ?? []).map(asVideo).find((file) => file?.language === lang) ?? null

/**
 * The video a visitor sees on a service page: the one in the page's language, or else the one in the
 * other language, which the page then names. `lang` is the language of the video itself.
 */
export const videoFor = (service: WithVideos, locale: Locale) => {
  for (const lang of [locale, otherLocale(locale)]) {
    const file = videoIn(service, lang)
    if (file?.url) return { file, lang, src: toLocalMediaUrl(file.url) }
  }
  return null
}

/** Whether a service has a video in either language: its cards then carry a small video badge. */
export const hasVideo = (service: WithVideos) => Boolean(videoIn(service, 'en') || videoIn(service, 'ar'))
