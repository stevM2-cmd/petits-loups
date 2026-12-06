// Application fermée : on vide les caches, on se désinscrit, et tout passe par le réseau.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.clients.claim();
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({type:'window'})) c.navigate(c.url);
})()));
self.addEventListener('fetch', e => { if (e.request.mode === 'navigate') e.respondWith(fetch('index.html', {cache:'no-store'})); });
