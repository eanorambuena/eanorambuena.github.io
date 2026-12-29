import { useEffect } from 'react'

// Calls `onEscape` when the Escape key is pressed while `active`.
export function useEscape(active, onEscape) {
  useEffect(() => {
    if (!active) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onEscape()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active])
}
