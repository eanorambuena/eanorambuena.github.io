import { useEffect, useRef } from 'react'
import { useEmbedPlayback } from '../hooks/useEmbedPlayback.js'
import { loadYouTubeApi } from '../utils/youtubeApi.js'
import BandcampPlayer from './BandcampPlayer.jsx'

function YouTubeVideo({ track, onEnd }) {
  const holderRef = useRef(null)
  const onEndRef = useRef()
  onEndRef.current = onEnd

  useEffect(() => {
    let player
    let cancelled = false
    loadYouTubeApi().then((YT) => {
      if (cancelled) return
      const place = holderRef.current.appendChild(document.createElement('div'))
      player = new YT.Player(place, {
        videoId: track.id,
        width: '100%',
        height: '100%',
        // The browser allows autoplay because the radio only appears after the visitor pressed play.
        playerVars: { rel: 0, playsinline: 1, autoplay: 1 },
        events: { onStateChange: (event) => event.data === YT.PlayerState.ENDED && onEndRef.current() },
      })
    })
    return () => {
      cancelled = true
      player?.destroy?.()
    }
  }, [track.id])

  return (
    <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
      <div ref={holderRef} className="absolute inset-0 [&>iframe]:w-full [&>iframe]:h-full" />
    </div>
  )
}

function BandcampSong({ track, onEnd }) {
  return <BandcampPlayer song={track} title={track.title.es} className="block w-full border-0" style={{ height: '400px' }} onEnd={onEnd} />
}

function InstagramReel({ track, onEnd }) {
  const frameRef = useEmbedPlayback(track.duration, { onEnd })

  return (
    <iframe
      ref={frameRef}
      className="block w-full border-0 bg-white"
      style={{ height: '560px' }}
      src={`https://www.instagram.com/reel/${track.id}/embed`}
      title={track.title.es}
      allow="encrypted-media"
      allowFullScreen
      loading="lazy"
    />
  )
}

const PLAYERS = { youtube: YouTubeVideo, bandcamp: BandcampSong, instagram: InstagramReel }

export default function RadioEmbed({ track, onEnd }) {
  const Player = PLAYERS[track.type]
  return <Player track={track} onEnd={onEnd} />
}
