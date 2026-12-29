const FONT_SIZE_STEP = 10

function ToggleSwitch({ id, label, checked, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <span id={id} className="text-sm text-primary flex-1">{label}</span>
      <button
        onClick={onChange}
        className="w-9 h-5 rounded-full relative transition-colors duration-200 border-0 cursor-pointer flex-shrink-0"
        style={{ backgroundColor: checked ? 'var(--accent)' : 'var(--border)' }}
        role="switch"
        aria-checked={checked}
        aria-labelledby={id}
      >
        <span className="block w-3.5 h-3.5 rounded-full bg-white transition-transform duration-200" style={{ transform: checked ? 'translateX(16px)' : 'translateX(1px)' }} />
      </button>
    </div>
  )
}

function SmallButton({ label, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="p-1.5 rounded-lg text-secondary hover:text-primary transition-colors bg-surface-white/5 hover:bg-surface-white/10 text-sm font-bold"
      aria-label={label}
    >
      {children}
    </button>
  )
}

function FontSizeControl({ fontSize, onChange }) {
  return (
    <div>
      <p className="text-sm text-primary mb-2" id="a11y-font-label">Tamaño de fuente</p>
      <div className="flex items-center gap-3" role="group" aria-labelledby="a11y-font-label">
        <SmallButton label="Reducir tamaño de fuente" onClick={() => onChange(-FONT_SIZE_STEP)}>A−</SmallButton>
        <span className="text-xs text-muted font-mono w-8 text-center" aria-live="polite" aria-atomic="true" aria-label={`Tamaño actual: ${fontSize} por ciento`}>{fontSize}%</span>
        <SmallButton label="Aumentar tamaño de fuente" onClick={() => onChange(FONT_SIZE_STEP)}>A+</SmallButton>
      </div>
    </div>
  )
}

export default function AccessibilityPanel({ ref, preferences }) {
  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Opciones de accesibilidad"
      className="z-50 w-64 bg-surface-elevated border border-surface/20 rounded-xl shadow-2xl shadow-black/30 p-4 space-y-4"
    >
      <h2 className="text-xs font-semibold text-muted uppercase tracking-wider">Accesibilidad</h2>
      <div className="space-y-4">
        <ToggleSwitch id="a11y-reduce-motion" label="Reducir movimiento" checked={preferences.reduceMotion} onChange={preferences.toggleReduceMotion} />
        <ToggleSwitch id="a11y-high-contrast" label="Alto contraste" checked={preferences.highContrast} onChange={preferences.toggleHighContrast} />
        <FontSizeControl fontSize={preferences.fontSize} onChange={preferences.changeFontSize} />
        <div className="flex items-center gap-3">
          <SmallButton label="Restablecer todos los ajustes de accesibilidad" onClick={preferences.reset}>⟳</SmallButton>
          <span className="text-sm text-secondary">Restablecer</span>
        </div>
      </div>
    </div>
  )
}
