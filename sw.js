/* Service worker mínimo: permite instalar la web como app.
   Siempre pide la versión más reciente a la red; si no hay conexión, usa la copia guardada. */
const CACHE = 'eras-tierra-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Comparte dominio con el widget de Lienzo Web: ese va siempre directo a la red
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/lienzo-web/')) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { if (r.status === 200) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; })
      .catch(() => caches.match(e.request))
  );
});
