import { useEffect, useRef, useState } from 'react'
import { radioTracks } from '../data/radio'
import { useEscape } from '../hooks/useEscape.js'
import BandcampPlayer from './BandcampPlayer.jsx'
import Icon from './Icon.jsx'
import IconButton from './IconButton.jsx'

const SONGS = radioTracks.filter((track) => track.type === 'bandcamp')
const HEADER_BUTTON = '!w-7 !h-7 !rounded-md !text-white/60 hover:!text-white !bg-white/10 hover:!bg-white/20'
const PRESS_EVENTS = ['pointerdown', 'mousedown', 'touchstart']
const EQUALIZER = '@keyframes music-eq { 0%,100% { transform: scaleY(0.25) } 50% { transform: scaleY(1) } }'

// Calls `onOutside` when anything out of the element is pressed. It listens in the capture
// phase, so elements that stop propagation (canvas, cards, links) can't hide the press.
function usePressOutside(active, ref, onOutside) {
  useEffect(() => {
    if (!active) return
    const onPress = (event) => {
      if (!event.composedPath().includes(ref.current)) onOutside()
    }
    PRESS_EVENTS.forEach((name) => window.addEventListener(name, onPress, true))
    return () => PRESS_EVENTS.forEach((name) => window.removeEventListener(name, onPress, true))
  }, [active])
}

function MusicIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" strokeWidth="1.5" />
      <circle cx="18" cy="16" r="3" strokeWidth="1.5" />
    </svg>
  )
}

function PlayerHeader({ title, onNext, onMinimize }) {
  return (
    <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/10">
      <span className="text-xs text-white/60 font-mono truncate">Now playing — {title}</span>
      <div className="flex items-center gap-1.5 shrink-0">
        <IconButton onClick={onNext} ariaLabel="Siguiente canción" className={HEADER_BUTTON}>
          <Icon name="skip" className="w-3.5 h-3.5" />
        </IconButton>
        <IconButton onClick={onMinimize} ariaLabel="Minimizar reproductor" className={HEADER_BUTTON}>
          <Icon name="close" className="w-3.5 h-3.5" />
        </IconButton>
      </div>
    </div>
  )
}

function PlayingBadge() {
  return (
    <span
      role="status"
      aria-label="Música sonando"
      className="flex items-center gap-2 rounded-full border border-white/10 bg-[#1c1c1e]/90 backdrop-blur px-3 py-1.5 shadow-lg animate-[fadeIn_0.2s_ease-out]"
    >
      <span className="flex items-end gap-[3px] h-3.5" aria-hidden="true">
        {[0, 0.2, 0.4].map((delay) => (
          <span
            key={delay}
            className="w-[3px] h-full rounded-sm bg-[#ab5cf7] origin-bottom"
            style={{ animation: `music-eq 0.9s ease-in-out ${delay}s infinite` }}
          />
        ))}
      </span>
      <span className="text-xs text-white/70 font-mono">Sonando</span>
    </span>
  )
}

export default function MusicWidget() {
  const [open, setOpen] = useState(false)
  // Once opened, the player stays in the page so the music goes on while it is minimized.
  const [mounted, setMounted] = useState(false)
  const [songIndex, setSongIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const rootRef = useRef(null)
  const song = SONGS[songIndex]

  const minimize = () => setOpen(false)
  usePressOutside(open, rootRef, minimize)
  useEscape(open, minimize)

  const toggle = () => {
    setMounted(true)
    setOpen(!open)
  }

  const nextSong = () => {
    setPlaying(false)
    setSongIndex((songIndex + 1) % SONGS.length)
  }

  return (
    <div ref={rootRef} className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3">
      {mounted && (
        <div
          inert={!open}
          aria-hidden={!open}
          className={`w-[300px] max-w-[calc(100vw-3rem)] rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10 bg-[#1c1c1e] transition-all duration-200 origin-bottom-left ${
            open ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none absolute bottom-14 left-0'
          }`}
        >
          <PlayerHeader title={song.title.en} onNext={nextSong} onMinimize={minimize} />
          <BandcampPlayer
            key={song.id}
            song={song}
            title={`${song.title.en} by MIRROR CRY`}
            style={{ border: 0, width: '300px', height: '400px', display: 'block' }}
            onStart={() => setPlaying(true)}
            onEnd={() => setPlaying(false)}
          />
        </div>
      )}
      <div className="flex items-center gap-3">
        <IconButton
          onClick={toggle}
          animateKey={open}
          ariaLabel={open ? 'Ocultar reproductor de música' : 'Mostrar reproductor de música'}
          className="shadow-lg"
          aria-expanded={open}
          aria-haspopup="dialog"
        >
          {open ? <Icon name="close" className="w-5 h-5" /> : <MusicIcon />}
        </IconButton>
        {playing && !open && <PlayingBadge />}
      </div>
      <style>{EQUALIZER}</style>
    </div>
  )
}
