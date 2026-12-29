import { useEffect, useState } from 'react'
import { NAME } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { useEscape } from '../hooks/useEscape.js'
import { useScrollPosition } from '../hooks/useScrollPosition.js'
import { useTheme } from '../hooks/useTheme.jsx'
import { useLang } from '../i18n/useLang.jsx'
import AccessibilityMenu from './AccessibilityMenu.jsx'
import Icon from './Icon.jsx'
import IconButton from './IconButton.jsx'

const SECTIONS = ['about', 'experience', 'education', 'projects', 'opensource', 'skills', 'contact']
const PAGES = ['apps', 'news']

const BAR_LINK = 'px-3 py-2 text-sm rounded-lg transition-all duration-200 no-underline'
const MENU_LINK = 'px-4 py-3 text-sm rounded-lg text-left transition-all no-underline'
const LINK_IDLE = 'text-secondary hover:text-primary hover:bg-surface-white/5'
const LINK_ACTIVE = 'text-primary bg-surface-white/10'

function NavLinks({ look, active, onSection }) {
  const { t } = useLang()

  return (
    <>
      {SECTIONS.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={(event) => { event.preventDefault(); onSection(id) }}
          aria-current={active === id ? 'page' : undefined}
          className={`${look} ${active === id ? LINK_ACTIVE : LINK_IDLE}`}
        >
          {t.nav[id]}
        </a>
      ))}
      {PAGES.map((page) => (
        <a key={page} href={`/${page}`} className={`${look} ${LINK_IDLE}`}>{t.nav[page]}</a>
      ))}
    </>
  )
}

function LangButton() {
  const { lang, setLang } = useLang()
  const other = lang === 'en' ? { lang: 'es', name: 'Spanish', flag: 'fi-es' } : { lang: 'en', name: 'English', flag: 'fi-us' }

  return (
    <IconButton onClick={() => setLang(other.lang)} animateKey={lang} ariaLabel={`Switch to ${other.name}`}>
      <span className={`fi ${other.flag} text-xl leading-none`} style={{ width: '20px', height: '20px', backgroundSize: 'contain', backgroundPosition: 'center' }} />
    </IconButton>
  )
}

function ThemeButton({ theme, onClick }) {
  const isDark = theme === 'dark'

  return (
    <IconButton onClick={onClick} animateKey={theme} ariaLabel={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
      <Icon name={isDark ? 'moon' : 'sun'} className="w-5 h-5" />
    </IconButton>
  )
}

function Owner() {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="flex-shrink-0 bg-transparent border-none p-0 outline-none focus:outline-none focus:ring-0"
        aria-label="Scroll to top"
      >
        <div className="w-10 h-10 rounded-full overflow-hidden">
          <img src="https://avatars.githubusercontent.com/u/38821970?v=4" alt={NAME} className="w-full h-full object-cover" />
        </div>
      </button>
      <span className="hidden sm:block text-sm font-semibold text-primary">{NAME}</span>
    </div>
  )
}

function useBodyScrollLock(locked) {
  useEffect(() => {
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [locked])
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrolled, progress } = useScrollPosition()
  const [active, setActive] = useActiveSection(SECTIONS)
  const { theme, toggleTheme } = useTheme()

  useBodyScrollLock(menuOpen)
  useEscape(menuOpen, () => setMenuOpen(false))

  const goToSection = (id) => {
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
      setActive(id)
    } else {
      window.location.href = `/#${id}`
    }
    setMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/80 backdrop-blur-xl border-b border-surface/10 shadow-lg shadow-surface/50'
          : 'bg-surface/40'
      }`}
    >
      <div className="fixed top-16 left-0 h-0.5 bg-gradient-to-r from-accent to-accent-secondary z-50 transition-all duration-150" style={{ width: `${progress}%` }} aria-hidden="true" />
      <div className="px-6 h-16 flex items-center justify-between max-w-7xl mx-auto">
        <Owner />
        <div className="hidden md:flex items-center gap-3">
          <NavLinks look={BAR_LINK} active={active} onSection={goToSection} />
        </div>
        <div className="flex items-center gap-3">
          <LangButton />
          <AccessibilityMenu />
          <ThemeButton theme={theme} onClick={toggleTheme} />
          <IconButton
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            ariaLabel={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} className="w-5 h-5" />
          </IconButton>
        </div>
      </div>
      {menuOpen && (
        <div id="mobile-menu" role="navigation" aria-label="Mobile navigation" className="md:hidden bg-surface/95 backdrop-blur-xl border-b border-surface/10">
          <div className="px-6 py-4 flex flex-col gap-2">
            <NavLinks look={MENU_LINK} active={active} onSection={goToSection} />
            <div className="flex items-center gap-2 mt-2 self-start">
              <LangButton />
              <ThemeButton theme={theme} onClick={toggleTheme} />
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
