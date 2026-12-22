import type { CollectionSlug, PayloadHandler, PayloadRequest, Plugin } from 'payload'
import { getSanitizedUploadFilename } from 'payload/shared'

import { videoFileName } from './fileNames'

/**
 * The first free file name in a collection: "intro.mp4", else "intro-1.mp4", "intro-2.mp4"…
 * Any file of that name counts, whatever its folder.
 */
const freeName = async (req: PayloadRequest, collection: CollectionSlug, wanted: string) => {
  const dot = wanted.lastIndexOf('.')
  const [base, ext] = dot > 0 ? [wanted.slice(0, dot), wanted.slice(dot)] : [wanted, '']
  for (let n = 0; ; n++) {
    const filename = n ? `${base}-${n}${ext}` : wanted
    const { totalDocs } = await req.payload.count({ collection, where: { filename: { equals: filename } }, overrideAccess: true, req })
    if (!totalDocs) return filename
  }
}

const withFreeName =
  (handler: PayloadHandler): PayloadHandler =>
  async (req) => {
    if (req.user && req.json && req.searchParams.get('issue-client-upload') === '1') {
      const body = await req.json().catch(() => ({}))
      const collection = body?.collectionSlug as CollectionSlug | undefined
      if (collection && typeof body.filename === 'string' && req.payload.collections[collection]?.config.upload) {
        body.filename = await freeName(req, collection, videoFileName(getSanitizedUploadFilename(body.filename)))
      }
      // The body can be read only once: the upload route gets it from here.
      req.json = async () => body
    }
    return handler(req)
  }

/**
 * Browser uploads to Vercel Blob (the videos) go wrong in Payload 3.97 when a file has the name of one
 * already uploaded: the browser stores it under that name, as if it replaced the other file, but Payload
 * saves it as "name-1.mp4", so its address leads nowhere. Giving each file a free name before its upload
 * starts keeps the two in step, for a new video and for a file replaced in place. Add after the
 * storage plugin, which adds the upload route.
 */
export const freeClientUploadNames: Plugin = (config) => ({
  ...config,
  endpoints: config.endpoints?.map((endpoint) =>
    endpoint.path.startsWith('/vercel-blob-client-upload-route') ? { ...endpoint, handler: withFreeName(endpoint.handler) } : endpoint,
  ),
})
