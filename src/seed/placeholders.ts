import sharp from 'sharp'

/**
 * Temporary pictures in the brand colours: abstract compositions that hint at
 * the subject (a chat, a workflow, a dashboard, a waveform…) without any text,
 * so they read well in both languages. The site is light, so they are drawn on
 * Cloud with Graphite lines and Mint Dark accents; the one behind the dark call
 * to action stays dark. The site marks them "Placeholder image"; replace them
 * from the dashboard (Pictures) with real screenshots and photos.
 */
type Palette = {
  /** The accent: Mint Dark on light, Mint on dark. */
  a: string
  /** Lines and soft fills: Graphite on light, Cloud on dark. */
  i: string
  /** Cards and panels. */
  c: string
  /** The deepest tone: a desk, marks on accent shapes. */
  d: string
  /** A bright point of light. */
  hi: string
  /** The background gradient (centre, edge), the glow and how strong the grid is. */
  bg: [string, string]
  glow: string
  grid: number
}
const GRAPHITE = '#101316'
const GRAPHITE_2 = '#1B2026'
const CLOUD = '#ECEFF2'
const MINT = '#2FD3A1'
const MINT_DARK = '#0E9F72'

/** Two palette colours mixed, as CSS color-mix() does (`share` is how much of `b`): never a new colour. */
const mix = (a: string, b: string, share: number) => {
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const [x, y] = [rgb(a), rgb(b)]
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * share).toString(16).padStart(2, '0')).join('')}`
}

/** Cloud, Graphite and Mint Dark; the edge of the background is Cloud with a touch of Mint Dark. */
const PALE = mix(CLOUD, MINT_DARK, 0.085)
const LIGHT: Palette = { a: MINT_DARK, i: GRAPHITE, c: CLOUD, d: PALE, hi: CLOUD, bg: [CLOUD, PALE], glow: MINT_DARK, grid: 0.05 }
/** Graphite 2, Cloud and Mint, for the backdrop of the dark call to action. */
const DARK: Palette = { a: MINT, i: CLOUD, c: GRAPHITE_2, d: GRAPHITE, hi: CLOUD, bg: [GRAPHITE_2, GRAPHITE], glow: MINT, grid: 0.045 }

type Art = (w: number, h: number, v: number, P: Palette) => string

const rnd = (seed: number) => {
  let x = seed * 9301 + 49297
  return () => {
    x = (x * 9301 + 49297) % 233280
    return x / 233280
  }
}

const chat: Art = (w, h, _v, P) => {
  const cx = w / 2
  const bw = w * 0.46
  const rows = [
    { x: cx - bw * 0.1, y: h * 0.22, w: bw * 0.7, h: h * 0.1, fill: P.a, o: 0.9 },
    { x: cx - bw * 0.62, y: h * 0.38, w: bw, h: h * 0.2, fill: P.i, o: 0.1 },
    { x: cx - bw * 0.1, y: h * 0.64, w: bw * 0.55, h: h * 0.1, fill: P.a, o: 0.9 },
  ]
  const lines = [0.42, 0.46, 0.5].map((y, i) => `<rect x="${cx - bw * 0.56}" y="${h * y}" width="${bw * (0.8 - i * 0.18)}" height="${h * 0.018}" rx="${h * 0.009}" fill="${P.i}" fill-opacity="0.35"/>`)
  return `<rect x="${cx - bw * 0.75}" y="${h * 0.12}" width="${bw * 1.5}" height="${h * 0.74}" rx="28" fill="${P.c}" stroke="${P.i}" stroke-opacity="0.12"/>
  ${rows.map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${r.h / 2.6}" fill="${r.fill}" fill-opacity="${r.o}"/>`).join('')}
  ${lines.join('')}
  <rect x="${cx - bw * 0.56}" y="${h * 0.532}" width="${bw * 0.34}" height="${h * 0.03}" rx="${h * 0.015}" fill="none" stroke="${P.a}" stroke-width="2"/>`
}

const nodes: Art = (w, h, v, P) => {
  const r = rnd(v + 3)
  const pts = Array.from({ length: 7 }, (_, i) => ({ x: w * (0.15 + (i / 6) * 0.7), y: h * (0.3 + r() * 0.4) }))
  const links = pts.slice(1).map((p, i) => {
    const a = pts[i]!
    const mx = (a.x + p.x) / 2
    return `<path d="M${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${p.y}, ${p.x} ${p.y}" stroke="${P.a}" stroke-opacity="0.55" stroke-width="2.5" fill="none" stroke-dasharray="8 8"/>`
  })
  const boxes = pts.map((p, i) => `<rect x="${p.x - 34}" y="${p.y - 34}" width="68" height="68" rx="16" fill="${i % 3 === 0 ? P.a : P.c}" fill-opacity="${i % 3 === 0 ? 0.9 : 1}" stroke="${P.i}" stroke-opacity="0.15"/>
    <rect x="${p.x - 14}" y="${p.y - 3}" width="28" height="6" rx="3" fill="${i % 3 === 0 ? P.d : P.i}" fill-opacity="${i % 3 === 0 ? 0.6 : 0.4}"/>`)
  return links.join('') + boxes.join('')
}

const chart: Art = (w, h, v, P) => {
  const r = rnd(v + 11)
  const x0 = w * 0.14
  const x1 = w * 0.86
  const base = h * 0.78
  const n = 12
  const step = (x1 - x0) / n
  const bars = Array.from({ length: n }, (_, i) => {
    const bh = h * (0.12 + r() * 0.42)
    return `<rect x="${x0 + i * step + step * 0.18}" y="${base - bh}" width="${step * 0.64}" height="${bh}" rx="6" fill="${i === n - 3 ? P.a : P.i}" fill-opacity="${i === n - 3 ? 0.95 : 0.12}"/>`
  })
  const line = Array.from({ length: n + 1 }, (_, i) => `${x0 + i * step},${h * (0.42 - Math.sin(i / 2 + v) * 0.08 - i * 0.012)}`).join(' ')
  const cards = [0, 1, 2].map((i) => `<rect x="${x0 + i * (x1 - x0) * 0.34}" y="${h * 0.1}" width="${(x1 - x0) * 0.3}" height="${h * 0.12}" rx="14" fill="${P.c}" stroke="${P.i}" stroke-opacity="0.12"/>
    <rect x="${x0 + i * (x1 - x0) * 0.34 + 18}" y="${h * 0.14}" width="${(x1 - x0) * 0.12}" height="${h * 0.04}" rx="6" fill="${i === 1 ? P.a : P.i}" fill-opacity="${i === 1 ? 0.9 : 0.35}"/>`)
  return `${cards.join('')}<line x1="${x0}" y1="${base}" x2="${x1}" y2="${base}" stroke="${P.i}" stroke-opacity="0.2"/>${bars.join('')}<polyline points="${line}" fill="none" stroke="${P.a}" stroke-width="3"/>`
}

const wave: Art = (w, h, v, P) => {
  const r = rnd(v + 7)
  const n = 64
  const bars = Array.from({ length: n }, (_, i) => {
    const amp = (Math.sin(i / 4 + v) * 0.5 + 0.5) * (0.4 + r() * 0.6)
    const bh = h * 0.06 + amp * h * 0.42
    const x = w * 0.1 + (i * w * 0.8) / n
    return `<rect x="${x}" y="${h / 2 - bh / 2}" width="${(w * 0.8) / n - 4}" height="${bh}" rx="3" fill="${i > n * 0.35 && i < n * 0.55 ? P.a : P.i}" fill-opacity="${i > n * 0.35 && i < n * 0.55 ? 0.9 : 0.16}"/>`
  })
  return bars.join('') + `<rect x="${w * 0.38}" y="${h * 0.2}" width="${w * 0.17}" height="${h * 0.6}" rx="12" fill="none" stroke="${P.a}" stroke-opacity="0.6" stroke-dasharray="10 8" stroke-width="2"/>`
}

const rings: Art = (w, h, v, P) => {
  const cx = w * (0.55 + (v % 3) * 0.08)
  const cy = h * 0.5
  return Array.from({ length: 9 }, (_, i) => `<circle cx="${cx}" cy="${cy}" r="${60 + i * 52}" fill="none" stroke="${i === 3 ? P.a : P.i}" stroke-opacity="${i === 3 ? 0.8 : 0.08 + (i % 2) * 0.04}" stroke-width="${i === 3 ? 3 : 1.5}"/>`).join('') + `<circle cx="${cx}" cy="${cy}" r="18" fill="${P.a}"/>`
}

const dots: Art = (w, h, v, P) => {
  const r = rnd(v + 5)
  const out: string[] = []
  for (let x = 40; x < w; x += 48)
    for (let y = 40; y < h; y += 48) {
      const d = Math.hypot(x - w * 0.62, y - h * 0.48) / Math.max(w, h)
      const on = r() > 0.86 && d < 0.35
      out.push(`<circle cx="${x}" cy="${y}" r="${on ? 7 : 2.4}" fill="${on ? P.a : P.i}" fill-opacity="${on ? 0.9 : Math.max(0.05, 0.3 - d)}"/>`)
    }
  return out.join('')
}

const blocks: Art = (w, h, v, P) => {
  const r = rnd(v + 13)
  const out: string[] = []
  const s = 72
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(r() * (w / s)) * s
    const y = Math.floor(r() * (h / s)) * s
    out.push(`<rect x="${x}" y="${y}" width="${s * (r() > 0.7 ? 2 : 1) - 8}" height="${s - 8}" rx="10" fill="${r() > 0.82 ? P.a : P.i}" fill-opacity="${0.08 + r() * 0.2}"/>`)
  }
  return out.join('')
}

const arches: Art = (w, h, _v, P) =>
  Array.from({ length: 7 }, (_, i) => {
    const x = w * 0.1 + i * w * 0.12
    return `<path d="M${x} ${h} V ${h * 0.45} a ${w * 0.05} ${w * 0.05} 0 0 1 ${w * 0.1} 0 V ${h}" fill="${i === 4 ? P.a : P.c}" fill-opacity="${i === 4 ? 0.85 : 1}" stroke="${P.i}" stroke-opacity="0.12"/>`
  }).join('')

const docs: Art = (w, h, _v, P) =>
  [0, 1, 2].map((i) => {
    const x = w * 0.3 + i * 46
    const y = h * 0.16 + i * 40
    const pw = w * 0.32
    const ph = h * 0.62
    const lines = [0.2, 0.28, 0.36, 0.44, 0.52, 0.6].map((t, j) => `<rect x="${x + 28}" y="${y + ph * t}" width="${pw * (j === 2 && i === 2 ? 0.5 : 0.7 - (j % 3) * 0.12)}" height="10" rx="5" fill="${j === 2 && i === 2 ? P.a : P.i}" fill-opacity="${j === 2 && i === 2 ? 0.9 : 0.2}"/>`)
    return `<rect x="${x}" y="${y}" width="${pw}" height="${ph}" rx="18" fill="${P.c}" stroke="${P.i}" stroke-opacity="${0.1 + i * 0.05}"/>${i === 2 ? lines.join('') : ''}`
  }).join('')

const portrait: Art = (w, h, _v, P) => `<circle cx="${w / 2}" cy="${h * 0.38}" r="${w * 0.16}" fill="${P.c}" stroke="${P.i}" stroke-opacity="0.14"/>
  <path d="M${w * 0.18} ${h} C ${w * 0.2} ${h * 0.66}, ${w * 0.8} ${h * 0.66}, ${w * 0.82} ${h} Z" fill="${P.c}" stroke="${P.i}" stroke-opacity="0.14"/>
  <circle cx="${w / 2}" cy="${h * 0.38}" r="${w * 0.22}" fill="none" stroke="${P.a}" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="6 10"/>`

/**
 * Where a photo of people goes (the hero): three figures at a desk in front of office windows.
 * Drawn shapes only, so it is clearly not a real photo.
 */
const people: Art = (w, h, _v, P) => {
  const person = (cx: number, hy: number, r: number, opacity: number) =>
    `<g opacity="${opacity}"><circle cx="${cx}" cy="${hy}" r="${r}" fill="${P.i}" fill-opacity="0.13" stroke="${P.i}" stroke-opacity="0.35" stroke-width="2"/>
    <path d="M${cx - 1.9 * r} ${h} L ${cx - 1.9 * r} ${hy + 2.4 * r} Q ${cx - 1.9 * r} ${hy + 1.45 * r} ${cx - 1.0 * r} ${hy + 1.4 * r} L ${cx + 1.0 * r} ${hy + 1.4 * r} Q ${cx + 1.9 * r} ${hy + 1.45 * r} ${cx + 1.9 * r} ${hy + 2.4 * r} L ${cx + 1.9 * r} ${h} Z" fill="${P.i}" fill-opacity="0.1" stroke="${P.i}" stroke-opacity="0.35" stroke-width="2"/></g>`
  const windows = [0, 1, 2, 3]
    .map((i) => `<rect x="${w * (0.05 + i * 0.235)}" y="${h * 0.06}" width="${w * 0.2}" height="${h * 0.5}" rx="10" fill="${P.i}" fill-opacity="0.04" stroke="${P.i}" stroke-opacity="0.12"/>`)
    .join('')
  const desk = `<rect x="0" y="${h * 0.8}" width="${w}" height="${h * 0.2}" fill="${P.d}"/><line x1="0" y1="${h * 0.8}" x2="${w}" y2="${h * 0.8}" stroke="${P.i}" stroke-opacity="0.16" stroke-width="2"/>`
  const laptop = `<path d="M${w * 0.36} ${h * 0.8} L ${w * 0.39} ${h * 0.68} L ${w * 0.61} ${h * 0.68} L ${w * 0.64} ${h * 0.8} Z" fill="${P.c}" stroke="${P.i}" stroke-opacity="0.2" stroke-width="2"/><circle cx="${w * 0.5}" cy="${h * 0.74}" r="${w * 0.012}" fill="${P.a}"/>`
  return windows + person(w * 0.22, h * 0.36, w * 0.07, 0.55) + person(w * 0.79, h * 0.34, w * 0.075, 0.55) + person(w * 0.5, h * 0.4, w * 0.1, 1) + desk + laptop
}

/** The hero's abstract picture: a glowing core inside three tilted rings. */
const core: Art = (w, h, _v, P) => {
  const cx = w / 2
  const cy = h / 2
  const r = Math.min(w, h) * 0.38
  const tilts = [0, 60, 120]
  const rings = tilts.map((rot, i) => `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.34}" transform="rotate(${rot} ${cx} ${cy})" fill="none" stroke="${i === 0 ? P.a : P.i}" stroke-opacity="${i === 0 ? 0.75 : 0.22}" stroke-width="${i === 0 ? 3 : 2}"/>`)
  const beads = tilts.map((rot, i) => {
    const a = ((40 + i * 95) * Math.PI) / 180
    const t = (rot * Math.PI) / 180
    const x = cx + r * Math.cos(a) * Math.cos(t) - r * 0.34 * Math.sin(a) * Math.sin(t)
    const y = cy + r * Math.cos(a) * Math.sin(t) + r * 0.34 * Math.sin(a) * Math.cos(t)
    return `<circle cx="${x}" cy="${y}" r="${i === 0 ? 11 : 7}" fill="${i === 0 ? P.a : P.i}" fill-opacity="${i === 0 ? 1 : 0.6}"/>`
  })
  return `<defs><radialGradient id="core" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${P.a}" stop-opacity="0.9"/><stop offset="0.3" stop-color="${P.a}" stop-opacity="0.32"/><stop offset="1" stop-color="${P.a}" stop-opacity="0"/></radialGradient></defs>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.95}" fill="url(#core)"/>
  ${rings.join('')}${beads.join('')}
  <circle cx="${cx}" cy="${cy}" r="${r * 0.13}" fill="${P.hi}" fill-opacity="0.95" stroke="${P.a}" stroke-opacity="0.5" stroke-width="2"/>`
}

