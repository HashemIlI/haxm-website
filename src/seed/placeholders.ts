import sharp from 'sharp'

/**
 * Generates clearly marked placeholder images in the brand colours.
 * Replace them from the dashboard (Media) with real screenshots and photos.
 */
export const placeholderPNG = async (label: string, opts: { width?: number; height?: number; variant?: number } = {}) => {
  const width = opts.width ?? 1600
  const height = opts.height ?? 1000
  const v = opts.variant ?? 0
  const cell = 64
  const lines: string[] = []
  for (let x = 0; x <= width; x += cell) lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${height}"/>`)
  for (let y = 0; y <= height; y += cell) lines.push(`<line x1="0" y1="${y}" x2="${width}" y2="${y}"/>`)
  // a few mint squares, positioned differently per variant
  const squares = Array.from({ length: 7 }, (_, i) => {
    const cx = ((i * 5 + v * 3) % Math.floor(width / cell)) * cell
    const cy = ((i * 3 + v * 2) % Math.floor(height / cell)) * cell
    const o = 0.08 + ((i + v) % 4) * 0.05
    return `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" fill="#2FD3A1" fill-opacity="${o}"/>`
  }).join('')
  const s = Math.min(width, height) / 5
  const mx = width / 2 - s / 2
  const my = height / 2 - s / 2 - 40
  // the X mark from the brand kit, scaled
  const mark = `<g transform="translate(${mx} ${my}) scale(${s / 10})">
    <path d="M0 0L3.4 4.59L3.4 3.4L6.6 3.4L6.6 4.59L10 0L7.4 0L5 3.24L2.6 0Z" fill="#2FD3A1"/>
    <path d="M0 10L2.6 10L5 6.76L7.4 10L10 10L6.6 5.41L6.6 6.6L3.4 6.6L3.4 5.41Z" fill="#2FD3A1"/>
    <path d="M6 4L6 6L4 6L4 4Z" fill="#ECEFF2"/></g>`
  const safe = label.replace(/[<>&"]/g, '')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs><radialGradient id="g" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#1B2026"/><stop offset="1" stop-color="#101316"/></radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g stroke="#ECEFF2" stroke-opacity="0.06" stroke-width="1">${lines.join('')}</g>
  ${squares}
  ${mark}
  <text x="50%" y="${my + s + 90}" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="${Math.round(width / 28)}" fill="#ECEFF2" fill-opacity="0.85">${safe}</text>
  <text x="50%" y="${my + s + 90 + width / 22}" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="${Math.round(width / 52)}" fill="#8A939E" letter-spacing="4">PLACEHOLDER · REPLACE FROM DASHBOARD</text>
  <rect x="12" y="12" width="${width - 24}" height="${height - 24}" fill="none" stroke="#2FD3A1" stroke-opacity="0.5" stroke-width="3" stroke-dasharray="18 14" rx="18"/>
</svg>`
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
}
