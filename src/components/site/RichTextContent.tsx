import { type JSXConvertersFunction, LinkJSXConverter, RichText } from '@payloadcms/richtext-lexical/react'
import React from 'react'

import type { Locale } from '@/lib/i18n'

type Data = React.ComponentProps<typeof RichText>['data']
type InternalLink = Parameters<NonNullable<Parameters<typeof LinkJSXConverter>[0]['internalDocToHref']>>[0]['linkNode']

/** Internal links in rich text point at a page: send them to that page in the same language. */
const converters =
  (locale: Locale): JSXConvertersFunction =>
  ({ defaultConverters }) => ({
    ...defaultConverters,
    ...LinkJSXConverter({
      internalDocToHref: ({ linkNode }: { linkNode: InternalLink }) => {
        const doc = linkNode.fields.doc
        const slug = doc?.relationTo === 'pages' && typeof doc.value === 'object' ? (doc.value as { slug?: string }).slug : null
        return slug ? `/${locale}/${slug}` : `/${locale}`
      },
    }),
  })

export const RichTextContent = ({ data, locale, className }: { data?: unknown; locale: Locale; className?: string }) =>
  data ? <RichText data={data as Data} className={`prose ${className ?? ''}`} converters={converters(locale)} /> : null
