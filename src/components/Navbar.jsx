import { useEffect, useRef, useState } from 'react'
import { NAME } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { useEscape } from '../hooks/useEscape.js'
import { useScrollPosition } from '../hooks/useScrollPosition.js'
import { useTheme } from '../hooks/useTheme.jsx'
import { useLang } from '../i18n/useLang.jsx'
import AccessibilityMenu from './AccessibilityMenu.jsx'
import Icon from './Icon.jsx'
import IconButton from './IconButton.jsx'
import MusicWidget from './MusicWidget.jsx'

const SECTIONS = ['about', 'experience', 'education', 'projects', 'opensource', 'skills', 'contact']
const PAGES = ['apps', 'news']

const BAR_LINK = 'px-3 py-2 text-sm whitespace-nowrap'
const MENU_LINK = 'flex items-center min-h-[46px] px-4'
const LINK_IDLE = 'text-secondary hover:text-primary hover:bg-surface-white/5'
const LINK_ACTIVE = 'text-primary bg-surface-white/10'

function NavLinks({ look, active, onSection }) {
  const { t } = useLang()
  const base = `rounded-lg transition-colors duration-200 ${look}`

  return (
    <>
      {SECTIONS.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={(event) => { event.preventDefault(); onSection(id) }}
          aria-current={active === id ? 'true' : undefined}
          className={`${base} ${active === id ? LINK_ACTIVE : LINK_IDLE}`}
        >
          {t.nav[id]}
        </a>
      ))}
      {PAGES.map((page) => (
        <a key={page} href={`/${page}`} className={`${base} ${LINK_IDLE}`}>{t.nav[page]}</a>
      ))}
    </>
  )
}

function LangButton() {
  const { lang, setLang, t } = useLang()
  const other = lang === 'en' ? { lang: 'es', flag: 'fi-es' } : { lang: 'en', flag: 'fi-us' }

  return (
    <IconButton onClick={() => setLang(other.lang)} animateKey={lang} ariaLabel={t.nav.otherLang}>
      <span className={`fi ${other.flag} text-xl leading-none`} style={{ width: '20px', height: '20px', backgroundSize: 'contain', backgroundPosition: 'center' }} />
    </IconButton>
  )
}

function ThemeButton() {
  const { t } = useLang()
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <IconButton onClick={toggleTheme} animateKey={theme} ariaLabel={isDark ? t.nav.toLight : t.nav.toDark}>
      <Icon name={isDark ? 'moon' : 'sun'} className="w-5 h-5" />
    </IconButton>
  )
}

function Owner() {
  const { t } = useLang()

  return (
    <div className="flex items-center gap-3 min-w-0">
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="shrink-0 rounded-full" aria-label={t.nav.toTop}>
        <img src="https://avatars.githubusercontent.com/u/38821970?v=4" alt={NAME} width="40" height="40" className="w-10 h-10 rounded-full object-cover" />
      </button>
      <span className="hidden sm:block truncate text-sm font-semibold text-primary">{NAME}</span>
    </div>
  )
}

function EqualizerIcon() {
  return (
    <span className="flex items-end justify-center gap-[3px] w-5 h-4 text-accent" aria-hidden="true">
      {[0, 0.2, 0.4].map((delay) => (
        <span
          key={delay}
          className="w-[3px] h-full rounded-sm bg-current origin-bottom"
          style={{ animation: `music-eq 0.9s ease-in-out ${delay}s infinite` }}
        />
      ))}
    </span>
  )
}

function useBodyScrollLock(locked) {
  useEffect(() => {
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [locked])
}

// The wide bar shows every link and tool; narrower ones keep the links, music and accessibility in a menu.
export default function Navbar({ showMusic = true }) {
  const { t } = useLang()
  const { scrolled, progress } = useScrollPosition()
  const active = useActiveSection(SECTIONS)
  const [menuOpen, setMenuOpen] = useState(false)
  // Panel open under the bar: 'music', 'a11y' or none.
  const [panel, setPanel] = useState(null)
  const [playing, setPlaying] = useState(false)
  const menuButtonRef = useRef(null)
  const panelTriggerRef = useRef(null)

  const tools = [
    { name: 'music', label: playing ? t.nav.musicPlaying : t.nav.music, icon: playing ? <EqualizerIcon /> : <Icon name="music" className="w-5 h-5" strokeWidth={1.5} /> },
    { name: 'a11y', label: t.nav.a11y, icon: <Icon name="accessibility" className="w-5 h-5" strokeWidth={1.5} /> },
  ].filter(({ name }) => showMusic || name !== 'music')

  const closePanel = () => setPanel(null)
  const togglePanel = (name, trigger) => {
    panelTriggerRef.current = trigger
    setMenuOpen(false)
    setPanel(panel === name ? null : name)
  }
  const toggleMenu = () => {
    closePanel()
    setMenuOpen(!menuOpen)
  }

  useBodyScrollLock(menuOpen)
  useEscape(menuOpen, () => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  })
  useEscape(panel !== null, () => {
    closePanel()
    panelTriggerRef.current?.focus()
  })

  const goToSection = (id) => {
    setMenuOpen(false)
    const section = document.getElementById(id)
    if (section) section.scrollIntoView({ behavior: 'smooth' })
    else window.location.href = `/#${id}`
  }

  return (
    <>
      <nav
        aria-label={t.nav.label}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen ? 'bg-surface/90 backdrop-blur-xl' : 'bg-surface/40'
        }`}
      >
        <div className="absolute top-16 left-0 h-0.5 bg-gradient-to-r from-accent to-accent-secondary transition-all duration-150" style={{ width: `${progress}%` }} aria-hidden="true" />
        <div className="px-6 h-16 flex items-center justify-between gap-4 max-w-7xl mx-auto">
          <Owner />
          <div className="hidden xl:flex shrink-0 items-center gap-0.5">
            <NavLinks look={BAR_LINK} active={active} onSection={goToSection} />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <LangButton />
            <div className="hidden xl:flex gap-2">
              {tools.map(({ name, label, icon }) => (
                <IconButton
                  key={name}
                  onClick={(event) => togglePanel(name, event.currentTarget)}
                  ariaLabel={label}
                  aria-expanded={panel === name}
                  data-panel-trigger
                >
                  {icon}
                </IconButton>
              ))}
            </div>
            <ThemeButton />
            <div className="xl:hidden relative">
              <IconButton
                ref={menuButtonRef}
                onClick={toggleMenu}
                ariaLabel={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                <Icon name={menuOpen ? 'close' : 'menu'} className="w-5 h-5" />
              </IconButton>
              {playing && !menuOpen && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent pointer-events-none" aria-hidden="true" />}
            </div>
          </div>
        </div>
        {menuOpen && (
          <div id="mobile-menu" className="xl:hidden px-6 pt-2.5 pb-6 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border">
            <div className="flex flex-col">
              <NavLinks look={MENU_LINK} active={active} onSection={goToSection} />
            </div>
            <div className="flex gap-3 pt-4">
              {tools.map(({ name, label, icon }) => (
                <button
                  key={name}
                  onClick={() => togglePanel(name, menuButtonRef.current)}
                  data-panel-trigger
                  className="flex-1 min-h-[50px] px-4 flex items-center gap-3 rounded-xl border border-border bg-surface-white/5 hover:bg-surface-white/10 text-primary transition-colors"
                >
                  {icon}
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
      <AccessibilityMenu open={panel === 'a11y'} onClose={closePanel} />
      {showMusic && <MusicWidget open={panel === 'music'} onClose={closePanel} onPlayingChange={setPlaying} />}
    </>
  )
}
