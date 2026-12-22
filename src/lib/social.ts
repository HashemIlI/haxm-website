/** Social networks offered in Site settings, with their names as each brand writes them. */
export const socialPlatforms = {
  linkedin: 'LinkedIn',
  x: 'X',
  github: 'GitHub',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  facebook: 'Facebook',
} as const

export type SocialPlatform = keyof typeof socialPlatforms

export const socialLabel = (platform: string) => socialPlatforms[platform as SocialPlatform] ?? platform
