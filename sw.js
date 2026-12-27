// Rad bez interneta. Kad mreže ima, uvijek se uzima najnovija verzija sa servera,
// a kad je nema (ili kasni više od 3 s), otvara se zadnja spremljena.
const CACHE = 'bela-popis-v2';
const FILES = ['./bela.html', './manifest.json', './popis-180.png', './popis-192.png', './popis-512.png', './popis-maska.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // Ista domena može imati i druge aplikacije, zato brišemo samo svoje stare verzije.
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('bela-popis-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const mine = FILES.some(f => new URL(f, self.registration.scope).pathname === url.pathname);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !mine) return;
  const key = url.origin + url.pathname;
  const fresh = fetch(url.href, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  const saved = () => caches.open(CACHE).then(c => c.match(key));
  e.respondWith((async () => {
    const late = new Promise(r => setTimeout(r, 3000));
    try {
      const res = await Promise.race([fresh, late]);
      if (res?.ok) return res;
      return await saved() ?? res ?? await fresh;
    } catch {
      return await saved() ?? Response.error();
    }
  })());
});
