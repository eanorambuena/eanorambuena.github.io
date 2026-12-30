// Muestra en norambuena.org lo que está publicado en GitHub Pages (eanorambuena.github.io).
// Las direcciones github.io siguen funcionando igual: aquí solo se leen y se entregan con el dominio propio.
const DOMINIO = 'norambuena.org';
const ORIGEN = 'https://eanorambuena.github.io';

// Estas siguen en github.io y desde aquí solo se redirige:
// - geoda (antes uc-resoluciones) y uc-planes-de-mejora: herramientas de trabajo de la UC.
const EN_GITHUB = new Set(['geoda', 'uc-resoluciones', 'uc-planes-de-mejora']);

// Formulario "¿Qué buscas?" del CV: llega por correo desde DESDE.
// El Worker necesita tres bindings: DESTINO (secreto con la dirección que recibe, verificada en Email Routing;
// no va en el repo), CORREO (send_email hacia DESTINO) y LIMITE (ratelimit).
const RUTA_INTERES = '/api/interes';
const ORIGENES = new Set([`https://${DOMINIO}`, ORIGEN]);
const DESDE = 'robot@norambuena.org';
const SERVICIOS = {
  fullstack: 'Fullstack',
  mobile: 'Mobile (React Native)',
  cloud: 'Cloud / DevOps',
  frontend: 'Frontend',
  consulting: 'Consultoría técnica',
  other: 'Otro',
};
const CORREO_VALIDO = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

const estado = (status) => new Response(null, { status, headers: { 'cache-control': 'no-store' } });

async function leerJson(request) {
  const cuerpo = await request.text();
  if (cuerpo.length > 1000) return null;
  try {
    return JSON.parse(cuerpo);
  } catch {
    return null;
  }
}

async function interes(request, env) {
  if (!ORIGENES.has(request.headers.get('origin'))) return estado(403);
  const { success } = await env.LIMITE.limit({ key: request.headers.get('cf-connecting-ip') || 'sin-ip' });
  if (!success) return estado(429);

  const datos = await leerJson(request);
  const email = typeof datos?.email === 'string' ? datos.email.trim() : '';
  const servicio = Object.hasOwn(SERVICIOS, datos?.service) ? SERVICIOS[datos.service] : '';
  if (email.length > 120 || (email && !CORREO_VALIDO.test(email))) return estado(400);
  if (!email && !servicio) return estado(400);

  const correo = {
    from: { email: DESDE, name: 'Portafolio' },
    to: env.DESTINO,
    subject: 'Portafolio: alguien pidió tu CV',
    text: `Correo: ${email || 'no lo dejó'}\nBusca: ${servicio || 'no lo dijo'}\n\nDesde "¿Qué buscas?" en ${DOMINIO}`,
  };
  if (email) correo.replyTo = email;
  try {
    await env.CORREO.send(correo);
  } catch (e) {
    console.error('interes', e.code, e.message);
    return estado(502);
  }
  return estado(204);
}

const PEDIDO = ['accept', 'accept-language', 'if-modified-since', 'if-none-match', 'range', 'if-range', 'user-agent'];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== DOMINIO || url.protocol !== 'https:') {
      return Response.redirect(`https://${DOMINIO}${url.pathname}${url.search}`, 301);
    }
    if (url.pathname === RUTA_INTERES && request.method === 'POST') return interes(request, env);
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