/** Forecasting: the past as a calm line, the future as a mint line inside a widening band. */
const trend: Art = (w, h, v, P) => {
  const x0 = w * 0.1
  const x1 = w * 0.9
  const now = w * 0.58
  const base = h * 0.82
  const past = Array.from({ length: 15 }, (_, i) => [x0 + ((now - x0) * i) / 14, h * (0.6 - 0.1 * Math.sin(i / 2.1 + v) - i * 0.009)] as const)
  const [lx, ly] = past[past.length - 1]!
  const future = Array.from({ length: 9 }, (_, i) => [lx + ((x1 - lx) * i) / 8, ly - h * (0.018 * i + 0.03 * Math.sin(i / 1.6))] as const)
  const band = [...future.map(([x, y], i) => `${x},${y - h * 0.024 * i}`), ...[...future].reverse().map(([x, y], i) => `${x},${y + h * 0.024 * (future.length - 1 - i)}`)].join(' ')
  const bars = Array.from({ length: 28 }, (_, i) => {
    const bh = h * (0.03 + 0.07 * (Math.sin((i / 28) * Math.PI * 4 + v) * 0.5 + 0.5))
    const x = x0 + ((x1 - x0) * i) / 28
    return `<rect x="${x}" y="${base - bh}" width="${((x1 - x0) / 28) * 0.6}" height="${bh}" rx="3" fill="${i % 7 === 3 ? P.a : P.i}" fill-opacity="${i % 7 === 3 ? 0.8 : 0.12}"/>`
  })
  return `<line x1="${x0}" y1="${base}" x2="${x1}" y2="${base}" stroke="${P.i}" stroke-opacity="0.2"/>${bars.join('')}
  <polygon points="${band}" fill="${P.a}" fill-opacity="0.12"/>
  <polyline points="${past.map(([x, y]) => `${x},${y}`).join(' ')}" fill="none" stroke="${P.i}" stroke-opacity="0.55" stroke-width="3"/>
  <polyline points="${future.map(([x, y]) => `${x},${y}`).join(' ')}" fill="none" stroke="${P.a}" stroke-width="3" stroke-dasharray="12 8"/>
  <line x1="${now}" y1="${h * 0.12}" x2="${now}" y2="${base}" stroke="${P.i}" stroke-opacity="0.3" stroke-dasharray="6 8"/>
  <circle cx="${lx}" cy="${ly}" r="9" fill="${P.a}"/>`
}

