var CACHE = "recitation-v1";
var FILES = [
  "./", "manifest.webmanifest",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png",
  "fonts/eb-garamond-latin-400-normal.woff2",
  "fonts/eb-garamond-latin-500-normal.woff2",
  "fonts/eb-garamond-latin-400-italic.woff2",
  "fonts/cormorant-garamond-latin-300-normal.woff2",
  "fonts/cormorant-garamond-latin-400-normal.woff2",
  "fonts/cormorant-garamond-latin-400-italic.woff2",
  "fonts/courier-prime-latin-400-normal.woff2"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("recitation-") === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Open instantly from the cache, and refresh it in the background for next time.
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  var key = e.request.mode === "navigate" ? "./" : e.request;
  var cache = caches.open(CACHE);
  var hit = cache.then(function (c) { return c.match(key); });
  var fresh = fetch(e.request.url, { cache: "no-cache" }).then(function (r) {
    if (!r.ok) return r;
    var copy = r.clone();
    return cache.then(function (c) { return c.put(key, copy); }).then(function () { return r; });
  });
  e.waitUntil(fresh.catch(function () {}));
  e.respondWith(hit.then(function (h) { return h || fresh; }));
});
