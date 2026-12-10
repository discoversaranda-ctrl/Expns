/* Service worker: a small helper script the browser keeps on the phone.
   It saves a copy of the app's files so the app opens without internet.
   It never touches your expenses (those stay in localStorage).

   When you change the app, raise the version number below. The phone then
   fetches the new files and drops the old copy. */
const VERSION = "expenses-v3";
const APP_FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];

// First visit: save the app's files.
self.addEventListener("install", event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

// New version: delete copies saved by older versions.
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

// Every request: try the network first so you get updates when online,
// fall back to the saved copy when offline. Fonts are saved as they load.
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(VERSION).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
