import Image from 'next/image'
import React from 'react'

import { asMedia, toLocalMediaUrl } from '@/lib/media'
import type { Media } from '@/payload-types'

type Props = {
  media?: number | Media | null
  size?: 'card' | 'wide'
  className?: string
  sizes?: string
  /** Preload above-the-fold images, e.g. the hero picture. */
  preload?: boolean
  placeholderLabel?: string
  /** No alt text: the picture sits inside a control that names itself (the cover of a video). */
  decorative?: boolean
}

/** Renders an image from the Media collection with next/image. */
export const MediaImage = ({
  media: value,
  size,
  className,
  sizes = '(max-width: 768px) 100vw, 50vw',
  preload,
  placeholderLabel,
  decorative = false,
}: Props) => {
  const media = asMedia(value)
  if (!media?.url) return null
  const variant = size ? media.sizes?.[size] : undefined
  const src = toLocalMediaUrl(variant?.url || media.url)
  const width = variant?.width || media.width || 1200
  const height = variant?.height || media.height || 800
  const isSvg = media.mimeType === 'image/svg+xml'
  return (
    <span className={`media ${className ?? ''}`}>
      <Image src={src} alt={decorative ? '' : (media.alt ?? '')} width={width} height={height} sizes={sizes} preload={preload} unoptimized={isSvg} />
      {media.isPlaceholder && placeholderLabel ? (
        // The code matches the picture's prompt in the list of image prompts.
        <span className="media__badge">
          {placeholderLabel}
          {media.slot ? (
            <bdi className="media__slot" dir="ltr">
              {media.slot}
            </bdi>
          ) : null}
        </span>
      ) : null}
    </span>
  )
}
