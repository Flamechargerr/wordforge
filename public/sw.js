// WordForge Service Worker — enables offline use after first visit.
// The dictionary (2.3MB gzipped) is cached on first load, so the solver
// works even without an internet connection.

const CACHE_NAME = "wordforge-v4";
const CORE_ASSETS = [
  "/",
  "/favicon.svg",
  "/manifest.json",
];

// Install: cache core assets (but NOT the dictionary — it's 8.6MB,
// cache it on first fetch instead to avoid slowing down install)
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

// Activate: clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key.startsWith("wordforge-") && key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch: cache-first for static assets, network-first for pages
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle GET requests
  if (request.method !== "GET") return;

  // Skip cross-origin requests (analytics, ads, fonts)
  if (url.origin !== self.location.origin) return;

  const hashed = url.pathname.startsWith("/_next/static/");
  const page = request.mode === "navigate";
  const dictionary = ["/data/enable.json", "/data/word-index.json", "/data/word-definitions.json"].includes(url.pathname);
  if (!page && !hashed && !dictionary) return;
  if (request.headers.has("range") || (page && url.search)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME).catch(() => null);
    if (hashed) {
      const hit = await cache?.match(request);
      if (hit) return hit;
    }
    let response;
    try {
      response = await fetch(request);
    } catch {
      return (await cache?.match(request)) ??
        (page ? await cache?.match("/") : undefined) ?? Response.error();
    }
    // Never persist arbitrary browsing history or redirect responses.
    if (cache && response.status === 200 && !response.redirected &&
        (hashed || dictionary || url.pathname === "/")) {
      await cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  })());
});
