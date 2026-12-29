// Install pages at /get-<slug>/, one per app that can be installed or downloaded. Apps that only live on the web have none.
// To add one: append an entry here, its theme to src/styles/portal-themes.css and its drawing to src/components/portal/scenes.js.
//
// `ctas`: the big buttons, main one first. `devices` says where each one is the best choice (android, iphone, computer, tv).
//   kind 'pwa'  installs the web app from `manifest`; where the browser can't do it in one tap it shows the steps.
//   kind 'file' downloads `href`; version and size are read from the published files, never written here.
//               `bySystem` swaps the file and label on a Mac or Linux computer.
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

const APK_GUIDE = (name) => ({
  id: 'android',
  devices: ['android', 'computer', 'iphone', 'tv'],
  title: { es: 'En tu celular Android', en: 'On your Android phone' },
  steps: [
    { es: 'Toca «Descargar para Android» y abre el archivo.', en: 'Tap “Download for Android” and open the file.' },
    { es: 'Si el celular pregunta, permite instalar apps desde tu navegador.', en: 'If the phone asks, allow installing apps from your browser.' },
    { es: `Toca «Instalar» y abre ${name}.`, en: `Tap “Install” and open ${name}.` },
  ],
})

const ANDROID_ONLY = { devices: ['iphone'], es: 'Funciona solo en celulares Android.', en: 'It only works on Android phones.' }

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
  {
    slug: 'finetubing',
    name: 'FineTubing',
    icon: '/apps/iconos/finetubing.svg',
    shareImage: '/FineTubing/icono-subrayado-512.png',
    touchIcon: '/FineTubing/icono-subrayado-apple-180.png',
    themeColor: '#ffffff',
    title: { es: 'Videos de YouTube elegidos por tus gustos,', en: 'YouTube videos picked for your taste,' },
    titleMark: { es: 'sin relleno', en: 'no filler' },
    lead: {
      es: 'Lee los comentarios antes que tú y deja solo lo que vale la pena.',
      en: 'It reads the comments before you do and keeps only what is worth your time.',
    },
    ctas: [
      {
        kind: 'pwa',
        devices: ['android', 'iphone', 'computer'],
        label: { es: 'Instalar la app', en: 'Install the app' },
        detail: { es: 'Gratis, para celular o computador', en: 'Free, for phone or computer' },
        manifest: '/FineTubing/manifest.webmanifest',
      },
    ],
    open: { href: '/FineTubing/', es: 'O úsala en el navegador, sin instalar', en: 'Or use it in the browser, no install' },
    qr: '/get/qr/finetubing.svg',
    features: {
      title: { es: 'Menos buscar, más ver', en: 'Less searching, more watching' },
      items: [
        {
          title: { es: 'Descarta lo malo', en: 'It drops the bad ones' },
          text: {
            es: 'Si en los comentarios se quejan de relleno, el video no aparece. Los Shorts tampoco.',
            en: 'If the comments complain about filler, the video does not show up. Neither do Shorts.',
          },
        },
        {
          title: { es: 'Pregunta qué quieres hoy', en: 'It asks what you want today' },
          text: { es: 'Algo entretenido, informativo, ambas cosas o lo de siempre.', en: 'Something entertaining, informative, both, or the usual.' },
        },
        {
          title: { es: 'Guarda en tus listas', en: 'It saves to your playlists' },
          text: { es: 'En las de YouTube o en las propias de FineTubing.', en: 'Your YouTube ones or the ones inside FineTubing.' },
        },
      ],
    },
    guides: BROWSER_GUIDES('FineTubing', '/FineTubing/'),
    links: [{ href: '/FineTubing/privacidad.html', es: 'Qué guarda FineTubing de ti', en: 'What FineTubing keeps about you' }],
  },
  {
    slug: 'kunde',
    name: 'Kunde',
    icon: '/apps/iconos/kunde.png',
    shareImage: '/apps/iconos/kunde.png',
    themeColor: '#ffe500',
    title: { es: 'El más barato no siempre conviene', en: 'The cheapest is not always the better buy' },
    lead: {
      es: 'Fotografía dos conservas y Kunde te dice cuál conviene por kilo drenado, que es lo que de verdad te comes.',
      en: 'Take a photo of two cans and Kunde tells you which is the better buy per drained kilo, the part you actually eat.',
    },
    notice: ANDROID_ONLY,
    ctas: [
      {
        kind: 'file',
        devices: ['android', 'computer'],
        guide: 'android',
        label: { es: 'Descargar para Android', en: 'Download for Android' },
        detail: { es: 'Gratis', en: 'Free' },
        href: '/kilo-drenado/kunde.apk',
        version: '/kilo-drenado/version.json',
      },
    ],
    qr: '/get/qr/kunde.svg',
    features: {
      title: { es: 'Tu compañera de supermercado', en: 'Your supermarket companion' },
      items: [
        {
          title: { es: 'Revisa la boleta', en: 'Checks the receipt' },
          text: { es: 'Compara lo que te cobraron con los flejes que fotografiaste.', en: 'Compares what you were charged with the shelf tags you photographed.' },
        },
        {
          title: { es: 'Funciona sin señal', en: 'Works without signal' },
          text: { es: 'Lee los precios en el teléfono y te dice el resultado en voz alta.', en: 'It reads prices on the phone and says the result out loud.' },
        },
        {
          title: { es: 'No pierde nada', en: 'Loses nothing' },
          text: {
            es: 'Si entras con Google, tus precios y fotos quedan respaldados solo en tu cuenta.',
            en: 'If you sign in with Google, your prices and photos are backed up to your account only.',
          },
        },
      ],
    },
    guides: [APK_GUIDE('Kunde')],
    note: { es: 'Las versiones nuevas llegan solas a la app.', en: 'New versions reach the app on their own.' },
    links: [{ href: '/kilo-drenado/privacidad.html', es: 'Qué guarda Kunde de ti', en: 'What Kunde keeps about you' }],
  },
  {
    slug: 'buscacursos-uc',
    name: 'Buscacursos UC',
    icon: '/apps/iconos/buscacursos-uc.svg',
    shareImage: '/buscacursos-dl/tutorial/paso-0.png',
    themeColor: '#f7f7f5',
    title: { es: 'Pregúntale a Claude por los ramos de la UC', en: 'Ask Claude about UC courses' },
    lead: {
      es: 'Horarios, profesores, vacantes, requisitos y programas, en una conversación.',
      en: 'Schedules, professors, seats, requirements and syllabi, in a conversation.',
    },
    notice: {
      devices: ['android', 'iphone', 'tv'],
      es: 'Se instala en un computador, dentro de Claude Desktop.',
      en: 'It installs on a computer, inside Claude Desktop.',
    },
    ctas: [
      {
        kind: 'file',
        devices: ['computer'],
        guide: 'computer',
        label: { es: 'Descargar para Windows', en: 'Download for Windows' },
        detail: { es: 'Gratis', en: 'Free' },
        href: '/buscacursos-dl/buscacursos-uc-windows.mcpb',
        version: '/buscacursos-dl/',
        versionPattern: '<option value="([^"]+)" selected>',
        bySystem: {
          mac: { es: 'Descargar para Mac', en: 'Download for Mac', href: '/buscacursos-dl/buscacursos-uc-macos.mcpb' },
          linux: { es: 'Descargar para Linux', en: 'Download for Linux', href: '/buscacursos-dl/buscacursos-uc-linux.mcpb' },
        },
      },
    ],
    open: {
      href: '/buscacursos-dl/',
      es: 'Otros sistemas, tutorial y versiones anteriores',
      en: 'Other systems, tutorial and earlier versions (in Spanish)',
    },
    features: {
      title: { es: 'Todo el catálogo, al instante', en: 'The whole catalog, instantly' },
      items: [
        {
          title: { es: 'Arma tu horario', en: 'Build your timetable' },
          text: { es: 'Pide las secciones que no chocan con lo que ya tienes.', en: 'Ask for the sections that fit with what you already have.' },
        },
        {
          title: { es: 'Entiende los requisitos', en: 'Understand requirements' },
          text: { es: 'Qué necesitas para un ramo y qué ramos abre.', en: 'What a course needs and which courses it opens.' },
        },
        {
          title: { es: 'Lee los programas', en: 'Read the syllabi' },
          text: { es: 'Busca por tema entre más de 43 mil ramos.', en: 'Search by topic among more than 43 thousand courses.' },
        },
      ],
    },
    guides: [
      {
        id: 'computer',
        devices: ['computer'],
        title: { es: 'En Claude Desktop', en: 'In Claude Desktop' },
        steps: [
          { es: 'Descarga el archivo.', en: 'Download the file.' },
          {
            es: 'En Claude Desktop abre Configuración, Extensiones y arrastra el archivo a esa ventana.',
            en: 'In Claude Desktop open Settings, Extensions and drag the file into that window.',
          },
          {
            es: 'Haz clic en «Instalar». Si pide «Cookies de Buscacursos», déjalo vacío.',
            en: 'Click “Install”. If it asks for “Cookies de Buscacursos”, leave it empty.',
          },
          { es: 'Abre un chat nuevo y pregunta.', en: 'Open a new chat and ask.' },
        ],
      },
    ],
    note: {
      es: 'Proyecto independiente, no afiliado a la Pontificia Universidad Católica de Chile. Se actualiza solo.',
      en: 'Independent project, not affiliated with Pontificia Universidad Católica de Chile. It updates on its own.',
    },
  },
]
