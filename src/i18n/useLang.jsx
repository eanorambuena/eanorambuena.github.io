import { useSyncExternalStore } from 'react'
import { LANG_EVENT, changeLang, currentLang } from './storage.js'
import { es, en } from './translations.js'

const TRANSLATIONS = { es, en }
const DEFAULT_LANG = 'es'

function onLangChange(callback) {
  window.addEventListener(LANG_EVENT, callback)
  return () => window.removeEventListener(LANG_EVENT, callback)
}

export function useLang() {
  const lang = useSyncExternalStore(onLangChange, currentLang, () => DEFAULT_LANG)
  return { lang, setLang: changeLang, t: TRANSLATIONS[lang] }
}
