import path from 'path'

/**
 * Uploads get names in Latin letters and digits. The Blob plugin copies a file's name into an HTTP header, which
 * can't hold Arabic letters as they are: tried against a stand-in for Vercel Blob, a picture with an Arabic name
 * did not load and a video was not saved.
 */
const latinName = (name: string, nameless: string, ending = '') => {
  const { name: base, ext } = path.parse(name)
  return `${base.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || nameless}${ending}${ext}`
}

/** "Our video.mp4" becomes "Our-video.mp4", and "فيديو.mp4" becomes "video.mp4". */
export const videoFileName = (name: string) => latinName(name, 'video')

/** The time at the end of a picture's name: "-20261222T054107Z". */
const timeInName = /-\d{8}T\d{6}Z(-\d+)?(?=\.\w+$|$)/

/** "Team photo.png" becomes "Team-photo-20261222T054107Z.png", a name that no other picture had before. */
export const pictureFileName = (name: string) => {
  const time = new Date().toISOString().replace(/[-:]|\.\d+/g, '')
  return latinName(name.replace(timeInName, ''), 'picture', `-${time}`)
}
