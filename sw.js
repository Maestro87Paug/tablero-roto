/* Guarda el juego en el dispositivo para poder abrirlo sin conexión.
   Con red se sirve siempre la última versión; sin red, o si tarda demasiado, la guardada. */
const CACHE = "tablero-roto";
const PAGE = new URL("./", self.location).href;
const WAIT = 4000;

async function refresh() {
  const res = await fetch(PAGE, {cache: "no-cache"});
  if (!res.ok) throw new Error("HTTP " + res.status);
  const cache = await caches.open(CACHE);
  await cache.put(PAGE, res.clone());
  return res;
}

self.addEventListener("install", e => e.waitUntil(refresh().then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const {pathname} = new URL(e.request.url), home = new URL(PAGE).pathname;
  if (e.request.mode !== "navigate" || (pathname !== home && pathname !== home + "index.html")) return;
  const fresh = refresh();
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const saved = await caches.open(CACHE).then(c => c.match(PAGE)).catch(() => null);
    if (!saved) return fresh.catch(() => fetch(e.request));
    const late = new Promise(done => setTimeout(done, WAIT, saved));
    return Promise.race([fresh, late]).catch(() => saved);
  })());
});
