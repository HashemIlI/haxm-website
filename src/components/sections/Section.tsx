import React from 'react'

/**
 * The background of a section. "tint" is the pale mint-grey band that "Automatic" puts
 * between light sections; it is not offered in the dashboard.
 */
export type Theme = 'light' | 'tint' | 'dark' | 'accent'

/** Only dark sections use the dark palette (Cloud text, Mint accents). */
export const isDarkTheme = (theme: Theme) => theme === 'dark'

/** The next "Automatic" background: Cloud and the pale tint take turns, and Cloud follows a dark or mint section. */
export const nextTheme = (previous: Theme): Theme => (previous === 'light' ? 'tint' : 'light')

/** Turns the anchor typed in the dashboard into a safe id. */
export const sectionId = (anchor?: string | null) => (anchor ? anchor.replace(/[^a-zA-Z0-9-_]/g, '') || undefined : undefined)

/** Every section of the site: its anchor and its background (light, tint, dark or mint). */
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
    {children}
  </section>
)

/** Words between [square brackets] in a title are highlighted: mint letters on dark, a Mint Dark underline on light. */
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

/** The small label above a title, after a short accent line. */
export const Eyebrow = ({ text }: { text?: string | null }) =>
  text ? (
    <p className="eyebrow">
      <span className="eyebrow__line" aria-hidden="true" />
      <span>{text}</span>
    </p>
  ) : null

export const SectionHead = ({
  eyebrow,
  title,
  intro,
  align = 'start',
  as: Tag = 'h2',
  children,
}: {
  eyebrow?: string | null
  title?: string | null
  intro?: string | null
  align?: 'start' | 'center' | 'split'
  as?: 'h1' | 'h2'
  children?: React.ReactNode
}) => (
  <div className={`section-head section-head--${align}`}>
    <div className="section-head__main">
      <Eyebrow text={eyebrow} />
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
