import Link from 'next/link'
import React from 'react'

type Crumb = { label: string; href?: string }

/** Where the page sits: Home / Services / this page. The last item is the current page. */
export const Breadcrumb = ({ items, label }: { items: Crumb[]; label: string }) => (
  <nav className="crumbs" aria-label={label}>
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
