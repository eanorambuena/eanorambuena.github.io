import { useEffect } from 'react'

const FOCUSABLE = 'button, [tabindex]:not([tabindex="-1"])'

// While `active`, focus enters the panel and the Tab key goes around inside it.
export function useFocusTrap(active, panelRef) {
  useEffect(() => {
    if (!active || !panelRef.current) return
    const focusable = [...panelRef.current.querySelectorAll(FOCUSABLE)]
    const first = focusable[0]
    const last = focusable.at(-1)
    first?.focus()

    const onKeyDown = (event) => {
      if (event.key !== 'Tab') return
      const edge = event.shiftKey ? first : last
      if (document.activeElement !== edge) return
      event.preventDefault()
      const opposite = event.shiftKey ? last : first
      opposite.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active])
}
