import type { Payload } from 'payload'

import { placeholderPNG } from './placeholders'
import type { Bi } from './v2'

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/** "placeholder-s01-a-customer-service-chat.png": the picture code first, so the files sort by code. */
export const placeholderName = (label: string, slot?: string | null) => `placeholder-${slot ? `${slugify(slot)}-` : ''}${slugify(label)}.png`

/** The label a placeholder was drawn from, read back from its file name (without the picture code). */
export const labelFromFilename = (filename: string) =>
  filename
    .replace(/^placeholder-/, '')
    .replace(/(-\d+)?\.png$/, '')
    .replace(/^[a-z]\d{2}(-[a-z])?-/, '')
    .replace(/-/g, ' ')

export type PlaceholderSpec = { label: string; alt: Bi; size?: { width: number; height: number }; slot?: string }

/**
 * Creates a temporary picture (ticked "placeholder", with its picture code) in both languages.
 * `context.placeholder` tells the Media hook that this file is not a real upload.
 */
export const createPlaceholder = async (payload: Payload, spec: PlaceholderSpec, variant = 0) => {
  const data = await placeholderPNG(spec.label, { ...spec.size, variant })
  const doc = await payload.create({
    collection: 'media',
    locale: 'ar',
    data: { alt: spec.alt.ar, isPlaceholder: true, slot: spec.slot },
    file: { data, mimetype: 'image/png', name: placeholderName(spec.label, spec.slot), size: data.length },
    context: { placeholder: true },
    depth: 0,
  })
  await payload.update({ collection: 'media', id: doc.id, locale: 'en', data: { alt: spec.alt.en }, depth: 0 })
  return doc.id
}
