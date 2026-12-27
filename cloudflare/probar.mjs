import assert from 'node:assert/strict';
import w from './dominio.js';
const real = globalThis.fetch; let visto;
globalThis.fetch = async (u, o) => { visto = { u, o };
  if (u.endsWith('/waving')) return new Response(null, { status: 301, headers: { location: 'http://eanorambuena.github.io/waving/' } });
  if (u.endsWith('/no')) return new Response('no', { status: 404 });
  return new Response('ok ' + u, { headers: { etag: 'x' } }); };
const ir = (u, o) => w.fetch(new Request(u, o));
let r = await ir('https://norambuena.org/'); assert.equal(await r.text(), 'ok https://eanorambuena.github.io/'); assert.equal(r.headers.get('etag'), 'x');
r = await ir('https://www.norambuena.org/news/?a=1'); assert.deepEqual([r.status, r.headers.get('location')], [301, 'https://norambuena.org/news/?a=1']);
r = await ir('http://norambuena.org/x'); assert.equal(r.headers.get('location'), 'https://norambuena.org/x');
r = await ir('https://norambuena.org/waving'); assert.deepEqual([r.status, r.headers.get('location')], [301, 'https://norambuena.org/waving/']);
r = await ir('https://norambuena.org/FineTubing/?v=2'); assert.deepEqual([r.status, r.headers.get('location')], [302, 'https://eanorambuena.github.io/FineTubing/?v=2']);
for (const p of ['/geoda/', '/uc-resoluciones/Home.html', '/uc-planes-de-mejora/']) assert.equal((await ir('https://norambuena.org' + p)).status, 302, p);
r = await ir('https://norambuena.org/no'); assert.equal(r.status, 404);
r = await ir('https://norambuena.org/', { method: 'POST', body: 'a' }); assert.equal(r.status, 405);
await ir('https://norambuena.org/waving/a.mp3', { headers: { range: 'bytes=0-9', cookie: 'c=1' } });
assert.equal(visto.o.headers.get('range'), 'bytes=0-9'); assert.equal(visto.o.headers.get('cookie'), null);
console.log('ok: reglas');
globalThis.fetch = real;
if (process.argv[2] === 'real') for (const p of ['/', '/news/', '/sitemap.xml', '/waving', '/waving/', '/learning-ai/', '/tarjeta-navidad/', '/kilo-drenado/', '/precios-tienda/', '/buscacursos-dl/', '/sigueme/', '/safeAndFound/', '/nada-xyz']) {
  try { const r = await ir('https://norambuena.org' + p); console.log(p, r.status, r.headers.get('content-type'), r.headers.get('location') ?? ''); } catch (e) { console.log(p, e.cause?.code ?? e.message); } }
