// Install pages at /get-<slug>/, one per app that can be installed or downloaded. Apps that only live on the web have none.
// To add one: append an entry here, its theme to src/styles/portal-themes.css and its drawing to src/components/portal/scenes.js.
//
// `ctas`: the big buttons, main one first. `devices` says where each one is the best choice (android, iphone, computer, tv).
//   kind 'pwa'  installs the web app from `manifest`; where the browser can't do it in one tap it shows the steps.
//   kind 'file' downloads `href`; version and size are read from the published files, never written here.
// `guides`: how to install, by device. The one for the visitor's device goes first and open.

const BROWSER_GUIDES = (name, url) => [
  {
    id: 'android',
    devices: ['android'],
    title: { es: 'En un celular Android', en: 'On an Android phone' },
    steps: [
      { es: `Abre ${name} en Chrome.`, en: `Open ${name} in Chrome.`, href: url },
      { es: 'Toca los tres puntos, arriba a la derecha.', en: 'Tap the three dots, top right.' },
      { es: 'Toca «Instalar app» o «Agregar a la pantalla principal».', en: 'Tap “Install app” or “Add to home screen”.' },
    ],
  },
  {
    id: 'iphone',
    devices: ['iphone'],
    title: { es: 'En un iPhone', en: 'On an iPhone' },
    steps: [
      { es: `Abre ${name} en Safari.`, en: `Open ${name} in Safari.`, href: url },
      { es: 'Toca Compartir, el cuadrado con una flecha.', en: 'Tap Share, the square with an arrow.' },
      { es: 'Toca «Agregar a inicio».', en: 'Tap “Add to Home Screen”.' },
    ],
  },
  {
    id: 'computer',
    devices: ['computer'],
    title: { es: 'En un computador', en: 'On a computer' },
    steps: [
      { es: `Abre ${name} en Chrome o Edge.`, en: `Open ${name} in Chrome or Edge.`, href: url },
      { es: 'Haz clic en el ícono de instalar, al final de la barra de direcciones.', en: 'Click the install icon at the end of the address bar.' },
      { es: 'Haz clic en «Instalar».', en: 'Click “Install”.' },
    ],
  },
]

export const portals = [
  {
    slug: 'waving',
    name: 'Waving',
    icon: '/apps/iconos/waving-ballena.svg',
    shareImage: '/waving/icon-ballena-512.png',
    touchIcon: '/waving/apple-touch-icon-ballena.png',
    themeColor: '#2447ff',
    title: { es: 'Tu música, en el bolsillo y en la tele', en: 'Your music, in your pocket and on TV' },
    lead: {
      es: 'El reproductor de mi colección de música. Elige dónde quieres tenerlo.',
      en: 'The player for my music collection. Choose where you want it.',
    },
    ctas: [
      {
        kind: 'pwa',
        devices: ['android', 'iphone', 'computer'],
        icon: '/apps/iconos/waving-ballena.svg',
        label: { es: 'Instalar la app', en: 'Install the app' },
        detail: { es: 'Para celular o computador', en: 'For phone or computer' },
        manifest: '/waving/manifest.webmanifest',
      },
      {
        kind: 'file',
        devices: ['tv'],
        guide: 'tv',
        icon: '/apps/iconos/waving-tv.svg',
        label: { es: 'Descargar para la tele', en: 'Download for TV' },
        detail: { es: 'Android TV o Google TV', en: 'Android TV or Google TV' },
        href: '/waving/tv.apk',
        version: '/waving/tv.json',
      },
    ],
    open: { href: '/waving/', es: 'O ábrela en el navegador, sin instalar', en: 'Or open it in the browser, no install' },
    qr: '/get/qr/waving.svg',
    features: {
      title: { es: 'La misma música en todas partes', en: 'The same music everywhere' },
      items: [
        {
          title: { es: 'Escucha sin internet', en: 'Listen offline' },
          text: { es: 'Cada canción que ya sonó queda guardada en tu equipo.', en: 'Every song you have played stays saved on your device.' },
        },
        {
          title: { es: 'Tus listas te siguen', en: 'Your playlists follow you' },
          text: {
            es: 'Las listas, los favoritos y el historial pasan solos entre el celular, el computador y la tele.',
            en: 'Playlists, favorites and history move between phone, computer and TV on their own.',
          },
        },
        {
          title: { es: 'Suma tu música de YouTube', en: 'Add your YouTube music' },
          text: { es: 'Lo que guardas en la lista Música de FineTubing aparece en Waving.', en: 'What you save to the Music list in FineTubing shows up in Waving.' },
        },
      ],
    },
    guides: [
      ...BROWSER_GUIDES('Waving', '/waving/'),
      {
        id: 'tv',
        devices: ['tv'],
        title: { es: 'En la tele', en: 'On your TV' },
        steps: [
          {
            es: 'Abre Ajustes, Sistema, Información y pulsa 7 veces «Compilación del SO de Android TV». Así la tele deja instalar apps de fuera de su tienda.',
            en: 'Open Settings, System, About and press “Android TV OS build” 7 times. This lets the TV install apps from outside its store.',
          },
          { es: 'Instala Downloader, de AFTVnews, desde Google Play.', en: 'Install Downloader, by AFTVnews, from Google Play.' },
          { es: 'Ábrela, escribe esta dirección y pulsa «Go».', en: 'Open it, type this address and press “Go”.', code: 'norambuena.org/waving/tv.apk' },
          {
            es: 'Si pide permiso, entra a Ajustes, activa Downloader y vuelve. Después pulsa «Instalar».',
            en: 'If it asks for permission, go to Settings, turn on Downloader and come back. Then press “Install”.',
          },
        ],
        note: {
          es: 'En teles más antiguas, Información está dentro de Preferencias del dispositivo.',
          en: 'On older TVs, About is inside Device Preferences.',
        },
      },
    ],
    note: { es: 'La música es privada: al abrirla pide contraseña.', en: 'The music is private: it asks for a password when opened.' },
  },
]
