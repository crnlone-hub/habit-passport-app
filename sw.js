// Hält die App ohne Internet bereit. Die Daten liegen getrennt davon, siehe store.js.
const CACHE = 'habit-39932a7adb09', FILES = ['./', 'app/', 'abgleich.html', 'store.js', 'app/manifest.webmanifest', 'app/icon-192.png', 'app/icon-512.png', 'app/icon-maskable.png'];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(all => Promise.all(all.filter(k => k.startsWith('habit-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  // Anfragen ans Gerät gehen daran vorbei
  if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
