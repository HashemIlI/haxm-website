'use client'

import { SaveButton, toast, useDocumentInfo, useForm, useTranslation } from '@payloadcms/ui'
import React from 'react'

import type { AdminText } from '@/fields/adminLabels'
import { adminTexts, pick } from '@/fields/adminTexts'

/**
 * Save for a video. A new file goes from the browser to Vercel Blob before the form reaches the server, and
 * Payload checks the fields only once it is there: a video saved without its service or its language was
 * refused after the whole file had been sent, which then had to be sent again, and the first copy stayed in
 * Blob unused. With a new file attached, this checks both first, as the server does (validate.ts).
 */
export const VideoSaveButton = () => {
  const { dispatchFields, getData, setSubmitted } = useForm()
  const { id } = useDocumentInfo()
  const { i18n, t } = useTranslation()

  const check = (event: React.MouseEvent) => {
    const data = getData() as { file?: unknown; language?: unknown; service?: unknown }
    if (!(data.file instanceof Blob)) return
    const missing: Array<[string, AdminText]> = []
    if (!data.service && !id) missing.push(['service', adminTexts.videoNeedsService])
    if (data.service && !data.language) missing.push(['language', adminTexts.videoNeedsLanguage])
    if (!missing.length) return
    event.preventDefault()
    event.stopPropagation()
    for (const [path, text] of missing) {
      dispatchFields({ type: 'UPDATE', path, valid: false, errorMessage: pick(text, i18n.language) })
    }
    // From now on the form checks its fields on every change, so each message goes once it is answered.
    setSubmitted(true)
    toast.error(t('error:correctInvalidFields'))
  }

  return (
    <div className="video-save" onClickCapture={check}>
      <SaveButton />
    </div>
  )
}
