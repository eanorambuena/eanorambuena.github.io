import { useRef } from 'react'
import { useAccessibilityPreferences } from '../hooks/useAccessibilityPreferences.js'
import { useFocusTrap } from '../hooks/useFocusTrap.js'
import { usePressOutside } from '../hooks/usePressOutside.js'
import AccessibilityPanel from './AccessibilityPanel.jsx'

// Always in the page, because it applies the saved preferences; the panel shows only while `open`.
export default function AccessibilityMenu({ open, onClose }) {
  const preferences = useAccessibilityPreferences()
  const panelRef = useRef(null)

  useFocusTrap(open, panelRef)
  usePressOutside(open, panelRef, onClose)

  return open && <AccessibilityPanel ref={panelRef} preferences={preferences} />
}
