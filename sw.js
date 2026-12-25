/* Replaces the old app's worker, so browsers that saved the app stop opening that copy. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('scout-')) await caches.delete(k);
  await self.registration.unregister();
})()));
