'use client'

import { useConfig, useTranslation } from '@payloadcms/ui'
import { ArrowUpRight } from 'lucide-react'
import React from 'react'

import type { AdminText } from '@/fields/adminLabels'
import { adminTexts, pick } from '@/fields/adminTexts'

/**
 * Shown in sections that list a collection (services, sectors, use cases, FAQs):
 * says where their items are edited, with a link straight to that list.
 */
export const ListLink = ({ collection, text }: { collection: string; text: AdminText }) => {
  const { config } = useConfig()
  const { i18n } = useTranslation()
  return (
    <div className="list-link">
      <p className="list-link__hint">{pick(adminTexts.listHint, i18n.language)}</p>
      <a className="list-link__button" href={`${config.routes.admin}/collections/${collection}`}>
        <span>{pick(text, i18n.language)}</span>
        <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
      </a>
    </div>
  )
}
