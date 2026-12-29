// Greeting for whoever opens the console, and silence for a warning of three.js that is not ours to fix.
const warn = console.warn
console.warn = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('THREE.Clock')) return
  warn(...args)
}

const LINE = 'font-size: 12px; color: #6b7280'
const GREETING = [
  ['\n  🥚  You found the easter egg!', 'font-size: 24px'],
  ['  ─────────────────────────────', LINE],
  ['  Hi there, fellow dev 👋', 'font-size: 14px; color: #e5e7eb'],
  ['  Built with ❤️ by Emmanuel Norambuena', 'font-size: 12px; color: #a855f7'],
  ['  https://github.com/eanorambuena/eanorambuena.github.io', 'font-size: 12px; color: #3b82f6; text-decoration: underline'],
  ['  ─────────────────────────────', LINE],
  ['  "Building products people love"\n', 'font-size: 14px; color: #e5e7eb; font-style: italic'],
]

console.clear()
console.log(GREETING.map(([text]) => `%c${text}`).join('\n'), ...GREETING.map(([, style]) => style))
