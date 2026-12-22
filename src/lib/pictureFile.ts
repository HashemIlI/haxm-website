import { handleEndpoints, type SanitizedConfig } from 'payload'

/**
 * An uploaded picture's file, from the disk or from Vercel Blob, as Payload gives it to any visitor. It is read
 * inside the server: no request goes to the site's own address, which a preview keeps behind Vercel's sign-in.
 */
export const pictureFile = (config: Promise<SanitizedConfig> | SanitizedConfig, filename: string) => {
  const path = `/api/media/file/${encodeURIComponent(filename)}`
  return handleEndpoints({ config, path, request: new Request(new URL(path, 'http://localhost')) })
}
