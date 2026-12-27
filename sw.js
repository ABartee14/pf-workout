const CACHE = "pf-workout-v10";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=10",
  "./app.js?v=10",
  "./phone-qr.png",
  "./manifest.webmanifest",
  "./apple-touch-icon.png",
  "./machines/ab-crunch.jpg",
  "./machines/back-extension.jpg",
  "./machines/bicep-curl.jpg",
  "./machines/cable-tower.jpg",
  "./machines/calf-raise.jpg",
  "./machines/captains-chair.jpg",
  "./machines/chest-press.jpg",
  "./machines/incline-press.jpg",
  "./machines/lat-pulldown.jpg",
  "./machines/lateral-raise.jpg",
  "./machines/leg-curl.jpg",
  "./machines/leg-extension.jpg",
  "./machines/leg-press.jpg",
  "./machines/pec-deck.jpg",
  "./machines/rear-delt.jpg",
  "./machines/seated-row.jpg",
  "./machines/shoulder-press.jpg",
  "./machines/tricep-press.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetched = fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => cached);
      return cached || fetched;
    })
  );
});
