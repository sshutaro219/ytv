// オフラインでも開けるように、アプリ本体と本のデータを端末に置いておく。
const APP = 'ytv-app-bd72ddaa8004', BOOK = 'ytv-book-6a7c5d9ff0dd';
const APP_FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil((async () => {
  await (await caches.open(APP)).addAll(APP_FILES.map(u => new Request(u, { cache: 'reload' })));
  const b = await caches.open(BOOK); if (!(await b.match('book.enc'))) await b.add('book.enc');
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== APP && k !== BOOK) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
