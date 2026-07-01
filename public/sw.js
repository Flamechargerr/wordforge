// WordForge Service Worker — enables offline use after first visit.
// The dictionary (2.3MB gzipped) is cached on first load, so the solver
// works even without an internet connection.

const CACHE_NAME = "wordforge-v1";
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
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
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

  // Cache-first for static assets (JS, CSS, fonts, dictionary data)
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/data/") ||
    url.pathname.match(/\.(js|css|woff2?|svg|png|jpg|ico|json)$/)
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // Network-first for pages (so users get fresh content when online)
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return response;
      })
      .catch(() => caches.match(request).then((cached) => cached || caches.match("/")))
  );
});
