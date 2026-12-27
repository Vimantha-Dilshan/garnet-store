/* Service worker: instant repeat visits on GitHub Pages (which only caches for 10 minutes).
   Images, fonts and vendor libraries are cache-first. HTML, CSS and JS are network-first with a cache fallback. */
const V = "garnet-v1";
const CORE = ["./", "index.html", "css/site.min.css", "js/main.min.js", "assets/fonts/poppins-latin-400-normal.woff2", "assets/fonts/poppins-latin-700-normal.woff2"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== V).map((n) => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  const staticAsset = /\/(assets|vendor)\//.test(u.pathname);
  if (staticAsset) {
    e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then((res) => { if (res.ok) { const c = res.clone(); caches.open(V).then((ca) => ca.put(r, c)); } return res; })));
    return;
  }
  e.respondWith(fetch(r).then((res) => { if (res.ok) { const c = res.clone(); caches.open(V).then((ca) => ca.put(r, c)); } return res; }).catch(() => caches.match(r).then((hit) => hit || caches.match("index.html"))));
});
