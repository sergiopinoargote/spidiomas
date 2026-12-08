// La app se mudó a https://sergiopinoargote.github.io/sp-idiomas/
// Este service worker borra la caché antigua, se da de baja y recarga las pestañas abiertas.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: "window" })) client.navigate(client.url);
  })());
});
