'use client'

import { useRowLabel, useTranslation } from '@payloadcms/ui'
import React from 'react'

import type { AdminText } from '@/fields/adminLabels'
import { adminTexts, pick } from '@/fields/adminTexts'

type Item = { title?: string | null; label?: string | null; name?: string | null }
type SectionRow = {
  title?: string | null
  headline?: string | null
  eyebrow?: string | null
  hidden?: boolean | null
  items?: Item[] | null
}

/** For a section without a title (e.g. Numbers or Logo strip): the names of its first items. */
const itemNames = (items?: Item[] | null) =>
  (items ?? [])
    .map((item) => item?.title || item?.label || item?.name)
    .filter(Boolean)
    .slice(0, 4)
    .join(' · ')

/** A title without the [brackets] used for highlights, cut to one line. */
const preview = (text?: string | null) => {
  const plain = (text ?? '').replace(/[[\]]/g, '').replace(/\s+/g, ' ').trim()
  return plain.length > 70 ? `${plain.slice(0, 68).trimEnd()}…` : plain
}

/**
 * The row of each homepage (or page) section in the dashboard: its number, its type
 * and the title as typed, so editors can tell the sections apart without opening them.
 * Hidden sections are marked. `name` is the section type's label, given by blocks/index.ts.
 */
export const SectionRowLabel = ({ name }: { name?: AdminText }) => {
  const { data, rowNumber } = useRowLabel<SectionRow>()
  const { i18n } = useTranslation()
  const title = preview(data?.title || data?.headline || data?.eyebrow || itemNames(data?.items))
  return (
    <span className="section-row">
      <span className="section-row__num">{String((rowNumber ?? 0) + 1).padStart(2, '0')}</span>
      {name ? <span className="section-row__type">{pick(name, i18n.language)}</span> : null}
      <span className={`section-row__title${title ? '' : ' section-row__title--empty'}`}>{title || pick(adminTexts.untitled, i18n.language)}</span>
      {data?.hidden ? <span className="section-row__hidden">{pick(adminTexts.hidden, i18n.language)}</span> : null}
    </span>
  )
}
