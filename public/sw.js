// Only these public pages are available offline. Never cache visited dictionary
// URLs, search parameters, advertising scripts or external requests.
const CACHE_NAME = "wordforge-v5";
const pages = new Set(["/", "/unscramble/", "/practice/"]);
const dictionaries = new Set([
  "/data/enable.json?v=1",
  "/data/word-index.json?v=2",
  "/data/word-definitions.json?v=2",
]);

self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys().catch(() => []);
    await Promise.all(keys.filter(key => /^wordforge-v[1-4]$/.test(key)).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || request.headers.has("range")) return;
  const asset = url.pathname.startsWith("/_next/static/") && !url.search;
  const page = request.mode === "navigate" && pages.has(url.pathname) && !url.search;
  if (!asset && !page && !dictionaries.has(url.pathname + url.search)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME).catch(() => null);
    if (asset) {
      const hit = await cache?.match(request);
      if (hit) return hit;
    }
    let response;
    try {
      response = await fetch(request);
    } catch {
      return (await cache?.match(request)) ?? Response.error();
    }
    if (cache && response.status === 200 && !response.redirected) {
      await cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  })());
});
