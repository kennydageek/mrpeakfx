import { useEffect, useRef, useState } from 'react'

const clipEndSeconds = 120
let playerApi

function loadPlayerApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (!playerApi) {
    playerApi = new Promise((resolve, reject) => {
      window.onYouTubeIframeAPIReady = () => resolve(window.YT)
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.onerror = () => reject(new Error('YouTube player unavailable'))
      document.head.append(script)
    })
  }
  return playerApi
}

export default function HeroVideo({ videoId }) {
  const frame = useRef(null)
  const player = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [canPause, setCanPause] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const container = frame.current
    let active = true
    let playbackCheck

    const stop = () => {
      window.clearInterval(playbackCheck)
      player.current?.destroy()
      player.current = null
      container.replaceChildren()
      setPlaying(false)
      setCanPause(false)
    }

    const start = async () => {
      if (motion.matches) {
        stop()
        return
      }

      if (container.firstChild) return

      const iframe = document.createElement('iframe')
      const query = new URLSearchParams({
        enablejsapi: 1,
        origin: window.location.origin,
        controls: 0,
        disablekb: 1,
        playsinline: 1,
        end: clipEndSeconds,
        fs: 0,
      })
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?${query}`
      iframe.title = 'Muted forex video background'
      iframe.allow = 'autoplay; encrypted-media'
      iframe.tabIndex = -1
      container.append(iframe)

      try {
        const api = await loadPlayerApi()
        if (!active || iframe.parentElement !== container) return

        const disableCaptions = ({ target }) => {
          target.setOption('captions', 'track', {})
        }
        const playClip = (target) => {
          target.mute()
          target.loadVideoById({ videoId, startSeconds: 0, endSeconds: clipEndSeconds })
        }

        player.current = new api.Player(iframe, {
          events: {
            onReady: ({ target }) => {
              disableCaptions({ target })
              target.mute()
              target.playVideo()
              let previousState
              window.clearInterval(playbackCheck)
              playbackCheck = window.setInterval(() => {
                const state = target.getPlayerState()
                if (state === previousState) return
                previousState = state
                if (state === api.PlayerState.PLAYING) {
                  disableCaptions({ target })
                  setPlaying(true)
                  setCanPause(true)
                } else if (state === api.PlayerState.PAUSED) {
                  setPlaying(false)
                } else if (state === api.PlayerState.ENDED) {
                  playClip(target)
                }
              }, 250)
            },
            onApiChange: disableCaptions,
            onError: stop,
            onAutoplayBlocked: stop,
          },
        })
      } catch {
        if (active && iframe.parentElement === container) stop()
      }
    }

    start()
    motion.addEventListener('change', start)
    return () => {
      active = false
      window.clearInterval(playbackCheck)
      motion.removeEventListener('change', start)
      player.current?.destroy()
      player.current = null
      container.replaceChildren()
    }
  }, [videoId])

  return (
    <>
      <div className="hero-video" data-playing={playing} ref={frame} aria-hidden="true" />
      {canPause && (
        <button className="hero-video-toggle" type="button" onClick={() => {
          if (playing) player.current?.pauseVideo()
          else {
            player.current?.mute()
            player.current?.playVideo()
          }
        }}>
          {playing ? 'Pause background video' : 'Play background video'}
        </button>
      )}
    </>
  )
}
