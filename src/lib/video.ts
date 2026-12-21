import type { Service, Video } from '@/payload-types'

import { type Locale, otherLocale } from './i18n'
import { toLocalMediaUrl } from './media'

/** The populated video document, or null when the field is empty or not populated. */
export const asVideo = (value?: number | Video | null): Video | null =>
  value && typeof value === 'object' && value.url ? value : null

const videoIn = (service: Pick<Service, 'video'>, lang: Locale) => asVideo(lang === 'ar' ? service.video?.arabic : service.video?.english)

/**
 * The video a visitor sees on a service page: the one in the page's language, or else the one in the
 * other language, which the page then names. `lang` is the language of the video itself.
 */
export const videoFor = (service: Pick<Service, 'video'>, locale: Locale) => {
  for (const lang of [locale, otherLocale(locale)]) {
    const file = videoIn(service, lang)
    if (file?.url) return { file, lang, src: toLocalMediaUrl(file.url) }
  }
  return null
}

/** Whether a service has a video in either language: its cards then carry a small video badge. */
export const hasVideo = (service: Pick<Service, 'video'>) => Boolean(videoIn(service, 'en') || videoIn(service, 'ar'))
