/* KawanHuni service worker — progressive enhancement for the PWA.
 *
 * Strategy (deliberately conservative so it can never serve stale listings
 * as fresh):
 *   - Precache the offline shell only ("/", "/offline", logo, manifest).
 *   - Navigations: network-first; on failure fall back to cache, then /offline.
 *   - Same-origin static assets (/_next/static, images, fonts): cache-first.
 *   - /api/* and cross-origin requests (R2 media, Supabase): always network.
 *
 * Bump CACHE_VERSION to invalidate every cache on deploy.
 */
const CACHE_VERSION = "kawanhuni-v3";
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
const ASSET_CACHE = `${CACHE_VERSION}-assets`;
const SHELL_URLS = ["/", "/offline", "/logo.jpg", "/manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => !k.startsWith(CACHE_VERSION))
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // cross-origin: network only
  if (url.pathname.startsWith("/api/")) return; // data: always network

  if (req.mode === "navigate") {
    // Network-first for pages.
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() =>
          caches
            .match(req)
            .then((hit) => hit || caches.match("/offline"))
        )
    );
    return;
  }

  // Cache-first for same-origin static assets.
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req)
          .then((res) => {
            if (res.ok && (url.pathname.startsWith("/_next/") || url.pathname.startsWith("/logo"))) {
              const copy = res.clone();
              caches.open(ASSET_CACHE).then((c) => c.put(req, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => hit)
    )
  );
});
