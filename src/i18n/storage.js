// Language chosen by the visitor. It is kept in the browser and announced with an event.
export const LANG_KEY = 'portfolio-lang'
export const LANG_EVENT = 'langchange'

export const currentLang = () => localStorage.getItem(LANG_KEY) || 'es'

export function changeLang(lang) {
  localStorage.setItem(LANG_KEY, lang)
  window.dispatchEvent(new CustomEvent(LANG_EVENT))
}
