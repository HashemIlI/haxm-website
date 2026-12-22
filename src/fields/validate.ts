import type {
  FieldHook,
  PayloadRequest,
  RadioFieldValidation,
  RelationshipFieldSingleValidation,
  TextFieldSingleValidation,
} from 'payload'
import { radio, relationship, text } from 'payload/shared'

import { isPhoneNumber } from '../lib/phone'
import { adminTexts } from './adminTexts'

/** A validation message in the language the dashboard is shown in. */
const say = (req: PayloadRequest, en: string, ar: string) => (req.i18n?.language === 'ar' ? ar : en)

/** Section anchors become HTML ids and links like /ar#services. */
export const validateAnchor: TextFieldSingleValidation = (value, args) => {
  const base = text(value, args)
  if (base !== true || !value) return base
  return (
    /^[A-Za-z][A-Za-z0-9_-]*$/.test(value) ||
    say(
      args.req,
      'Use English letters, numbers and dashes, starting with a letter (e.g. services).',
      'استخدم حروفًا إنجليزية وأرقامًا وشرطات، وابدأ بحرف (مثل services).',
    )
  )
}

/** Links typed in the dashboard: #section, /page, or a full https://, mailto: or tel: link. */
export const validateHref: TextFieldSingleValidation = (value, args) => {
  const base = text(value, args)
  if (base !== true || !value) return base
  const v = value.trim()
  if (/\s/.test(v) || /^(javascript|data|vbscript):/i.test(v)) {
    return say(
      args.req,
      'Enter #section, /page, or a full link such as https://… (no spaces).',
      'اكتب \u200E#section أو \u200E/page أو رابطًا كاملًا مثل https://… (بدون مسافات).',
    )
  }
  return true
}

/** Links to other websites (social profiles). */
export const validateWebUrl: TextFieldSingleValidation = (value, args) => {
  const base = text(value, args)
  if (base !== true || !value) return base
  return /^https?:\/\/\S+$/i.test(value.trim()) || say(args.req, 'Enter a full link starting with https://', 'اكتب رابطًا كاملًا يبدأ بـ https://')
}

/**
 * The code in the tag that a search engine gives to prove whose site this is, for example
 * <meta name="google-site-verification" content="…" />, whether the whole tag or only the code was pasted.
 */
export const formatVerification: FieldHook = ({ value }) =>
  typeof value === 'string' ? (/content\s*=\s*["'“”]?([^"'“”\s>]+)/i.exec(value)?.[1] ?? value).trim() : value

export const validateVerification: TextFieldSingleValidation = (value, args) => {
  const base = text(value, args)
  if (base !== true || !value) return base
  return (
    /^[\w-]{20,100}=*$/.test(value) ||
    say(args.req, 'Paste the whole tag, or only the code in it.', 'الصق العلامة كاملة، أو الرمز الذي بداخلها فقط.')
  )
}

/** The company's phone and WhatsApp numbers: with the country code, or a Saudi number as it is dialled in the country. */
export const validatePhone: TextFieldSingleValidation = (value, args) => {
  const base = text(value, args)
  if (base !== true || !value) return base
  return (
    isPhoneNumber(value) ||
    say(
      args.req,
      'Write a Saudi number as 05XXXXXXXX, or any number with its country code, e.g. +966 5X XXX XXXX.',
      'اكتب الرقم السعودي بصيغة 05XXXXXXXX، أو أي رقم مع رمز دولته، مثل \u200E+966 5X XXX XXXX\u200E.',
    )
  )
}

/** 'About Us ' -> 'about-us'. Page slugs are English, lowercase, with dashes. */
export const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')

/** Tidies the slug before it is checked. If nothing usable is left (e.g. Arabic only), the original stays so the editor sees why. */
export const formatSlug: FieldHook = ({ value }) => (typeof value === 'string' ? slugify(value) || value : value)

export const validateSlug: TextFieldSingleValidation = (value, args) => {
  const base = text(value, args)
  if (base !== true) return base
  return (
    (typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) ||
    say(args.req, 'Use English letters, numbers and dashes, e.g. about-us.', 'استخدم حروفًا إنجليزية وأرقامًا وشرطات، مثل about-us.')
  )
}

/** For a slug the database lets be empty (added to a collection that already had items), but every save must set. */
export const validateSlugPresent: TextFieldSingleValidation = (value, args) =>
  typeof value === 'string' && value.trim()
    ? validateSlug(value, args)
    : say(args.req, 'Write the page address, e.g. document-automation.', 'اكتب عنوان الصفحة، مثل document-automation.')

/**
 * A new video names the service whose page shows it (a service's Video tab fills it in). Later it may be
 * left empty: the video then stays in the list without being shown, as a video that was replaced does.
 */
export const validateVideoService: RelationshipFieldSingleValidation = async (value, args) => {
  // Payload's own check is async: it looks the chosen service up.
  const base = await relationship(value, args)
  if (base !== true || value || args.operation !== 'create') return base
  return say(args.req, adminTexts.videoNeedsService.en, adminTexts.videoNeedsService.ar)
}

/** A video shown on a service needs its language: English pages show the English one, Arabic pages the Arabic one. */
export const validateVideoLanguage: RadioFieldValidation = (value, args) => {
  const base = radio(value, args)
  if (base !== true || value || !(args.siblingData as { service?: unknown } | undefined)?.service) return base
  return say(args.req, adminTexts.videoNeedsLanguage.en, adminTexts.videoNeedsLanguage.ar)
}
