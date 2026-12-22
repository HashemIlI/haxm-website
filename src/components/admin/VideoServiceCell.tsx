import type { I18nClient } from '@payloadcms/translations'
import type { Payload } from 'payload'
import React from 'react'

import { adminTexts, pick } from '@/fields/adminTexts'

type Props = { cellData?: unknown; i18n: I18nClient; payload: Payload }

const idOf = (value: unknown) =>
  value && typeof value === 'object' ? (value as { id?: number | string }).id : (value as number | string | null | undefined)

/**
 * The Service column of Content › Videos. Payload's own column fills the names in once the page has loaded
 * in the browser, so on a phone every row first read "<No Service>". This one writes the service's name on
 * the server, links to the service (its Video tab lists its videos) and says plainly when a video is not
 * shown on the site.
 */
export const VideoServiceCell = async ({ cellData, i18n, payload }: Props) => {
  const id = idOf(cellData)
  const language = i18n.language === 'en' ? 'en' : 'ar'
  const service =
    id === null || id === undefined || id === ''
      ? null
      : await payload
          .findByID({
            collection: 'services',
            id,
            depth: 0,
            locale: language,
            fallbackLocale: language === 'en' ? 'ar' : 'en',
            select: { title: true },
            disableErrors: true,
          })
          .catch(() => null)

  if (!service) return <span className="video-service-cell video-service-cell--none">{pick(adminTexts.videoNoService, language)}</span>
  return (
    <a className="video-service-cell" href={`${payload.config.routes.admin}/collections/services/${service.id}`}>
      {service.title?.trim() || pick(adminTexts.untitled, language)}
    </a>
  )
}
