const CACHE = "pf-workout-v55";
const ASSETS = [
  "./",
  "./index.html",
  "./version.txt",
  "./styles.css?v=55",
  "./app.js?v=55",
  "./phone-qr.png",
  "./manifest.webmanifest?v=19",
  "./apple-touch-icon.png?v=14",
  "./icon-192.png?v=14",
  "./icon-512.png?v=14",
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
  const url = new URL(event.request.url);
  const isAppFile = event.request.mode === "navigate"
    || url.pathname.endsWith(".html")
    || url.pathname.endsWith(".js")
    || url.pathname.endsWith(".css")
    || url.pathname.endsWith("sw.js")
    || url.pathname.endsWith(".webmanifest")
    || url.pathname.endsWith("version.txt");
  event.respondWith(
    isAppFile
      ? fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match(event.request))
      : caches.match(event.request).then((cached) => {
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
