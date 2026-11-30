'use client'

import { useEffect, useRef } from 'react'

const MEDIA = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'
// The final second of the MP4 repeats the first second of the eight-second cycle.
const CYCLE_SECONDS = 8
const FADE_MS = 240

export default function HeroBackgroundVideo() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const videos = containerRef.current?.querySelectorAll('video')
    if (!videos || videos.length !== 2) return

    const [first, second] = videos
    const media = window.matchMedia(MEDIA)
    let current = first
    let frame = 0
    let fadeTimer = 0
    let switching = false
    let disposed = false

    function tick() {
      frame = requestAnimationFrame(tick)
      if (switching || current.currentTime < CYCLE_SECONDS) return

      const outgoing = current
      const incoming = current === first ? second : first
      if (incoming.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return

      switching = true
      incoming.play().then(() => {
        if (disposed) return
        if (!media.matches) {
          incoming.pause()
          incoming.currentTime = 0
          switching = false
          return
        }
        outgoing.dataset.layer = 'outgoing'
        incoming.dataset.layer = 'active'
        current = incoming

        fadeTimer = window.setTimeout(() => {
          outgoing.pause()
          outgoing.currentTime = 0
          delete outgoing.dataset.layer
          switching = false
        }, FADE_MS)
      }).catch(() => {
        // Native looping remains available if the browser blocks the overlap.
        if (!disposed) switching = false
      })
    }

    function syncPlayback() {
      cancelAnimationFrame(frame)
      if (!media.matches) {
        first.pause()
        second.pause()
        return
      }

      for (const video of [first, second]) {
        if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) video.load()
      }
      void current.play().catch(() => {})
      frame = requestAnimationFrame(tick)
    }

    syncPlayback()
    media.addEventListener('change', syncPlayback)
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      clearTimeout(fadeTimer)
      media.removeEventListener('change', syncPlayback)
      first.pause()
      second.pause()
      first.dataset.layer = 'active'
      delete second.dataset.layer
    }
  }, [])

  return (
    <div className="hero-background-video" ref={containerRef} aria-hidden="true">
      {[true, false].map((first) => (
        <video
          key={String(first)}
          data-layer={first ? 'active' : undefined}
          autoPlay={first}
          loop
          muted
          playsInline
          preload="auto"
          width={1152}
          height={768}
        >
          <source src="/images/hero-geometric-background.mp4" type="video/mp4" media={MEDIA} />
        </video>
      ))}
    </div>
  )
}
