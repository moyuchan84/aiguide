// 화면 파일을 하나 더 보관해 둔다. 늘 새 파일을 먼저 찾고, 인터넷이 없을 때만 보관한 것을 쓴다.
const NAME = 'dajim-1';
const FILES = ['./', 'config.js', 'practice.js', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('dajim-') && k !== NAME).map((k) => caches.delete(k))))));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) ?? (e.request.mode === 'navigate' ? caches.match('./') : Response.error())));
});
