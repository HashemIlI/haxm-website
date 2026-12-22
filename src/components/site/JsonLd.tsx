import React from 'react'

import type { Thing } from '@/lib/jsonLd'

/** Structured data for search engines. Escaped, so a text typed in the dashboard can never close the script tag. */
export const JsonLd = ({ things }: { things: Thing[] }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': things }).replace(/</g, '\\u003c') }}
  />
)
