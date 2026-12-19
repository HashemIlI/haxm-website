import React from 'react'

/**
 * The background of a section. "raised" is the slightly lighter Graphite band that
 * "Automatic" puts between dark sections; it is not offered in the dashboard.
 */
export type Theme = 'dark' | 'raised' | 'light' | 'accent'

/** Dark and raised sections both use the dark palette (Cloud text, Mint accents). */
export const isDarkTheme = (theme: Theme) => theme === 'dark' || theme === 'raised'

/** Turns the anchor typed in the dashboard into a safe id. */
export const sectionId = (anchor?: string | null) => (anchor ? anchor.replace(/[^a-zA-Z0-9-_]/g, '') || undefined : undefined)

/**
 * Every section of the site: its anchor, its background (dark, raised, light or mint)
 * and the thin blueprint frame that lines the content up from top to bottom.
 */
export const Section = ({
  anchor,
  theme,
  className,
  children,
  label,
}: {
  anchor?: string | null
  theme: Theme
  className?: string
  children: React.ReactNode
  label?: string | null
}) => (
  <section id={sectionId(anchor)} className={`section theme-${theme} ${className ?? ''}`} aria-label={label ?? undefined}>
    <span className="frame" aria-hidden="true">
      <i />
      <i />
    </span>
    {children}
  </section>
)

/** Words between [square brackets] in a title are coloured mint. */
export const Highlight = ({ text }: { text?: string | null }) => {
  if (!text) return null
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('[') && part.endsWith(']') ? (
          <em key={i} className="hl">
            {part.slice(1, -1)}
          </em>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  )
}

/** The title without the brackets, for labels and metadata. */
export const plain = (text?: string | null) => (text ?? '').replace(/[[\]]/g, '')

export const SectionHead = ({
  eyebrow,
  title,
  intro,
  index,
  align = 'start',
  as: Tag = 'h2',
  children,
}: {
  eyebrow?: string | null
  title?: string | null
  intro?: string | null
  index?: number
  align?: 'start' | 'center' | 'split'
  as?: 'h1' | 'h2'
  children?: React.ReactNode
}) => (
  <div className={`section-head section-head--${align}`}>
    <div className="section-head__main">
      {eyebrow || index ? (
        <p className="eyebrow">
          {index ? <span className="eyebrow__num">{String(index).padStart(2, '0')}</span> : null}
          <span className="eyebrow__slash" aria-hidden="true">
            /
          </span>
          {eyebrow ? <span>{eyebrow}</span> : null}
        </p>
      ) : null}
      {title ? (
        <Tag className="section-title">
          <Highlight text={title} />
        </Tag>
      ) : null}
    </div>
    {intro || children ? (
      <div className="section-head__aside">
        {intro ? <p className="lead">{intro}</p> : null}
        {children}
      </div>
    ) : null}
  </div>
)
