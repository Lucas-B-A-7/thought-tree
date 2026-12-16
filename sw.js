/* Generated at build time. Offline cache for SecondBrain Links, which replaced V2 at this address (owner, 2026-12-16): V2's old caches go too. */
const CACHE = 'sb-links-5e397825ad2a'
const FILES = ["./","./assets/atkinson-hyperlegible-next-latin-400-normal-DPp7N0cD.woff","./assets/atkinson-hyperlegible-next-latin-400-normal-FfmJh7DR.woff2","./assets/atkinson-hyperlegible-next-latin-500-normal-B0CYqHl3.woff","./assets/atkinson-hyperlegible-next-latin-500-normal-gHP6TDRs.woff2","./assets/atkinson-hyperlegible-next-latin-600-normal-BBuhw47K.woff2","./assets/atkinson-hyperlegible-next-latin-600-normal-BhgCag5w.woff","./assets/atkinson-hyperlegible-next-latin-700-normal-C2qZD_Q9.woff","./assets/atkinson-hyperlegible-next-latin-700-normal-Dpiyiu63.woff2","./assets/atkinson-hyperlegible-next-latin-ext-400-normal-BalHKn7d.woff2","./assets/atkinson-hyperlegible-next-latin-ext-400-normal-qxMiU51n.woff","./assets/atkinson-hyperlegible-next-latin-ext-500-normal-CUASR3PD.woff2","./assets/atkinson-hyperlegible-next-latin-ext-500-normal-oZS3KxrF.woff","./assets/atkinson-hyperlegible-next-latin-ext-600-normal-BBAQIogt.woff","./assets/atkinson-hyperlegible-next-latin-ext-600-normal-kZZEtAc7.woff2","./assets/atkinson-hyperlegible-next-latin-ext-700-normal-292QVhS1.woff","./assets/atkinson-hyperlegible-next-latin-ext-700-normal-CBw-mJf_.woff2","./assets/embed.worker-CUneVrv8.js","./assets/index-B8R9wLLP.js","./assets/index-BzTjD-Ko.css","./assets/supabase-backend-CXoo3_Yz.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./models/Xenova/gte-small/config.json","./models/Xenova/gte-small/onnx/model_quantized.onnx","./models/Xenova/gte-small/special_tokens_map.json","./models/Xenova/gte-small/tokenizer.json","./models/Xenova/gte-small/tokenizer_config.json","./ort/ort-wasm-simd-threaded.asyncify.mjs","./ort/ort-wasm-simd-threaded.asyncify.wasm"]
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new URL(f, self.registration.scope).href))))
  self.skipWaiting()
})
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => (k.startsWith('sb-links-') || k.startsWith('thought-tree-')) && k !== CACHE).map((k) => caches.delete(k)))))
  self.clients.claim()
})
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(
      (hit) => hit || fetch(event.request).catch(() => caches.match(new URL('./index.html', self.registration.scope).href))
    )
  )
})
// Owner, 2026-11-27: "Ponder later". The push carries only a reminder id; the title and note come from the
// copy the app keeps on this phone (ponder-map), so the server never sees them.
self.addEventListener('push', (event) => {
  let data = {}
  try { data = event.data ? event.data.json() : {} } catch (e) {}
  event.waitUntil((async () => {
    let entry
    try {
      const hit = await caches.match(new URL('./ponder-map.json', self.registration.scope).href, { cacheName: 'links-ponder-map' })
      if (hit) entry = (await hit.json())[data.reminderId]
    } catch (e) {}
    const title = entry ? 'Ponder later: ' + entry.title : 'Ponder later'
    const body = entry ? (entry.note || 'Tap to open it.') : 'A thought you wanted to come back to. Tap to open SecondBrain.'
    await self.registration.showNotification(title, { body, tag: data.reminderId || 'ponder', data: { itemId: entry ? entry.itemId : null }, icon: './icons/icon-192.png', badge: './icons/icon-192.png' })
  })())
})
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const itemId = event.notification.data && event.notification.data.itemId
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    for (const client of windows) {
      await client.focus()
      if (itemId) client.postMessage({ type: 'ponder-open', itemId })
      return
    }
    await self.clients.openWindow(new URL(itemId ? './?open=' + encodeURIComponent(itemId) : './', self.registration.scope).href)
  })())
})
