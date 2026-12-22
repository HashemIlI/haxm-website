'use client'

import React, { useEffect, useRef, useState } from 'react'

/**
 * Counts a plain number up when it scrolls into view. Anything else (24/7, 1.5k) is shown as typed.
 * The page is rendered with the final number (no script, search engines and reduced motion see it).
 * Only a number still below the fold is reset to 0 and counted when it comes into view, so a number
 * already on screen never jumps back. Screen readers always get the final number.
 */
export const CountUp = ({ value }: { value: string }) => {
  const target = /^\d{1,6}$/.test(value.trim()) ? Number(value.trim()) : null
  const [shown, setShown] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (target === null || !el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    setShown('0')
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        let start: number | null = null
        const tick = (now: number) => {
          // The first frame sets the start, so the count never runs backwards.
          if (start === null) start = now
          const p = Math.min(1, Math.max(0, (now - start) / 1100))
          const eased = 1 - Math.pow(1 - p, 3)
          setShown(String(Math.round(target * eased)))
          if (p < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      setShown(value)
    }
  }, [target, value])

  return (
    <span className="tabular">
      <span ref={ref} aria-hidden="true">
        {shown}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
