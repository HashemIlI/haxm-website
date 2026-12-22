'use client'

import { ArrowRight, Play, RotateCcw } from 'lucide-react'
import React, { useCallback, useEffect, useRef, useState } from 'react'

/** Sent by the "Watch the video" button at the top of a service page: the player starts at once. */
const PLAY_VIDEO = 'haxm:play-video'

type Phase = 'idle' | 'loading' | 'playing' | 'ended'

type Props = {
  src: string
  /** The video's own language, which can differ from the page's. */
  lang: string
  /** What the video is about, for screen readers: the service. */
  title: string
  /** The cover picture, drawn on the server. */
  cover: React.ReactNode
  labels: { play: string; again: string; request: string }
  /** The form further down the page. */
  requestHref: string
}

/**
 * A service video. Nothing is downloaded before the visitor presses play: a cover picture with a large
 * play button stands in for the video until then. The video starts inside that press, so phones let it
 * play with sound, and the browser's own controls take over. At the end, two buttons offer to watch it
 * again or to request the service.
 */
export function VideoPlayer({ src, lang, title, cover, labels, requestHref }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [phase, setPhase] = useState<Phase>('idle')

  const start = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    if (video.ended) video.currentTime = 0
    setPhase((p) => (p === 'idle' ? 'loading' : p === 'ended' ? 'playing' : p))
    // play() runs inside the click, which is what lets it start with sound. If the browser still
    // refuses, the cover goes and its own controls are there to press.
    video.play().catch(() => setPhase('playing'))
  }, [])

  // The button at the top of the page asks for the video by an event: it starts within that click too.
  useEffect(() => {
    window.addEventListener(PLAY_VIDEO, start)
    return () => window.removeEventListener(PLAY_VIDEO, start)
  }, [start])

  // Keyboard and screen reader users land on the video once it starts, not on a button that has gone.
  useEffect(() => {
    if (phase === 'loading') videoRef.current?.focus({ preventScroll: true })
  }, [phase])

  const again = () => {
    start()
    videoRef.current?.focus({ preventScroll: true })
  }

  const idle = phase === 'idle'
  return (
    <div className="vplayer">
      <div className="vplayer__screen">
        <video
          ref={videoRef}
          className="vplayer__video"
          src={src}
          lang={lang}
          preload="none"
          playsInline
          controls={!idle}
          aria-label={title}
          aria-hidden={idle || undefined}
          tabIndex={idle ? -1 : undefined}
          onPlaying={() => setPhase('playing')}
          onPlay={() => setPhase((p) => (p === 'ended' ? 'playing' : p))}
          onEnded={() => setPhase('ended')}
          onError={() => setPhase((p) => (p === 'idle' ? p : 'playing'))}
        />
        {idle ? (
          <button type="button" className="vplayer__cover" onClick={start} aria-label={`${labels.play}: ${title}`}>
            {cover}
            <span className="vplayer__button" aria-hidden="true">
              <Play size={34} strokeWidth={1.75} />
            </span>
            <span className="vplayer__label" aria-hidden="true">
              {labels.play}
            </span>
          </button>
        ) : phase === 'loading' ? (
          // The cover stays while the first frames arrive, with the button turned into a spinner.
          <div className="vplayer__cover is-loading" aria-hidden="true">
            {cover}
            <span className="vplayer__button">
              <Play size={34} strokeWidth={1.75} />
            </span>
          </div>
        ) : phase === 'ended' ? (
          <div className="vplayer__end">
            <button type="button" className="btn btn--line" onClick={again}>
              <RotateCcw size={18} strokeWidth={1.75} aria-hidden="true" />
              <span>{labels.again}</span>
            </button>
            <a href={requestHref} className="btn btn--primary">
              <span>{labels.request}</span>
              <ArrowRight size={18} strokeWidth={1.75} className="btn__arrow flip-rtl" aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>
    </div>
  )
}

/** The button at the top of a service page: it jumps to the video, which starts playing. */
export function WatchVideoButton({ label }: { label: string }) {
  const watch = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('video')
    if (!target) return
    // Scrolled here rather than by the link: following a link moves the focus off the video that has
    // just started, so the keyboard could not pause it.
    event.preventDefault()
    window.dispatchEvent(new Event(PLAY_VIDEO))
    target.scrollIntoView({ block: 'start' })
  }
  return (
    <a href="#video" className="btn btn--line" onClick={watch}>
      <Play size={16} strokeWidth={1.75} aria-hidden="true" />
      <span>{label}</span>
    </a>
  )
}
