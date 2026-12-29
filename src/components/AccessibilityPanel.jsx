import { useLang } from '../i18n/useLang.jsx'

const FONT_SIZE_STEP = 10

const TEXTS = {
  es: {
    title: 'Accesibilidad',
    reduceMotion: 'Reducir movimiento',
    highContrast: 'Alto contraste',
    fontSize: 'Tamaño de letra',
    smaller: 'Reducir tamaño de letra',
    larger: 'Aumentar tamaño de letra',
    reset: 'Restablecer',
  },
  en: {
    title: 'Accessibility',
    reduceMotion: 'Reduce motion',
    highContrast: 'High contrast',
    fontSize: 'Font size',
    smaller: 'Decrease font size',
    larger: 'Increase font size',
    reset: 'Reset',
  },
}

function ToggleSwitch({ id, label, checked, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <span id={id} className="text-sm text-primary flex-1">{label}</span>
      <button onClick={onChange} className="h-11 flex items-center" role="switch" aria-checked={checked} aria-labelledby={id}>
        <span className={`block w-10 h-6 p-[3px] rounded-full border transition-colors duration-200 ${checked ? 'bg-accent-strong border-accent-strong' : 'bg-surface-white/10 border-muted'}`}>
          <span className={`block w-4 h-4 rounded-full transition-transform duration-200 ${checked ? 'translate-x-4 bg-white' : 'bg-muted'}`} />
        </span>
      </button>
    </div>
  )
}

function SmallButton({ className = '', children, ...rest }) {
  return (
    <button
      {...rest}
      className={`min-w-11 min-h-11 px-3 rounded-lg border border-border bg-surface-white/5 hover:bg-surface-white/10 text-secondary hover:text-primary transition-colors text-sm font-semibold ${className}`}
    >
      {children}
    </button>
  )
}

function FontSizeControl({ texts, fontSize, onChange }) {
  return (
    <div>
      <p className="text-sm text-primary my-2" id="a11y-font-label">{texts.fontSize}</p>
      <div className="flex items-center gap-3" role="group" aria-labelledby="a11y-font-label">
        <SmallButton aria-label={texts.smaller} onClick={() => onChange(-FONT_SIZE_STEP)}>A−</SmallButton>
        <span className="text-sm text-secondary font-mono w-12 text-center" aria-live="polite">{fontSize}%</span>
        <SmallButton aria-label={texts.larger} onClick={() => onChange(FONT_SIZE_STEP)}>A+</SmallButton>
      </div>
    </div>
  )
}

export default function AccessibilityPanel({ ref, preferences }) {
  const { lang } = useLang()
  const texts = TEXTS[lang]

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={texts.title}
      className="fixed top-[4.75rem] right-4 xl:right-6 z-50 w-72 max-w-[calc(100vw-2rem)] bg-surface-elevated border border-border rounded-2xl shadow-2xl shadow-black/30 p-5"
    >
      <h2 className="font-semibold text-primary mb-2">{texts.title}</h2>
      <ToggleSwitch id="a11y-reduce-motion" label={texts.reduceMotion} checked={preferences.reduceMotion} onChange={preferences.toggleReduceMotion} />
      <ToggleSwitch id="a11y-high-contrast" label={texts.highContrast} checked={preferences.highContrast} onChange={preferences.toggleHighContrast} />
      <FontSizeControl texts={texts} fontSize={preferences.fontSize} onChange={preferences.changeFontSize} />
      <SmallButton className="w-full mt-4" onClick={preferences.reset}>{texts.reset}</SmallButton>
    </div>
  )
}
