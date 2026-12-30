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
r = await ir('https://norambuena.org/FineTubing/?v=2'); assert.equal(await r.text(), 'ok https://eanorambuena.github.io/FineTubing/?v=2');
for (const p of ['/geoda/', '/uc-resoluciones/Home.html', '/uc-planes-de-mejora/']) assert.equal((await ir('https://norambuena.org' + p)).status, 302, p);
r = await ir('https://norambuena.org/no'); assert.equal(r.status, 404);
r = await ir('https://norambuena.org/', { method: 'POST', body: 'a' }); assert.equal(r.status, 405);
await ir('https://norambuena.org/waving/a.mp3', { headers: { range: 'bytes=0-9', cookie: 'c=1' } });
assert.equal(visto.o.headers.get('range'), 'bytes=0-9'); assert.equal(visto.o.headers.get('cookie'), null);
const enviados = [];
const env = { DESTINO: 'yo@ejemplo.cl', LIMITE: { limit: async () => ({ success: true }) }, CORREO: { send: async (c) => enviados.push(c) } };
const pedir = (body, origin = 'https://norambuena.org', e = env) =>
  w.fetch(new Request('https://norambuena.org/api/interes', { method: 'POST', body, headers: origin ? { origin } : {} }), e);
const dato = JSON.stringify({ email: 'ana@ejemplo.cl', service: 'cloud' });
assert.equal((await pedir(dato)).status, 204);
assert.equal(enviados[0].to, env.DESTINO); assert.equal(enviados[0].replyTo, 'ana@ejemplo.cl');
assert.match(enviados[0].text, /ana@ejemplo\.cl[\s\S]*Cloud \/ DevOps/);
assert.equal((await pedir(JSON.stringify({ service: 'other' }), 'https://eanorambuena.github.io')).status, 204);
assert.equal(enviados[1].replyTo, undefined);
for (const malo of ['x', 'null', '{}', '{"email":"a b@c.cl"}', '{"email":"a@b.cl\\nBcc: z@z.cl"}', '{"service":"toString"}', '{"email":"a@b.cl","x":"' + 'y'.repeat(1000) + '"}'])
  assert.equal((await pedir(malo)).status, 400, malo);
assert.equal((await pedir(dato, 'https://otro.example')).status, 403);
assert.equal((await pedir(dato, null)).status, 403);
assert.equal((await pedir(dato, 'https://norambuena.org', { ...env, LIMITE: { limit: async () => ({ success: false }) } })).status, 429);
assert.equal((await pedir(dato, 'https://norambuena.org', { ...env, CORREO: { send: async () => { throw new Error('x'); } } })).status, 502);
assert.equal(enviados.length, 2);
console.log('ok: reglas');
globalThis.fetch = real;
if (process.argv[2] === 'real') for (const p of ['/', '/news/', '/sitemap.xml', '/waving', '/waving/', '/learning-ai/', '/tarjeta-navidad/', '/kilo-drenado/', '/precios-tienda/', '/buscacursos-dl/', '/sigueme/', '/safeAndFound/', '/nada-xyz']) {
  try { const r = await ir('https://norambuena.org' + p); console.log(p, r.status, r.headers.get('content-type'), r.headers.get('location') ?? ''); } catch (e) { console.log(p, e.cause?.code ?? e.message); } }
