import Image from 'next/image'
import React from 'react'

import type { Media } from '@/payload-types'

type Props = {
  media?: number | Media | null
  size?: 'card' | 'wide'
  className?: string
  sizes?: string
  priority?: boolean
  placeholderLabel?: string
}

/** Payload returns absolute URLs when serverURL is set; next/image wants local paths for local files. */
const toRelative = (url: string) => {
  try {
    const u = new URL(url)
    return u.pathname.startsWith('/api/media/') ? `${u.pathname}${u.search}` : url
  } catch {
    return url
  }
}

/** Renders an image from the Media collection with next/image. */
export const MediaImage = ({ media, size, className, sizes = '(max-width: 768px) 100vw, 50vw', priority, placeholderLabel }: Props) => {
  if (!media || typeof media === 'number' || !media.url) return null
  const variant = size ? media.sizes?.[size] : undefined
  const src = toRelative(variant?.url || media.url)
  const width = variant?.width || media.width || 1200
  const height = variant?.height || media.height || 800
  const isSvg = media.mimeType === 'image/svg+xml'
  return (
    <span className={`media ${className ?? ''}`}>
      <Image src={src} alt={media.alt ?? ''} width={width} height={height} sizes={sizes} priority={priority} unoptimized={isSvg} />
      {media.isPlaceholder && placeholderLabel ? <span className="media__badge">{placeholderLabel}</span> : null}
    </span>
  )
}
