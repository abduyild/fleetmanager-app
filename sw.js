// Kill-Switch: Diese Seite hat keinen Service Worker mehr. Browser, die noch den alten (der früheren Web-App) haben,
// holen sich diese Datei, räumen alles auf und melden den Worker ab. Die Datei bleibt dauerhaft am selben Pfad liegen.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.clients.claim();
    await self.registration.unregister();
    const windows = await self.clients.matchAll({ type: "window" });
    for (const client of windows) {
      try { await client.navigate(client.url); } catch (_) { /* Fenster schon zu */ }
    }
  })());
});
