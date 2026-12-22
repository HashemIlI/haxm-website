'use client'

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { useRouter } from 'next/navigation'
import React, { useCallback, useSyncExternalStore } from 'react'

const subscribe = () => () => {}
/** The site's own address, but only when the page is shown in a frame (the dashboard's live preview). */
const framedOrigin = () => (window.parent !== window ? window.location.origin : null)

/**
 * In the dashboard's live preview, reloads the page's data each time the editor saves.
 * Visitors never see a frame, so for them this renders nothing.
 */
export const LivePreviewRefresh = () => {
  const router = useRouter()
  const origin = useSyncExternalStore(subscribe, framedOrigin, () => null)
  const refresh = useCallback(() => {
    router.refresh()
    // The page kept from before the save is cleared just after the dashboard is told it saved, so the first
    // look may still find it. The second one finds the new page.
    window.setTimeout(() => router.refresh(), 1500)
  }, [router])
  return origin ? <RefreshRouteOnSave refresh={refresh} serverURL={origin} /> : null
}
