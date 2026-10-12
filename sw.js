'use strict';

//缓存 /json/ 与 /assets/ 下的同源静态资源
//策略：stale-while-revalidate（先回缓存保证速度，后台请求更新缓存）
const CACHE_NAME = 'wzq02-cache-v1';
const CACHE_PREFIXES = ['/assets/', '/json/'];

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((names) => Promise.all(
            names.filter((name) => name.startsWith('wzq02-') && name !== CACHE_NAME)
                .map((name) => caches.delete(name))
        )).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET') return;
    const url = new URL(e.request.url);
    if (url.origin !== self.location.origin) return;
    const shouldCache = CACHE_PREFIXES.some((prefix) => url.pathname.startsWith(prefix));
    if (!shouldCache) return;
    e.respondWith(
        caches.open(CACHE_NAME).then((cache) =>
            cache.match(e.request).then((cached) => {
                const fetching = fetch(e.request).then((resp) => {
                    if (resp && resp.status === 200) {
                        cache.put(e.request, resp.clone());
                    }
                    return resp;
                }).catch(() => cached);
                return cached || fetching;
            })
        )
    );
});
