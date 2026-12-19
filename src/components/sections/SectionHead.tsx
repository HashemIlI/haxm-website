import React from 'react'

export const SectionHead = ({ eyebrow, title, intro, center }: { eyebrow?: string | null; title?: string | null; intro?: string | null; center?: boolean }) => (
  <div className={`section-head ${center ? 'section-head--center' : ''}`}>
    {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
    {title ? <h2>{title}</h2> : null}
    {intro ? <p className="lead">{intro}</p> : null}
  </div>
)

export const sectionId = (anchor?: string | null) => (anchor ? anchor.replace(/[^a-zA-Z0-9-_]/g, '') || undefined : undefined)
