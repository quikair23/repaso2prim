/* =====================================================================
   SERVICE WORKER · hace que la app funcione sin internet
   - Con internet: siempre pide la versión nueva (así salen los temas nuevos)
     y guarda una copia.
   - Sin internet: usa la copia guardada.
   ===================================================================== */
const CACHE = 'juegos2-v1';
const BASE = ['./', 'index.html', 'juego.html', 'estilo.css?v=1', 'ayudas.js?v=1', 'temas.js?v=1', 'motor.js?v=1',
  'manifest.json', 'iconos/icon-192.png', 'iconos/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

/* La portada pide que se guarden todos los temas de la lista, para tenerlos sin internet */
self.addEventListener('message', e => {
  const urls = e.data && e.data.guardar;
  if (!Array.isArray(urls)) return;
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(urls.map(u => c.add(u).catch(() => {})))));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    // «no-cache»: pregunta siempre al servidor si hay versión nueva (si no la hay, no se vuelve a descargar)
    fetch(req.mode === 'navigate' ? req : new Request(req, {cache:'no-cache'})).then(res => {
      if (res.ok){ const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match(req, {ignoreSearch:true})))
  );
});