/** Risk: a field of hexagons with one cell lit, behind a shield outline. */
const shield: Art = (w, h, v, P) => {
  const s = Math.min(w, h) * 0.05
  const hex = (x: number, y: number) => Array.from({ length: 6 }, (_, k) => `${x + s * Math.cos(((60 * k + 30) * Math.PI) / 180)},${y + s * Math.sin(((60 * k + 30) * Math.PI) / 180)}`).join(' ')
  const cells: string[] = []
  const lit = 7 + (v % 5)
  let n = 0
  for (let row = 0, y = s; y < h + s; row++, y += s * 1.5)
    for (let x = row % 2 ? s * 0.87 : 0; x < w + s; x += s * 1.74) {
      const d = Math.hypot(x - w * 0.5, y - h * 0.5) / Math.max(w, h)
      if (d > 0.42) continue
      const on = n++ === lit * 9
      cells.push(`<polygon points="${hex(x, y)}" fill="${on ? P.a : 'none'}" fill-opacity="${on ? 0.85 : 0}" stroke="${on ? P.a : P.i}" stroke-opacity="${on ? 1 : Math.max(0.04, 0.22 - d * 0.45)}" stroke-width="1.5"/>`)
    }
  const cx = w / 2
  const cy = h / 2
  const H = Math.min(w, h) * 0.32
  const W = H * 0.78
  return `${cells.join('')}<path d="M${cx} ${cy - H} L ${cx + W} ${cy - H * 0.68} L ${cx + W} ${cy + H * 0.05} Q ${cx + W} ${cy + H * 0.62} ${cx} ${cy + H} Q ${cx - W} ${cy + H * 0.62} ${cx - W} ${cy + H * 0.05} L ${cx - W} ${cy - H * 0.68} Z" fill="${P.c}" fill-opacity="0.7" stroke="${P.a}" stroke-opacity="0.8" stroke-width="3"/>
  <path d="M${cx - W * 0.36} ${cy + H * 0.02} L ${cx - W * 0.06} ${cy + H * 0.3} L ${cx + W * 0.42} ${cy - H * 0.24}" fill="none" stroke="${P.i}" stroke-opacity="0.8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
}

/** Computer vision: a lens with a scan line and a bracketed object. */
const lens: Art = (w, h, v, P) => {
  const cx = w * (0.5 + ((v % 3) - 1) * 0.04)
  const cy = h / 2
  const r = Math.min(w, h) * 0.36
  const shapes = [
    { x: cx - r * 0.45, y: cy - r * 0.2, s: r * 0.26, on: false },
    { x: cx + r * 0.12, y: cy - r * 0.05, s: r * 0.34, on: true },
    { x: cx - r * 0.1, y: cy + r * 0.38, s: r * 0.2, on: false },
  ]
  const bracket = (x: number, y: number, s: number) => {
    const k = s * 0.35
    const a = s * 0.75
    return [
      `M${x - a} ${y - a + k} V ${y - a} H ${x - a + k}`,
      `M${x + a - k} ${y - a} H ${x + a} V ${y - a + k}`,
      `M${x + a} ${y + a - k} V ${y + a} H ${x + a - k}`,
      `M${x - a + k} ${y + a} H ${x - a} V ${y + a - k}`,
    ].map((d) => `<path d="${d}" fill="none" stroke="${P.a}" stroke-width="3" stroke-linecap="round"/>`).join('')
  }
  return `<defs><clipPath id="lens"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs>
  <circle cx="${cx}" cy="${cy}" r="${r * 1.22}" fill="none" stroke="${P.i}" stroke-opacity="0.08" stroke-width="2"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${P.c}" fill-opacity="0.75" stroke="${P.i}" stroke-opacity="0.25" stroke-width="2"/>
  <g clip-path="url(#lens)">
    ${Array.from({ length: 9 }, (_, i) => `<line x1="${cx - r + (i * r) / 4}" y1="${cy - r}" x2="${cx - r + (i * r) / 4}" y2="${cy + r}" stroke="${P.i}" stroke-opacity="0.06"/><line x1="${cx - r}" y1="${cy - r + (i * r) / 4}" x2="${cx + r}" y2="${cy - r + (i * r) / 4}" stroke="${P.i}" stroke-opacity="0.06"/>`).join('')}
    ${shapes.map((p) => `<rect x="${p.x - p.s / 2}" y="${p.y - p.s / 2}" width="${p.s}" height="${p.s}" rx="${p.s * 0.22}" fill="${P.i}" fill-opacity="${p.on ? 0.22 : 0.1}"/>`).join('')}
    <rect x="${cx - r}" y="${cy - r * 0.16}" width="${r * 2}" height="${r * 0.12}" fill="${P.a}" fill-opacity="0.12"/>
    <line x1="${cx - r}" y1="${cy - r * 0.1}" x2="${cx + r}" y2="${cy - r * 0.1}" stroke="${P.a}" stroke-opacity="0.8" stroke-width="2"/>
  </g>
  ${bracket(shapes[1]!.x, shapes[1]!.y, shapes[1]!.s)}`
}

/** Private AI: a server stack kept inside a closed ring. */
const vault: Art = (w, h, _v, P) => {
  const cx = w / 2
  const cy = h / 2
  const r = Math.min(w, h) * 0.4
  const uw = r * 0.95
  const uh = r * 0.2
  const units = Array.from({ length: 5 }, (_, i) => {
    const y = cy - uh * 2.75 + i * uh * 1.15
    return `<rect x="${cx - uw / 2}" y="${y}" width="${uw}" height="${uh}" rx="${uh * 0.25}" fill="${P.c}" stroke="${P.i}" stroke-opacity="0.2"/>
    <circle cx="${cx - uw / 2 + uh * 0.5}" cy="${y + uh / 2}" r="${uh * 0.12}" fill="${i === 2 ? P.a : P.i}" fill-opacity="${i === 2 ? 1 : 0.4}"/>
    ${[0, 1, 2].map((j) => `<rect x="${cx + uw * (0.06 + j * 0.13)}" y="${y + uh * 0.42}" width="${uw * 0.08}" height="${uh * 0.16}" rx="${uh * 0.08}" fill="${P.i}" fill-opacity="0.25"/>`).join('')}`
  })
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${P.a}" stroke-opacity="0.7" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 1.18}" fill="none" stroke="${P.i}" stroke-opacity="0.08" stroke-width="2"/>
  ${units.join('')}`
}

