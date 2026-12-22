import Link from 'next/link'
import React from 'react'

import { absoluteUrl } from '@/lib/jsonLd'

import { JsonLd } from './JsonLd'

type Crumb = { label: string; href?: string }

/**
 * Where the page sits: Home / Services / this page. The last item is the current page. Search engines get
 * the same path as structured data, and can show it in place of the bare address.
 */
export const Breadcrumb = ({ items, label }: { items: Crumb[]; label: string }) => (
  <nav className="crumbs" aria-label={label}>
    <JsonLd
      things={[
        {
          '@type': 'BreadcrumbList',
          itemListElement: items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.label,
            item: item.href ? absoluteUrl(item.href) : undefined,
          })),
        },
      ]}
    />
    <ol>
      {items.map((item, i) => (
        <li key={`${item.label}-${i}`}>
          {item.href && i < items.length - 1 ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span aria-current={i === items.length - 1 ? 'page' : undefined}>{item.label}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
)
