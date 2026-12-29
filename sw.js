'use strict';
const CACHE_NAME = 'pdf-pro-pokjawas-v2.4.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './logo-pokjawas.png',
  './favicon.ico',
  './icon-48.png',
  './icon-192.png',
  './icon-512.png',
  './icon-192-maskable.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png'
];

function isValidAssetResponse(pathname, res) {
  if (!res || !res.ok || res.status !== 200) return false;
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (pathname.endsWith('.png') || pathname.endsWith('.ico')) return ct.startsWith('image/');
  if (pathname.endsWith('.webmanifest')) return ct.includes('json') || ct.includes('manifest');
  if (pathname.endsWith('.html') || pathname.endsWith('/')) return ct.includes('text/html');
  return true;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        CORE_ASSETS.map(async (asset) => {
          const url = new URL(asset, self.location.href);
          const res = await fetch(url.href, { cache: 'reload' });
          if (isValidAssetResponse(url.pathname, res)) {
            await cache.put(asset, res.clone());
          }
        })
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (isValidAssetResponse('/index.html', res)) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const fetched = fetch(req)
        .then((res) => {
          if (res.type === 'basic' && isValidAssetResponse(url.pathname, res)) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetched;
    })
  );
});