/** Knowledge: shelves of cards, one of them found. */
const shelves: Art = (w, h, v, P) => {
  const r = rnd(v + 17)
  const out: string[] = []
  const x0 = w * 0.14
  const x1 = w * 0.86
  ;[0.34, 0.58, 0.82].forEach((base, row) => {
    out.push(`<line x1="${x0 - 20}" y1="${h * base}" x2="${x1 + 20}" y2="${h * base}" stroke="${P.i}" stroke-opacity="0.2" stroke-width="2"/>`)
    let x = x0
    let i = 0
    while (x < x1 - 30) {
      const cw = w * (0.022 + r() * 0.02)
      const ch = h * (0.12 + r() * 0.07)
      const on = row === 1 && i === 7
      out.push(`<rect x="${x}" y="${h * base - ch}" width="${cw}" height="${ch}" rx="5" fill="${on ? P.a : P.c}" fill-opacity="${on ? 0.9 : 1}" stroke="${P.i}" stroke-opacity="${on ? 0 : 0.16}"/>`)
      x += cw + 8
      i++
    }
  })
  return out.join('')
}

/** A wide scene for the gallery banners: flowing lines with points along the bright one. */
const streams: Art = (w, h, v, P) => {
  const r = rnd(v + 23)
  const lines = Array.from({ length: 6 }, (_, i) => {
    const y0 = h * (0.25 + i * 0.1)
    const a = h * (0.06 + r() * 0.1)
    const d = `M0 ${y0} C ${w * 0.25} ${y0 - a}, ${w * 0.4} ${y0 + a}, ${w * 0.6} ${y0} S ${w * 0.85} ${y0 - a}, ${w} ${y0 + a * 0.3}`
    const on = i === 2
    return `<path d="${d}" fill="none" stroke="${on ? P.a : P.i}" stroke-opacity="${on ? 0.85 : 0.12}" stroke-width="${on ? 3 : 2}"/>`
  })
  const y = h * 0.45
  const pts = [0.18, 0.42, 0.66, 0.86].map((f) => `<circle cx="${w * f}" cy="${y + Math.sin(f * 9 + v) * h * 0.04}" r="${f === 0.66 ? 12 : 7}" fill="${f === 0.66 ? P.a : P.c}" stroke="${P.a}" stroke-width="2"/>`)
  return lines.join('') + pts.join('')
}

