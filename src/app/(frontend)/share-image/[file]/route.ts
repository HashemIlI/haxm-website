import config from '@payload-config'
import sharp from 'sharp'

import { pictureFile } from '@/lib/pictureFile'
import { shareImageSize } from '@/lib/shareImage'

/** WhatsApp asks for less than 600 KB. Half of that is plenty for this size, and leaves room for stricter apps. */
const maxBytes = 300_000

/** Nearly every picture fits at the first quality. The others are for one that is all fine detail. */
const qualities = [80, 65, 50, 35]

/**
 * An uploaded picture as social apps want it beside a link: a JPEG of 1200 × 630 that is never too large.
 * The uploads themselves are often PNG files of more than a megabyte, which WhatsApp leaves out.
 * It opens nothing that /api/media/file/<name> does not, because that is where the original comes from.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const original = await pictureFile(config, (await params).file.replace(/\.jpg$/, ''))
  if (original.status !== 200) return new Response('Not found', { status: 404 })

  const picture = sharp(await original.arrayBuffer())
    .autoOrient()
    .resize({ ...shareImageSize, fit: 'cover' })
    .flatten({ background: '#ECEFF2' }) // Cloud behind a transparent picture, since JPEG has no transparency.
  let jpeg = Buffer.alloc(0)
  for (const quality of qualities) {
    jpeg = await picture.clone().jpeg({ quality, mozjpeg: true }).toBuffer()
    if (jpeg.length <= maxBytes) break
  }

  return new Response(new Uint8Array(jpeg), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Content-Length': String(jpeg.length),
      // A changed picture gets a new address, so this one can be kept for good. s-maxage is for Vercel's cache.
      'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
    },
  })
}
