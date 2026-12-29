import { useState } from 'react'
import { useLang } from '../i18n/useLang.jsx'
import Icon from './Icon.jsx'
import IconButton from './IconButton.jsx'
import RadioEmbed from './RadioEmbed.jsx'

const TEXTS = {
  es: {
    onAir: 'Al aire',
    start: 'Encender la radio',
    startHint: 'Suena todo en bucle',
    previous: 'Pista anterior',
    next: 'Siguiente pista',
    loopHint: 'Recorre todas las pistas en bucle. Dale play dentro del reproductor para esta.',
    manualHint: 'Usa “siguiente” al terminar.',
  },
  en: {
    onAir: 'On air',
    start: 'Start the radio',
    startHint: 'Plays everything in a loop',
    previous: 'Previous track',
    next: 'Next track',
    loopHint: 'Loops through every track. Press play inside the player to start this one.',
    manualHint: 'Use “next” when it ends.',
  },
}

const endsByItself = (track) => track.type === 'youtube' || Boolean(track.duration)

function OnAir({ label, position }) {
  return (
    <div className="flex items-center justify-between gap-3 px-6 py-3 border-b border-border">
      <span className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-accent">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
        </span>
        {label}
      </span>
      <span className="text-xs text-muted font-mono">{position}</span>
    </div>
  )
}

function StartButton({ texts, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full flex flex-col items-center justify-center gap-4 py-20 cursor-pointer bg-card bg-gradient-to-br from-accent/20 to-accent-secondary/20 hover:from-accent/30 hover:to-accent-secondary/30 transition-colors"
    >
      <span className="flex items-center justify-center w-20 h-20 rounded-full bg-accent-strong text-white shadow-lg shadow-accent/30 transition-transform group-hover:scale-110">
        <Icon name="play" className="w-9 h-9 ml-1" />
      </span>
      <span className="text-primary font-semibold">{texts.start}</span>
      <span className="text-xs text-muted">{texts.startHint}</span>
    </button>
  )
}

function Controls({ texts, track, onPrevious, onNext }) {
  return (
    <div className="flex items-center gap-3 mt-5">
      <IconButton onClick={onPrevious} ariaLabel={texts.previous}>
        <Icon name="previous" className="w-5 h-5" />
      </IconButton>
      <IconButton onClick={onNext} ariaLabel={texts.next}>
        <Icon name="next" className="w-5 h-5" />
      </IconButton>
      <span className="text-xs text-muted">{endsByItself(track) ? texts.loopHint : texts.manualHint}</span>
    </div>
  )
}

function TrackButton({ track, lang, isCurrent, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isCurrent ? 'true' : undefined}
      className={`w-full text-left rounded-xl border px-4 py-3 transition-all cursor-pointer ${
        isCurrent ? 'bg-accent/15 border-accent/40' : 'bg-surface-elevated/60 border-border hover:border-accent/40'
      }`}
    >
      <span className="text-[10px] font-mono tracking-wider uppercase text-accent">{track.kind[lang]}</span>
      <span className="block text-primary font-semibold leading-snug">{track.title[lang]}</span>
      <span className="block text-xs text-muted">{track.subtitle[lang]}</span>
    </button>
  )
}

export default function RadioPlayer({ tracks }) {
  const { lang } = useLang()
  const [index, setIndex] = useState(0)
  const [started, setStarted] = useState(false)
  const texts = TEXTS[lang]
  const track = tracks[index]

  const move = (steps) => setIndex((index + steps + tracks.length) % tracks.length)
  const play = (i) => {
    setStarted(true)
    setIndex(i)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3 relative bg-surface-elevated/60 backdrop-blur-sm border border-border rounded-2xl overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-accent to-accent-secondary z-10" />
        <OnAir label={texts.onAir} position={`${index + 1} / ${tracks.length}`} />
        <div className="bg-black/40">
          {started
            ? <RadioEmbed key={track.id} track={track} onEnd={() => move(1)} />
            : <StartButton texts={texts} onClick={() => setStarted(true)} />}
        </div>
        <div className="p-6">
          <p className="text-xs text-accent font-mono tracking-wider uppercase mb-1">{track.kind[lang]}</p>
          <h2 className="text-xl md:text-2xl font-bold text-primary leading-snug">{track.title[lang]}</h2>
          <p className="text-secondary text-sm mt-1">{track.subtitle[lang]}</p>
          <Controls texts={texts} track={track} onPrevious={() => move(-1)} onNext={() => move(1)} />
        </div>
      </div>

      <ol className="lg:col-span-2 flex flex-col gap-3 list-none p-0 m-0">
        {tracks.map((item, i) => (
          <li key={item.id}>
            <TrackButton track={item} lang={lang} isCurrent={i === index} onClick={() => play(i)} />
          </li>
        ))}
      </ol>
    </div>
  )
}
