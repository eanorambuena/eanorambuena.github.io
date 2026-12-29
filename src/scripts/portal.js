// Install pages: language, one-tap install, and the version and size of each download.
const root = document.documentElement

document.getElementById('language').addEventListener('click', () => {
  root.lang = root.lang === 'en' ? 'es' : 'en'
  try { localStorage.setItem('portfolio-lang', root.lang) } catch { /* private window: lasts for this visit */ }
  showFileInfo()
})

/** Takes the visitor to the steps for their device, or to the ones of a given guide. */
function showSteps(guide = root.dataset.device) {
  const target = document.getElementById(`install-${guide}`) ?? document.getElementById('install')
  target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}

// Chrome on Android offers the install through this event.
let androidOffer = null
addEventListener('beforeinstallprompt', (event) => {
  if (root.dataset.device !== 'android') return
  event.preventDefault()
  androidOffer = event
})

/** Opens the browser's own install dialog. Returns false where the browser has none. */
async function installWebApp(manifest) {
  if (androidOffer) {
    const offer = androidOffer
    androidOffer = null
    await offer.prompt()
    return true
  }
  if (!navigator.install) return false
  try {
    await navigator.install({ manifest })
  } catch (error) {
    // AbortError: the person closed the dialog, so there is nothing else to show.
    return error.name === 'AbortError'
  }
  return true
}

for (const cta of document.querySelectorAll('.cta')) {
  cta.addEventListener('click', async (event) => {
    if (cta.dataset.kind === 'file') {
      showSteps(cta.dataset.guide)
      return
    }
    event.preventDefault()
    const manifest = new URL(cta.dataset.manifest, location.href).href
    if (!(await installWebApp(manifest))) showSteps()
  })
}

// A file for each computer: the page brings the Windows one and here it becomes the visitor's.
const system = /Mac/.test(navigator.userAgent) ? 'mac' : /Linux/.test(navigator.userAgent) ? 'linux' : 'windows'
for (const cta of document.querySelectorAll('[data-by-system]')) {
  const own = JSON.parse(cta.dataset.bySystem)[system]
  if (!own || root.dataset.device !== 'computer') continue
  cta.href = own.href
  cta.querySelector('.file-info').dataset.file = own.href
  for (const language of ['es', 'en']) cta.querySelector(`.cta-label [data-lang='${language}']`).textContent = own[language]
}

async function readVersion({ version, versionPattern }) {
  const response = await fetch(version, { cache: 'no-cache' })
  if (!response.ok) return ''
  if (!versionPattern) return (await response.json()).version
  return new RegExp(versionPattern).exec(await response.text())?.[1] ?? ''
}

async function readSize(file) {
  const response = await fetch(file, { method: 'HEAD', cache: 'no-cache' })
  return response.ok ? Number(response.headers.get('content-length')) : 0
}

function showFileInfo() {
  const number = new Intl.NumberFormat(root.lang, { maximumFractionDigits: 1 })
  for (const place of document.querySelectorAll('.file-info')) {
    const { current, bytes } = place.dataset
    const megabytes = bytes / 1e6
    const parts = [
      current && `${root.lang === 'en' ? 'Version' : 'Versión'} ${current}`,
      megabytes > 0 && `${number.format(megabytes < 10 ? megabytes : Math.round(megabytes))} MB`,
    ].filter(Boolean)
    place.textContent = parts.join(', ')
  }
}

for (const place of document.querySelectorAll('.file-info')) {
  Promise.all([readVersion(place.dataset).catch(() => ''), readSize(place.dataset.file).catch(() => 0)]).then(([version, size]) => {
    place.dataset.current = version
    place.dataset.bytes = size
    showFileInfo()
  })
}
