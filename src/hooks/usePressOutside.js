import { useEffect } from 'react'

// Calls `onOutside` when anything out of the element is pressed. The buttons that open it carry
// `data-panel-trigger` and don't count, so their own click can close it. It listens in the capture
// phase, so elements that stop propagation (canvas, cards, links) can't hide the press.
export function usePressOutside(active, ref, onOutside) {
  useEffect(() => {
    if (!active) return
    const onPress = ({ target }) => {
      if (!ref.current?.contains(target) && !target.closest?.('[data-panel-trigger]')) onOutside()
    }
    window.addEventListener('pointerdown', onPress, true)
    return () => window.removeEventListener('pointerdown', onPress, true)
  }, [active])
}
