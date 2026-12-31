// Offline-capable Service Worker for AetherPhysique PWA (v1.4)
const CACHE_NAME = "aetherphysique-v1.4";

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./js/i18n.js",
  "./js/audio.js",
  "./js/math-check.js",
  "./js/ranks.js",
  "./js/diagrams.js",
  "./js/curriculum/lycee-pc.js",
  "./js/curriculum/prepa-pc.js",
  "./js/curriculum/lycee-pc-ext.js",
  "./js/curriculum/prepa-pc-sup-ext.js",
  "./js/curriculum/prepa-pc-spe-ext.js",
  "./js/curriculum/ext-pc-v13.js",
  "./js/curriculum/ext-pc-v14.js",
  "./js/curriculum/index.js",
  "./js/revision-pc.js",
  "./js/demonstrations-pc.js",
  "./js/app.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(PRECACHE_ASSETS.map((url) => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  // Cache-first for KaTeX & Google Fonts CDN so formulas work seamlessly offline
  if (url.hostname.includes("jsdelivr.net") || url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com")) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return resp;
        }).catch(() => cached);
      })
    );
    return;
  }

  // Network-first with cache fallback for app assets so GitHub Pages updates arrive immediately
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return resp;
        })
        .catch(() => caches.match(event.request).then((c) => c || caches.match("./index.html")))
    );
  }
});
