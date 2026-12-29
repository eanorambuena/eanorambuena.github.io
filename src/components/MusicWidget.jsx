import { useEffect, useRef, useState } from 'react'
import { radioTracks } from '../data/radio'
import { usePressOutside } from '../hooks/usePressOutside.js'
import { useLang } from '../i18n/useLang.jsx'
import BandcampPlayer from './BandcampPlayer.jsx'
import Icon from './Icon.jsx'
import IconButton from './IconButton.jsx'

const SONGS = radioTracks.filter((track) => track.type === 'bandcamp')
const HEADER_BUTTON = '!border-transparent !bg-transparent !text-white/70 hover:!text-white'

const TEXTS = {
  es: { player: 'Música', nowPlaying: 'Suena', next: 'Siguiente canción', minimize: 'Minimizar reproductor' },
  en: { player: 'Music', nowPlaying: 'Now playing', next: 'Next song', minimize: 'Minimize player' },
}

export default function MusicWidget({ open, onClose, onPlayingChange }) {
  const { lang } = useLang()
  // Once opened, the player stays in the page so the music goes on while it is minimized.
  const [mounted, setMounted] = useState(false)
  const [songIndex, setSongIndex] = useState(0)
  const rootRef = useRef(null)
  const song = SONGS[songIndex]
  const texts = TEXTS[lang]

  usePressOutside(open, rootRef, onClose)
  useEffect(() => {
    if (open) setMounted(true)
  }, [open])

  const nextSong = () => {
    onPlayingChange(false)
    setSongIndex((songIndex + 1) % SONGS.length)
  }

  if (!mounted) return null

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label={texts.player}
      inert={!open}
      className={`fixed top-[4.75rem] right-4 xl:right-6 z-50 w-[302px] max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-5.5rem)] rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10 bg-[#1c1c1e] transition-all duration-200 origin-top-right ${
        open ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
      }`}
    >
      <div className="flex items-center justify-between gap-2 pl-4 pr-1.5 py-1 border-b border-white/10">
        <span className="text-xs text-white/70 font-mono truncate">{texts.nowPlaying}: {song.title[lang]}</span>
        <div className="flex shrink-0">
          <IconButton onClick={nextSong} ariaLabel={texts.next} className={HEADER_BUTTON}>
            <Icon name="skip" />
          </IconButton>
          <IconButton onClick={onClose} ariaLabel={texts.minimize} className={HEADER_BUTTON}>
            <Icon name="close" />
          </IconButton>
        </div>
      </div>
      <BandcampPlayer
        key={song.id}
        song={song}
        title={`${song.title[lang]}, MIRROR CRY`}
        className="block w-[300px] h-[400px] border-0"
        onStart={() => onPlayingChange(true)}
        onEnd={() => onPlayingChange(false)}
      />
    </div>
  )
}
