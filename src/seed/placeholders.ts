import sharp from 'sharp'

/**
 * Temporary pictures in the brand colours: abstract compositions that hint at
 * the subject (a chat, a workflow, a dashboard, a waveform…) without any text,
 * so they read well in both languages. The site marks them "Placeholder image";
 * replace them from the dashboard (Media) with real screenshots and photos.
 */
const MINT = '#2FD3A1'
const CLOUD = '#ECEFF2'

type Art = (w: number, h: number, v: number) => string

const rnd = (seed: number) => {
  let x = seed * 9301 + 49297
  return () => {
    x = (x * 9301 + 49297) % 233280
    return x / 233280
  }
}

const chat: Art = (w, h) => {
  const cx = w / 2
  const bw = w * 0.46
  const rows = [
    { x: cx - bw * 0.1, y: h * 0.22, w: bw * 0.7, h: h * 0.1, fill: MINT, o: 0.9 },
    { x: cx - bw * 0.62, y: h * 0.38, w: bw, h: h * 0.2, fill: CLOUD, o: 0.1 },
    { x: cx - bw * 0.1, y: h * 0.64, w: bw * 0.55, h: h * 0.1, fill: MINT, o: 0.9 },
  ]
  const lines = [0.43, 0.48, 0.53].map((y, i) => `<rect x="${cx - bw * 0.56}" y="${h * y}" width="${bw * (0.8 - i * 0.18)}" height="${h * 0.018}" rx="${h * 0.009}" fill="${CLOUD}" fill-opacity="0.35"/>`)
  return `<rect x="${cx - bw * 0.75}" y="${h * 0.12}" width="${bw * 1.5}" height="${h * 0.74}" rx="28" fill="#1B2026" stroke="${CLOUD}" stroke-opacity="0.12"/>
  ${rows.map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${r.h / 2.6}" fill="${r.fill}" fill-opacity="${r.o}"/>`).join('')}
  ${lines.join('')}
  <rect x="${cx - bw * 0.56}" y="${h * 0.555}" width="${bw * 0.34}" height="${h * 0.032}" rx="${h * 0.016}" fill="none" stroke="${MINT}" stroke-width="2"/>`
}

const nodes: Art = (w, h, v) => {
  const r = rnd(v + 3)
  const pts = Array.from({ length: 7 }, (_, i) => ({ x: w * (0.15 + (i / 6) * 0.7), y: h * (0.3 + r() * 0.4) }))
  const links = pts.slice(1).map((p, i) => {
    const a = pts[i]!
    const mx = (a.x + p.x) / 2
    return `<path d="M${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${p.y}, ${p.x} ${p.y}" stroke="${MINT}" stroke-opacity="0.55" stroke-width="2.5" fill="none" stroke-dasharray="8 8"/>`
  })
  const boxes = pts.map((p, i) => `<rect x="${p.x - 34}" y="${p.y - 34}" width="68" height="68" rx="16" fill="${i % 3 === 0 ? MINT : '#1B2026'}" fill-opacity="${i % 3 === 0 ? 0.9 : 1}" stroke="${CLOUD}" stroke-opacity="0.15"/>
    <rect x="${p.x - 14}" y="${p.y - 3}" width="28" height="6" rx="3" fill="${i % 3 === 0 ? '#101316' : CLOUD}" fill-opacity="${i % 3 === 0 ? 0.6 : 0.4}"/>`)
  return links.join('') + boxes.join('')
}

const chart: Art = (w, h, v) => {
  const r = rnd(v + 11)
  const x0 = w * 0.14
  const x1 = w * 0.86
  const base = h * 0.78
  const n = 12
  const step = (x1 - x0) / n
  const bars = Array.from({ length: n }, (_, i) => {
    const bh = h * (0.12 + r() * 0.42)
    return `<rect x="${x0 + i * step + step * 0.18}" y="${base - bh}" width="${step * 0.64}" height="${bh}" rx="6" fill="${i === n - 3 ? MINT : CLOUD}" fill-opacity="${i === n - 3 ? 0.95 : 0.12}"/>`
  })
  const line = Array.from({ length: n + 1 }, (_, i) => `${x0 + i * step},${h * (0.42 - Math.sin(i / 2 + v) * 0.08 - i * 0.012)}`).join(' ')
  const cards = [0, 1, 2].map((i) => `<rect x="${x0 + i * (x1 - x0) * 0.34}" y="${h * 0.1}" width="${(x1 - x0) * 0.3}" height="${h * 0.12}" rx="14" fill="#1B2026" stroke="${CLOUD}" stroke-opacity="0.12"/>
    <rect x="${x0 + i * (x1 - x0) * 0.34 + 18}" y="${h * 0.14}" width="${(x1 - x0) * 0.12}" height="${h * 0.04}" rx="6" fill="${i === 1 ? MINT : CLOUD}" fill-opacity="${i === 1 ? 0.9 : 0.35}"/>`)
  return `${cards.join('')}<line x1="${x0}" y1="${base}" x2="${x1}" y2="${base}" stroke="${CLOUD}" stroke-opacity="0.2"/>${bars.join('')}<polyline points="${line}" fill="none" stroke="${MINT}" stroke-width="3"/>`
}

const wave: Art = (w, h, v) => {
  const r = rnd(v + 7)
  const n = 64
  const bars = Array.from({ length: n }, (_, i) => {
    const amp = (Math.sin(i / 4 + v) * 0.5 + 0.5) * (0.4 + r() * 0.6)
    const bh = h * 0.06 + amp * h * 0.42
    const x = w * 0.1 + (i * w * 0.8) / n
    return `<rect x="${x}" y="${h / 2 - bh / 2}" width="${(w * 0.8) / n - 4}" height="${bh}" rx="3" fill="${i > n * 0.35 && i < n * 0.55 ? MINT : CLOUD}" fill-opacity="${i > n * 0.35 && i < n * 0.55 ? 0.9 : 0.16}"/>`
  })
  return bars.join('') + `<rect x="${w * 0.38}" y="${h * 0.2}" width="${w * 0.17}" height="${h * 0.6}" rx="12" fill="none" stroke="${MINT}" stroke-opacity="0.6" stroke-dasharray="10 8" stroke-width="2"/>`
}

const rings: Art = (w, h, v) => {
  const cx = w * (0.55 + (v % 3) * 0.08)
  const cy = h * 0.5
  return Array.from({ length: 9 }, (_, i) => `<circle cx="${cx}" cy="${cy}" r="${60 + i * 52}" fill="none" stroke="${i === 3 ? MINT : CLOUD}" stroke-opacity="${i === 3 ? 0.8 : 0.08 + (i % 2) * 0.04}" stroke-width="${i === 3 ? 3 : 1.5}"/>`).join('') + `<circle cx="${cx}" cy="${cy}" r="18" fill="${MINT}"/>`
}

const dots: Art = (w, h, v) => {
  const r = rnd(v + 5)
  const out: string[] = []
  for (let x = 40; x < w; x += 48)
    for (let y = 40; y < h; y += 48) {
      const d = Math.hypot(x - w * 0.62, y - h * 0.48) / Math.max(w, h)
      const on = r() > 0.86 && d < 0.35
      out.push(`<circle cx="${x}" cy="${y}" r="${on ? 7 : 2.4}" fill="${on ? MINT : CLOUD}" fill-opacity="${on ? 0.9 : Math.max(0.05, 0.3 - d)}"/>`)
    }
  return out.join('')
}

const blocks: Art = (w, h, v) => {
  const r = rnd(v + 13)
  const out: string[] = []
  const s = 72
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(r() * (w / s)) * s
    const y = Math.floor(r() * (h / s)) * s
    out.push(`<rect x="${x}" y="${y}" width="${s * (r() > 0.7 ? 2 : 1) - 8}" height="${s - 8}" rx="10" fill="${r() > 0.82 ? MINT : CLOUD}" fill-opacity="${0.08 + r() * 0.2}"/>`)
  }
  return out.join('')
}

const arches: Art = (w, h) =>
  Array.from({ length: 7 }, (_, i) => {
    const x = w * 0.1 + i * w * 0.12
    return `<path d="M${x} ${h} V ${h * 0.45} a ${w * 0.05} ${w * 0.05} 0 0 1 ${w * 0.1} 0 V ${h}" fill="${i === 4 ? MINT : '#1B2026'}" fill-opacity="${i === 4 ? 0.85 : 1}" stroke="${CLOUD}" stroke-opacity="0.12"/>`
  }).join('')

const docs: Art = (w, h) =>
  [0, 1, 2].map((i) => {
    const x = w * 0.3 + i * 46
    const y = h * 0.16 + i * 40
    const pw = w * 0.32
    const ph = h * 0.62
    const lines = [0.2, 0.28, 0.36, 0.44, 0.52, 0.6].map((t, j) => `<rect x="${x + 28}" y="${y + ph * t}" width="${pw * (j === 2 && i === 2 ? 0.5 : 0.7 - (j % 3) * 0.12)}" height="10" rx="5" fill="${j === 2 && i === 2 ? MINT : CLOUD}" fill-opacity="${j === 2 && i === 2 ? 0.9 : 0.2}"/>`)
    return `<rect x="${x}" y="${y}" width="${pw}" height="${ph}" rx="18" fill="#1B2026" stroke="${CLOUD}" stroke-opacity="${0.1 + i * 0.05}"/>${i === 2 ? lines.join('') : ''}`
  }).join('')

const portrait: Art = (w, h) => `<circle cx="${w / 2}" cy="${h * 0.38}" r="${w * 0.16}" fill="#1B2026" stroke="${CLOUD}" stroke-opacity="0.14"/>
  <path d="M${w * 0.18} ${h} C ${w * 0.2} ${h * 0.66}, ${w * 0.8} ${h * 0.66}, ${w * 0.82} ${h} Z" fill="#1B2026" stroke="${CLOUD}" stroke-opacity="0.14"/>
  <circle cx="${w / 2}" cy="${h * 0.38}" r="${w * 0.22}" fill="none" stroke="${MINT}" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="6 10"/>`

/**
 * Where a photo of people goes (the hero): three figures at a desk in front of office windows.
 * Drawn shapes only, so it is clearly not a real photo.
 */
const people: Art = (w, h) => {
  const person = (cx: number, hy: number, r: number, opacity: number) =>
    `<g opacity="${opacity}"><circle cx="${cx}" cy="${hy}" r="${r}" fill="${CLOUD}" fill-opacity="0.13" stroke="${CLOUD}" stroke-opacity="0.35" stroke-width="2"/>
    <path d="M${cx - 1.9 * r} ${h} L ${cx - 1.9 * r} ${hy + 2.4 * r} Q ${cx - 1.9 * r} ${hy + 1.45 * r} ${cx - 1.0 * r} ${hy + 1.4 * r} L ${cx + 1.0 * r} ${hy + 1.4 * r} Q ${cx + 1.9 * r} ${hy + 1.45 * r} ${cx + 1.9 * r} ${hy + 2.4 * r} L ${cx + 1.9 * r} ${h} Z" fill="${CLOUD}" fill-opacity="0.1" stroke="${CLOUD}" stroke-opacity="0.35" stroke-width="2"/></g>`
  const windows = [0, 1, 2, 3]
    .map((i) => `<rect x="${w * (0.05 + i * 0.235)}" y="${h * 0.06}" width="${w * 0.2}" height="${h * 0.5}" rx="10" fill="${CLOUD}" fill-opacity="0.04" stroke="${CLOUD}" stroke-opacity="0.12"/>`)
    .join('')
  const desk = `<rect x="0" y="${h * 0.8}" width="${w}" height="${h * 0.2}" fill="#101316"/><line x1="0" y1="${h * 0.8}" x2="${w}" y2="${h * 0.8}" stroke="${CLOUD}" stroke-opacity="0.16" stroke-width="2"/>`
  const laptop = `<path d="M${w * 0.36} ${h * 0.8} L ${w * 0.39} ${h * 0.68} L ${w * 0.61} ${h * 0.68} L ${w * 0.64} ${h * 0.8} Z" fill="#1B2026" stroke="${CLOUD}" stroke-opacity="0.2" stroke-width="2"/><circle cx="${w * 0.5}" cy="${h * 0.74}" r="${w * 0.012}" fill="${MINT}"/>`
  return windows + person(w * 0.22, h * 0.36, w * 0.07, 0.55) + person(w * 0.79, h * 0.34, w * 0.075, 0.55) + person(w * 0.5, h * 0.4, w * 0.1, 1) + desk + laptop
}

const pickArt = (label: string, variant: number): Art => {
  const l = label.toLowerCase()
  if (/assistant|support/.test(l)) return chat
  if (/automation|workflow/.test(l)) return nodes
  if (/dashboard|report|operations/.test(l)) return chart
  if (/model|call|audio/.test(l)) return wave
  if (/people/.test(l)) return people
  if (/founder|photo|team/.test(l)) return portrait
  if (/retail|commerce/.test(l)) return blocks
  if (/utilit|water/.test(l)) return rings
  if (/health/.test(l)) return dots
  if (/education|training/.test(l)) return arches
  if (/logistic|transport/.test(l)) return nodes
  if (/professional|contract|document/.test(l)) return docs
  return [rings, dots, blocks, chart][variant % 4]!
}

export const placeholderPNG = async (label: string, opts: { width?: number; height?: number; variant?: number } = {}) => {
  const width = opts.width ?? 1600
  const height = opts.height ?? 1000
  const v = opts.variant ?? 0
  const art = pickArt(label, v)(width, height, v)
  const cell = 64
  const grid: string[] = []
  for (let x = 0; x <= width; x += cell) grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="${height}"/>`)
  for (let y = 0; y <= height; y += cell) grid.push(`<line x1="0" y1="${y}" x2="${width}" y2="${y}"/>`)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <radialGradient id="g" cx="70%" cy="20%" r="90%"><stop offset="0" stop-color="#1B2026"/><stop offset="1" stop-color="#0B0E10"/></radialGradient>
    <radialGradient id="glow" cx="60%" cy="45%" r="45%"><stop offset="0" stop-color="${MINT}" stop-opacity="0.18"/><stop offset="1" stop-color="${MINT}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>
  <g stroke="${CLOUD}" stroke-opacity="0.045" stroke-width="1">${grid.join('')}</g>
  ${art}
</svg>`
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
}
