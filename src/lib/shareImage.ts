import type { Media } from '@/payload-types'

/** The size social apps ask for. */
export const shareImageSize = { width: 1200, height: 630 }

/**
 * The address of a picture's light copy for social apps, made by src/app/(frontend)/share-image. The version
 * changes with the picture: social apps and caches keep what they fetched from an address for a long time.
 */
export const shareImagePath = ({ filename, updatedAt }: Media) =>
  `/share-image/${encodeURIComponent(filename ?? '')}.jpg?v=${Date.parse(updatedAt)}`
