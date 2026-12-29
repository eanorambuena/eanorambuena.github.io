import { useEffect, useState } from 'react'

const MIN_FONT_SIZE = 70
const MAX_FONT_SIZE = 150
const DEFAULT_FONT_SIZE = 100

// A value kept in the browser and applied to the page every time it changes.
function usePreference(name, initial, apply) {
  const key = `portfolio-${name}`
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initial
    return JSON.parse(localStorage.getItem(key)) ?? initial
  })

  useEffect(() => {
    apply(value)
    localStorage.setItem(key, String(value))
  }, [value])

  return [value, setValue]
}

const toggleClass = (name) => (on) => document.documentElement.classList.toggle(name, on)

const applyFontSize = (percent) => {
  document.documentElement.style.fontSize = `${percent}%`
}

export function useAccessibilityPreferences() {
  const [reduceMotion, setReduceMotion] = usePreference('reduce-motion', false, toggleClass('reduce-motion'))
  const [highContrast, setHighContrast] = usePreference('high-contrast', false, toggleClass('high-contrast'))
  const [fontSize, setFontSize] = usePreference('font-size', DEFAULT_FONT_SIZE, applyFontSize)

  return {
    reduceMotion,
    highContrast,
    fontSize,
    toggleReduceMotion: () => setReduceMotion(!reduceMotion),
    toggleHighContrast: () => setHighContrast(!highContrast),
    changeFontSize: (change) => setFontSize(Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, fontSize + change))),
    reset: () => {
      setReduceMotion(false)
      setHighContrast(false)
      setFontSize(DEFAULT_FONT_SIZE)
    },
  }
}
