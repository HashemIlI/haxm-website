import { type AdminTextKey, adminTexts, pick } from '../fields/adminTexts'
import { siteUrl } from './seo'

/** Brand colours. An email carries its own styles, because mail programs load no stylesheet. */
const CLOUD = '#ECEFF2'
const GRAPHITE = '#101316'
const MINT_DARK = '#0E9F72'

export const resetSubject = (language: string) => pick(adminTexts.resetSubject, language)

/**
 * The message with the link that opens "Reset password" in the dashboard, in the language of the page it
 * was asked from.
 *
 * The link starts with the site's own address and never with the one in the request: anyone can write
 * another site there, and the link would then hand them the account.
 */
export const resetEmail = ({ language, path }: { language: string; path: string }) => {
  const t = (key: AdminTextKey) => pick(adminTexts[key], language)
  const [lang, dir, start] = language === 'en' ? ['en', 'ltr', 'left'] : ['ar', 'rtl', 'right']
  const link = `${siteUrl()}${path}`
  const small = 'margin:0 0 12px;font-size:14px;line-height:1.7'

  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${t('resetSubject')}</title></head>
<body style="margin:0;padding:0;background:${CLOUD}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CLOUD}"><tr><td align="center" style="padding:32px 20px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" lang="${lang}" dir="${dir}" style="max-width:520px"><tr><td style="text-align:${start};color:${GRAPHITE};font-family:'Segoe UI',Tahoma,Arial,sans-serif">
<p style="margin:0 0 28px;padding:0 0 14px;border-bottom:3px solid ${MINT_DARK};font-size:18px;font-weight:bold">${t('resetFrom')}</p>
<h1 style="margin:0 0 12px;font-size:24px;line-height:1.4">${t('resetTitle')}</h1>
<p style="margin:0 0 24px;font-size:16px;line-height:1.7">${t('resetIntro')}</p>
<p style="margin:0 0 28px"><a href="${link}" style="display:inline-block;padding:14px 28px;border-radius:10px;background:${GRAPHITE};color:${CLOUD};font-size:16px;font-weight:bold;text-decoration:none">${t('resetButton')}</a></p>
<p style="${small}">${t('resetOnce')}</p>
<p style="${small}">${t('resetIgnore')}</p>
<p style="${small}">${t('resetCopy')}</p>
<p dir="ltr" style="${small};text-align:left;word-break:break-all"><a href="${link}" style="color:${GRAPHITE}">${link}</a></p>
</td></tr></table>
</td></tr></table>
</body>
</html>`
}
