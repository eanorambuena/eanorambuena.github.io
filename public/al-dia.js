// Pone al día la página sola: cuando hay una versión nueva publicada, recarga sin avisar ni pedir nada.
// La usan este sitio y los demás del mismo dominio, con <script src="/al-dia.js" async></script>.
// Revisa cada diez minutos, al volver a la pestaña y al volver internet, y solo recarga en un momento de calma.
// Si un sitio tiene algo más que cuidar, lo dice con data-ocupada="selector": mientras exista, no se recarga.
(() => {
  if (window.alDia) return;
  window.alDia = true;
  const MIN = 6e4, CALMA = 2 * MIN, CADA = 10 * MIN, MARGEN = 3e4, GRACIA = 4000;
  const CLAVE = 'al-dia:' + location.pathname;
  const ABIERTO = ['dialog[open]', '[role="dialog"]:not([aria-hidden="true"])', document.currentScript?.dataset.ocupada].filter(Boolean).join();
  // Cuándo se publicó lo que está abierto. Si el servidor no lo dice, el navegador pone la hora actual y nunca se recarga.
  const abierta = Date.parse(document.lastModified);
  let toque = Date.now(), vuelta = 0, revisada = Date.now(), hay = false, mirando = false, marco = null, clave = false;

  const tocar = e => { if (e.type !== 'pointermove' || e.movementX || e.movementY) toque = Date.now(); };
  for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart']) addEventListener(e, tocar, { passive: true, capture: true });

  // Lo escrito en un campo se cuida mientras siga ahí. Tras escribir una clave no se recarga: habría que escribirla otra vez.
  const escritos = new Set();
  addEventListener('input', e => {
    const c = e.composedPath()[0];
    if (c.type === 'password') clave = true;
    if (c.form || !/^(range|checkbox|radio|color)$/.test(c.type)) escritos.add(c);
  }, true);
  const escribe = () => clave || [...escritos].some(c => c.isConnected && (/^(checkbox|radio)$/.test(c.type) || (c.value ?? c.textContent) !== ''));

  // Un clic dentro de un reproductor incrustado no se ve desde aquí, pero se lleva el foco.
  addEventListener('blur', () => { if (document.activeElement?.tagName === 'IFRAME') marco = document.activeElement; });
  const suena = () => marco?.isConnected || document.querySelector('iframe[src*="autoplay=1"]') || window.documentPictureInPicture?.window
    || [...document.querySelectorAll('audio,video')].some(m => !m.paused && !(m.muted && m.loop));

  const enCalma = () => (document.hidden || Date.now() - toque > CALMA || Date.now() < vuelta) && !suena() && !escribe() && !document.querySelector(ABIERTO);

  async function publicada() {
    const r = await fetch(location.pathname + location.search, { method: 'HEAD', cache: 'no-store' });
    return r.ok ? Date.parse(r.headers.get('last-modified')) : NaN;
  }
  // El navegador guarda los archivos unos minutos: la página y los que no llevan versión en el nombre se piden de nuevo antes de recargar.
  const refrescar = () => Promise.all([location.pathname + location.search, ...performance.getEntriesByType('resource').map(r => r.name)
    .filter(u => u.startsWith(location.origin + '/') && /\.(js|css)$/.test(u) && !/[.-][\w-]{8,}\.(js|css)$/.test(u))].map(async u => (await fetch(u, { cache: 'reload' })).arrayBuffer()));

  async function mirar(ahora) {
    if (mirando || !(hay ? enCalma() : ahora === true || Date.now() - revisada >= CADA)) return;
    mirando = true;
    try {
      const nueva = await publicada();
      revisada = Date.now();
      hay = nueva - abierta > MARGEN;
      if (!hay || !enCalma()) return;
      // Si ya se recargó por esta versión y volvió a llegar la antigua, se espera media hora antes de insistir.
      const antes = JSON.parse(sessionStorage.getItem(CLAVE));
      if (antes?.v === nueva && Date.now() - antes.d < 30 * MIN) return;
      await refrescar();
      if (!enCalma()) return;
      sessionStorage.setItem(CLAVE, JSON.stringify({ v: nueva, d: Date.now() }));
      location.reload();
    } catch {} finally { mirando = false; }
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - toque > CALMA) vuelta = Date.now() + GRACIA; // quien vuelve después de un rato todavía no está en nada
    mirar(!document.hidden && Date.now() - revisada > MIN);
  });
  addEventListener('pageshow', e => { if (e.persisted) mirar(true); });
  addEventListener('online', () => mirar(true));
  setInterval(mirar, MIN / 2);
})();
