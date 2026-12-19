'use client'

import React, { useId, useRef, useState } from 'react'

type Item = { key: string; label: React.ReactNode; meta?: React.ReactNode; panel: React.ReactNode }

/**
 * One panel at a time, picked from a list (keyboard: arrows in reading direction, Home, End).
 * Panels are rendered on the server; without script the first one shows.
 */
export const Tabs = ({ items, className, label }: { items: Item[]; className?: string; label?: string }) => {
  const [active, setActive] = useState(0)
  const uid = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const focus = (i: number) => {
    const next = (i + items.length) % items.length
    setActive(next)
    refs.current[next]?.focus()
  }

  return (
    <div className={`tabs ${className ?? ''}`}>
      <div className="tabs__list" role="tablist" aria-label={label} aria-orientation="vertical">
        {items.map((item, i) => (
          <button
            key={item.key}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${uid}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className="tabs__tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              // Right-to-left pages read the row of tabs (shown on phones) from the right.
              const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'
              const next = rtl ? 'ArrowLeft' : 'ArrowRight'
              const previous = rtl ? 'ArrowRight' : 'ArrowLeft'
              if (e.key === 'ArrowDown' || e.key === next) {
                e.preventDefault()
                focus(i + 1)
              } else if (e.key === 'ArrowUp' || e.key === previous) {
                e.preventDefault()
                focus(i - 1)
              } else if (e.key === 'Home') {
                e.preventDefault()
                focus(0)
              } else if (e.key === 'End') {
                e.preventDefault()
                focus(items.length - 1)
              }
            }}
          >
            <span className="tabs__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="tabs__label">{item.label}</span>
            {item.meta ? <span className="tabs__meta">{item.meta}</span> : null}
            <span className="tabs__bar" aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="tabs__panels">
        {items.map((item, i) => (
          <div key={item.key} role="tabpanel" id={`${uid}-panel-${i}`} aria-labelledby={`${uid}-tab-${i}`} hidden={i !== active} className="tabs__panel">
            {item.panel}
          </div>
        ))}
      </div>
    </div>
  )
}
