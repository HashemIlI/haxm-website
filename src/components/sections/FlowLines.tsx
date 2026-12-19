import React from 'react'

/** The slow flowing lines behind the hero and the final call to action. Pure SVG, no script. */
export const FlowLines = ({ className }: { className?: string }) => (
  <svg className={`flow-lines ${className ?? ''}`} viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="flow-g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2FD3A1" stopOpacity="0" />
        <stop offset="0.45" stopColor="#2FD3A1" stopOpacity="0.55" />
        <stop offset="1" stopColor="#2FD3A1" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#flow-g)" strokeWidth="1.2">
      <path className="flow-lines__p flow-lines__p--1" d="M-40 560 C 260 420, 520 700, 820 520 S 1300 300, 1500 380" />
      <path className="flow-lines__p flow-lines__p--2" d="M-40 610 C 300 470, 560 740, 860 560 S 1320 350, 1500 430" />
      <path className="flow-lines__p flow-lines__p--3" d="M-40 660 C 340 520, 600 780, 900 600 S 1340 400, 1500 480" />
      <path className="flow-lines__p flow-lines__p--4" d="M-40 200 C 240 260, 480 80, 760 160 S 1220 300, 1500 140" />
    </g>
  </svg>
)
