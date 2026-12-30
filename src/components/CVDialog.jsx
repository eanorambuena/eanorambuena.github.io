import { useState } from 'react'
import { useEscape } from '../hooks/useEscape.js'
import { useLang } from '../i18n/useLang.jsx'
import Icon from './Icon.jsx'

const CV_URL = '/cv.pdf'
const CV_FILE_NAME = 'CV_Emmanuel_Norambuena.pdf'
const LEAD_URL = 'https://norambuena.org/api/interes'
const THANKS_MS = 1500

const TEXTS = {
  es: {
    dialog: 'Descargar CV',
    title: 'Antes de descargar',
    close: 'Cerrar',
    intro: 'Opcional: déjame saber qué buscas para enviarte el CV más relevante.',
    email: 'Correo electrónico',
    service: 'Tipo de servicio',
    select: '— Selecciona —',
    services: { consulting: 'Consultoría técnica', other: 'Otro' },
    download: 'Descargar',
    skip: 'Saltar',
    thanks: '¡Gracias!',
    downloading: 'Descargando CV...',
  },
  en: {
    dialog: 'Download CV',
    title: 'Before you download',
    close: 'Close',
    intro: "Optional: let me know what you're looking for so I can send the most relevant CV.",
    email: 'Email',
    service: 'Service type',
    select: '— Select —',
    services: { consulting: 'Technical consulting', other: 'Other' },
    download: 'Download',
    skip: 'Skip',
    thanks: 'Thanks!',
    downloading: 'Downloading CV...',
  },
}

// Services without a name here are translated in TEXTS.
const SERVICES = [
  { value: 'fullstack', name: 'Fullstack' },
  { value: 'mobile', name: 'Mobile (React Native)' },
  { value: 'cloud', name: 'Cloud / DevOps' },
  { value: 'frontend', name: 'Frontend' },
  { value: 'consulting' },
  { value: 'other' },
]

const LABEL = 'text-xs text-muted font-semibold uppercase tracking-wider block mb-1.5'
const FIELD = 'w-full px-3.5 py-2.5 rounded-xl bg-surface border border-border text-primary text-sm focus:outline-none focus:border-accent/50 transition-colors'

function downloadCV() {
  const link = document.createElement('a')
  link.href = CV_URL
  link.download = CV_FILE_NAME
  link.click()
}

// The Worker in cloudflare/dominio.js mails the answers to Emmanuel.
// A text body with no-cors also works from github.io, and keepalive lets it finish if the page closes.
// If it cannot be sent, the CV is downloaded anyway.
function sendLead({ email, service }) {
  if (!email && !service) return
  fetch(LEAD_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify({ email, service }) }).catch(() => {})
}

function Thanks({ texts }) {
  return (
    <div className="text-center py-8">
      <Icon name="checkCircle" className="w-12 h-12 text-[#00c853] mx-auto mb-4" />
      <p className="text-primary font-semibold">{texts.thanks}</p>
      <p className="text-muted text-sm mt-1">{texts.downloading}</p>
    </div>
  )
}

function LeadForm({ texts, lead, onChange, onSubmit, onSkip }) {
  const handleChange = ({ target }) => onChange({ ...lead, [target.name]: target.value })
  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="cv-email" className={LABEL}>{texts.email}</label>
        <input id="cv-email" name="email" type="email" value={lead.email} onChange={handleChange} placeholder="tu@email.com" autoFocus className={`${FIELD} placeholder:text-muted/50`} />
      </div>
      <div>
        <label htmlFor="cv-service" className={LABEL}>{texts.service}</label>
        <select id="cv-service" name="service" value={lead.service} onChange={handleChange} className={FIELD}>
          <option value="">{texts.select}</option>
          {SERVICES.map(({ value, name }) => (
            <option key={value} value={value}>{name ?? texts.services[value]}</option>
          ))}
        </select>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="flex-1 px-4 py-2.5 rounded-xl bg-accent-strong text-white text-sm font-medium hover:brightness-110 transition-all cursor-pointer border-0">
          {texts.download}
        </button>
        <button type="button" onClick={onSkip} className="px-4 py-2.5 rounded-xl text-muted hover:text-primary text-sm transition-colors bg-transparent border border-border hover:border-accent/40 cursor-pointer">
          {texts.skip}
        </button>
      </div>
    </form>
  )
}

export default function CVDialog({ label }) {
  const { lang } = useLang()
  const [open, setOpen] = useState(false)
  const [lead, setLead] = useState({ email: '', service: '' })
  const [submitted, setSubmitted] = useState(false)
  const texts = TEXTS[lang]

  const close = () => setOpen(false)
  useEscape(open, close)

  const submit = () => {
    sendLead(lead)
    setSubmitted(true)
    downloadCV()
    setTimeout(() => {
      setOpen(false)
      setSubmitted(false)
    }, THANKS_MS)
  }

  const skip = () => {
    downloadCV()
    close()
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent/15 text-accent text-sm font-medium hover:bg-accent/25 transition-all border border-accent/10 group cursor-pointer"
      >
        <Icon name="download" className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
        {label[lang]}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={close} aria-hidden="true" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={texts.dialog}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-md bg-surface-elevated border border-border rounded-2xl shadow-2xl shadow-black/40 p-8"
          >
            {submitted ? <Thanks texts={texts} /> : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-primary">{texts.title}</h2>
                  <button onClick={close} className="text-muted hover:text-primary transition-colors bg-transparent border-none cursor-pointer p-1" aria-label={texts.close}>
                    <Icon name="close" className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-muted mb-6">{texts.intro}</p>
                <LeadForm texts={texts} lead={lead} onChange={setLead} onSubmit={submit} onSkip={skip} />
              </>
            )}
          </div>
        </>
      )}
    </>
  )
}
