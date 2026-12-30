/* 離線快取：先用網路拿最新版，沒網路時用快取。新增章節後把 V 加 1。 */
const V = "daily8-v19";
const FILES = ["./", "index.html", "core.js", "app.js", "ch/subjects.js", "ch/c15.js", "ch/c16.js", "ch/c17.js", "ch/c18.js", "ch/c19.js", "ch/c20.js", "ch/c24.js", "ch/c7.js", "ch/c12.js", "ch/c13.js", "ch/c14.js", "ch/c4.js", "ch/c5.js", "ch/c6.js", "ch/c8.js", "ch/c9.js", "ch/c10.js", "ch/c11.js", "ch/c21.js", "ch/c22.js", "ch/c23.js", "ch/concept.js", "ch/past.js", "ch/pq1.js", "ch/pq2.js", "ch/pq3.js", "ch/pq4.js", "ch/pc1.js", "ch/pc2.js",
  "vendor/katex/katex.min.js", "vendor/katex/katex.min.css", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const same = new URL(e.request.url).origin === location.origin;
  e.respondWith((same ? fetch(e.request.url, { cache: "no-store" }) : fetch(e.request)).then(r => {
    if (r.ok && same) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
