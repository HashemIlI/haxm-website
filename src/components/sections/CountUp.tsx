'use client'

import React, { useEffect, useRef, useState } from 'react'

/** Counts a plain number up when it scrolls into view. Anything else (24/7, 1.5k) is shown as typed. */
export const CountUp = ({ value }: { value: string }) => {
  const target = /^\d{1,6}$/.test(value.trim()) ? Number(value.trim()) : null
  const [shown, setShown] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (target === null || !el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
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
        setShown('0')
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target])

  return (
    <span ref={ref} className="tabular">
      {shown}
    </span>
  )
}
