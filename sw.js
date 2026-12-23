// Holt immer zuerst die neueste Version aus dem Internet; ohne Internet die zuletzt gespeicherte.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open('app').then(c => c.put(e.request, k))); }
    return r;
  }).catch(async () => (await caches.match(e.request)) || Response.error()));
});
