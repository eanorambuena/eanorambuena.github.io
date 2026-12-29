import { useEmbedPlayback } from '../hooks/useEmbedPlayback.js'

// Player of a single song. Give it the id of the song as `key`, so a new song starts from zero.
export default function BandcampPlayer({ song, title, className, style, onStart, onEnd }) {
  const frameRef = useEmbedPlayback(song.duration, { onStart, onEnd })

  return (
    <iframe
      ref={frameRef}
      className={className}
      style={style}
      src={`https://bandcamp.com/EmbeddedPlayer/track=${song.id}/size=large/bgcol=1c1c1e/linkcol=ab5cf7/tracklist=false/transparent=false/`}
      title={title}
      seamless
    />
  )
}
