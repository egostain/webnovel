const V = 'webnovel-v10';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-green-192.png', './icon-green-512.png', './icon-green-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('webnovel-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// 같은 출처만 처리: 네트워크 우선(최신판), 오프라인이면 캐시
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
