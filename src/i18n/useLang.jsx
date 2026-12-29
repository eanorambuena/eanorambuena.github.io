import { useEffect, useState } from 'react'
import { LANG_EVENT, changeLang, currentLang } from './storage.js'
import { es, en } from './translations.js'

const TRANSLATIONS = { es, en }

export function useLang() {
  const [lang, setLang] = useState(() => (typeof window === 'undefined' ? 'es' : currentLang()))

  useEffect(() => {
    const update = () => setLang(currentLang())
    window.addEventListener(LANG_EVENT, update)
    return () => window.removeEventListener(LANG_EVENT, update)
  }, [])

  return { lang, setLang: changeLang, t: TRANSLATIONS[lang] }
}
