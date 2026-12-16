/* SecondBrain Links moved to the address itself: this worker removes itself and sends open pages there. */
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.registration.unregister()
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(new URL('../', self.registration.scope).href)
  })())
})
