import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useAccessibilityPreferences } from '../hooks/useAccessibilityPreferences.js'
import { useEscape } from '../hooks/useEscape.js'
import { useFocusTrap } from '../hooks/useFocusTrap.js'
import AccessibilityPanel from './AccessibilityPanel.jsx'
import IconButton from './IconButton.jsx'

function AccessibilityIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" strokeWidth="1.5" />
      <circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h8M12 10v6l-2 2M12 16l2 2" />
    </svg>
  )
}

function Backdrop({ onClick }) {
  return <div className="fixed inset-0 z-40" onClick={onClick} aria-hidden="true" />
}

// Calls `onOutside` when the pointer goes down out of every given element.
function useClickOutside(active, refs, onOutside) {
  useEffect(() => {
    if (!active) return
    const onMouseDown = (event) => {
      if (refs.some((ref) => ref.current?.contains(event.target))) return
      onOutside()
    }
    document.addEventListener('mousedown', onMouseDown)
    return () => document.removeEventListener('mousedown', onMouseDown)
  }, [active])
}

// One button in the navbar and another one floating over the page, both for the same panel.
export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false)
  const preferences = useAccessibilityPreferences()
  const panelRef = useRef(null)
  const navbarButtonRef = useRef(null)
  const floatingButtonRef = useRef(null)

  const closeToNavbar = () => {
    setOpen(false)
    navbarButtonRef.current?.focus()
  }

  useFocusTrap(open, panelRef)
  useClickOutside(open, [panelRef, navbarButtonRef, floatingButtonRef], closeToNavbar)
  useEscape(open, () => {
    closeToNavbar()
    floatingButtonRef.current?.focus()
  })

  const panel = <AccessibilityPanel ref={panelRef} preferences={preferences} />
  const triggerProps = {
    onClick: () => setOpen(!open),
    'aria-expanded': open,
    'aria-haspopup': 'dialog',
  }

  return (
    <>
      <div className="hidden md:block relative">
        <IconButton ref={navbarButtonRef} ariaLabel="Menú de accesibilidad" {...triggerProps}>
          <AccessibilityIcon />
        </IconButton>
        {open && (
          <>
            <Backdrop onClick={closeToNavbar} />
            <div className="absolute right-0 top-full mt-2">{panel}</div>
          </>
        )}
      </div>

      <div className="md:hidden" />
      {typeof document !== 'undefined' && createPortal(
        <>
          {open && (
            <>
              <Backdrop onClick={() => setOpen(false)} />
              <div className="fixed bottom-20 right-6 z-50 max-w-[calc(100vw-2rem)]">{panel}</div>
            </>
          )}
          <button
            ref={floatingButtonRef}
            className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-xl inline-flex items-center justify-center text-primary bg-surface-elevated hover:bg-surface-elevated/80 transition-colors shadow-lg"
            aria-label="Menú de accesibilidad"
            {...triggerProps}
          >
            <AccessibilityIcon />
          </button>
        </>,
        document.body
      )}
    </>
  )
}
