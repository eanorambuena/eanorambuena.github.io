import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'portfolio-theme'
const THEME_EVENT = 'themechange'
const BROWSER_COLOR = { dark: '#0a0a0a', light: '#fafafa' }

function currentTheme() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved in BROWSER_COLOR) return saved
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function changeTheme(theme) {
  localStorage.setItem(STORAGE_KEY, theme)
  document.documentElement.setAttribute('data-theme', theme)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BROWSER_COLOR[theme])
  window.dispatchEvent(new CustomEvent(THEME_EVENT))
}

function onThemeChange(callback) {
  window.addEventListener(THEME_EVENT, callback)
  return () => window.removeEventListener(THEME_EVENT, callback)
}

// The page is built as dark, and Layout.astro puts the visitor's theme before the page is painted.
export function useTheme() {
  const theme = useSyncExternalStore(onThemeChange, currentTheme, () => 'dark')
  const toggleTheme = () => changeTheme(theme === 'dark' ? 'light' : 'dark')

  return { theme, toggleTheme }
}
