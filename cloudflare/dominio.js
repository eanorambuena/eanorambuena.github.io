// Muestra en norambuena.org lo que está publicado en GitHub Pages (eanorambuena.github.io).
// Las direcciones github.io siguen funcionando igual: aquí solo se leen y se entregan con el dominio propio.
const DOMINIO = 'norambuena.org';
const ORIGEN = 'https://eanorambuena.github.io';

// Estas siguen en github.io y desde aquí solo se redirige:
// - finetubing: hasta comprobar que Google deja entrar desde el dominio.
// - geoda (antes uc-resoluciones) y uc-planes-de-mejora: herramientas de trabajo de la UC.
const EN_GITHUB = new Set(['finetubing', 'geoda', 'uc-resoluciones', 'uc-planes-de-mejora']);

const PEDIDO = ['accept', 'accept-language', 'if-modified-since', 'if-none-match', 'range', 'if-range', 'user-agent'];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.hostname !== DOMINIO || url.protocol !== 'https:') {
      return Response.redirect(`https://${DOMINIO}${url.pathname}${url.search}`, 301);
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Método no permitido', { status: 405, headers: { allow: 'GET, HEAD' } });
    }

    const destino = ORIGEN + url.pathname + url.search;
    const app = url.pathname.split('/')[1].toLowerCase();
    if (EN_GITHUB.has(app)) return Response.redirect(destino, 302);

    const headers = new Headers();
    for (const h of PEDIDO) if (request.headers.has(h)) headers.set(h, request.headers.get(h));
    const res = await fetch(destino, { method: request.method, headers, redirect: 'manual' });

    // GitHub redirige, por ejemplo, de /waving a /waving/: la dirección tiene que seguir en el dominio propio.
    const location = res.headers.get('location');
    if (location) {
      const a = new URL(location, destino);
      if (a.hostname === new URL(ORIGEN).hostname) {
        const salida = new Response(null, res);
        salida.headers.set('location', `https://${DOMINIO}${a.pathname}${a.search}`);
        return salida;
      }
    }
    return res;
  },
};