/** The services page: shapes linked like a constellation. */
const constellation: Art = (w, h, v, P) => {
  const r = rnd(v + 29)
  const pts = Array.from({ length: 16 }, () => ({ x: w * (0.1 + r() * 0.8), y: h * (0.12 + r() * 0.76) }))
  const links: string[] = []
  pts.forEach((p, i) => {
    const near = pts
      .map((q, j) => ({ j, d: Math.hypot(p.x - q.x, p.y - q.y) }))
      .filter((q) => q.j > i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
    near.forEach(({ j }) => links.push(`<line x1="${p.x}" y1="${p.y}" x2="${pts[j]!.x}" y2="${pts[j]!.y}" stroke="${P.i}" stroke-opacity="0.16" stroke-width="1.5"/>`))
  })
  const nodes = pts.map((p, i) => {
    const on = i % 5 === 0
    return on
      ? `<circle cx="${p.x}" cy="${p.y}" r="26" fill="${P.a}" fill-opacity="0.12"/><rect x="${p.x - 14}" y="${p.y - 14}" width="28" height="28" rx="8" fill="${P.a}"/>`
      : `<rect x="${p.x - 9}" y="${p.y - 9}" width="18" height="18" rx="5" fill="${P.c}" stroke="${P.i}" stroke-opacity="0.35"/>`
  })
  return links.join('') + nodes.join('')
}

/** Behind a call to action: a soft horizon of light. */
const horizon: Art = (w, h, _v, P) => {
  const lines = Array.from({ length: 9 }, (_, i) => {
    const y = h * (0.62 + i * i * 0.006)
    return `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${P.i}" stroke-opacity="${0.05 + i * 0.01}"/>`
  })
  const rays = Array.from({ length: 13 }, (_, i) => {
    const x = (w * i) / 12
    return `<line x1="${w / 2}" y1="${h * 0.62}" x2="${w / 2 + (x - w / 2) * 2.2}" y2="${h}" stroke="${P.i}" stroke-opacity="0.06"/>`
  })
  return `<defs><radialGradient id="horizon" cx="50%" cy="100%" r="60%"><stop offset="0" stop-color="${P.a}" stop-opacity="0.45"/><stop offset="1" stop-color="${P.a}" stop-opacity="0"/></radialGradient></defs>
  <rect x="0" y="${h * 0.3}" width="${w}" height="${h * 0.7}" fill="url(#horizon)"/>${lines.join('')}${rays.join('')}
  <line x1="0" y1="${h * 0.62}" x2="${w}" y2="${h * 0.62}" stroke="${P.a}" stroke-opacity="0.5" stroke-width="2"/>`
}

/** Which drawing a label gets, first match wins. Gallery banners ("… scene") get a wide scene. */
const arts: [RegExp, Art][] = [
  [/\bscene\b/, streams],
  [/people/, people],
  [/founder|photo|team/, portrait],
  [/\bcore\b/, core],
  [/constellation/, constellation],
  [/\bglow\b|\bcta\b/, horizon],
  [/chat|assistant|support/, chat],
  [/knowledge|librar/, shelves],
  [/automation|workflow/, nodes],
  [/dashboard|report|operations|analytics/, chart],
  [/forecast|demand|trend/, trend],
  [/risk|shield|fraud/, shield],
  [/vision|lens|camera/, lens],
  [/private|server|vault/, vault],
  [/model|call|audio/, wave],
  [/retail|commerce/, blocks],
  [/utilit|water/, rings],
  [/health/, dots],
  [/education|training/, arches],
  [/logistic|transport/, nodes],
  [/professional|contract|document/, docs],
]

const pickArt = (label: string, variant: number): Art => {
  const l = label.toLowerCase()
  return arts.find(([re]) => re.test(l))?.[1] ?? [rings, dots, blocks, chart][variant % 4]!
}

/** The call to action is a dark band, so the picture behind it is drawn dark. */
const paletteFor = (label: string) => (/\bglow\b|\bcta\b/i.test(label) ? DARK : LIGHT)

export const placeholderPNG = async (label: string, opts: { width?: number; height?: number; variant?: number } = {}) => {
  const width = opts.width ?? 1600
  const height = opts.height ?? 1000
  const v = (opts.variant ?? 0) + (/\bdetail\b/i.test(label) ? 7 : 0)
  const P = paletteFor(label)
  const art = pickArt(label, v)(width, height, v, P)
  const cell = 64
  const grid: string[] = []
  for (let x = 0; x <= width; x += cell) grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="${height}"/>`)
  for (let y = 0; y <= height; y += cell) grid.push(`<line x1="0" y1="${y}" x2="${width}" y2="${y}"/>`)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <radialGradient id="g" cx="70%" cy="20%" r="90%"><stop offset="0" stop-color="${P.bg[0]}"/><stop offset="1" stop-color="${P.bg[1]}"/></radialGradient>
    <radialGradient id="glow" cx="60%" cy="45%" r="45%"><stop offset="0" stop-color="${P.glow}" stop-opacity="0.16"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>
  <g stroke="${P.i}" stroke-opacity="${P.grid}" stroke-width="1">${grid.join('')}</g>
  ${art}
</svg>`
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
}
