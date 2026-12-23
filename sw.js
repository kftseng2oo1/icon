// Icon 產生器 Service Worker
// 改版時把 v3 往上加，index.html 與 manifest.json 裡的 ?v=3 也一起加。快取名稱以 icon-app- 開頭，只清自己的，不動同網域其他 App 的快取。
const PREFIX = 'icon-app-';
const CACHE = PREFIX + 'v3';
const OLD = ['icon-v1'];
const FILES = ['./', './index.html', './manifest.json', './offline.html', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => OLD.includes(k) || (k.startsWith(PREFIX) && k !== CACHE)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// 網路優先，斷線時才用快取：上傳新版後重新開啟就會更新
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c =>
    fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; })
      .catch(() => c.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? c.match('./offline.html') : Response.error())))));
});
