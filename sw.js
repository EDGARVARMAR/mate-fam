/* Sin internet: el menú se guarda al instalar y cada juego la primera vez que se abre. */
const VERSION = "1e74c00147", CACHE = "matefam-" + VERSION, BASICOS = ["./", "app.css", "app.js", "audio/bienvenida.mp3", "audio/cat-antecesor.mp3", "audio/cat-cuenta.mp3", "audio/cat-horizontal.mp3", "audio/cat-vertical.mp3", "audio/elige.mp3", "audio/en/bienvenida.mp3", "audio/en/cat-antecesor.mp3", "audio/en/cat-cuenta.mp3", "audio/en/cat-horizontal.mp3", "audio/en/cat-vertical.mp3", "audio/en/elige.mp3", "audio/en/juego-1.mp3", "audio/en/juego-2.mp3", "audio/en/juego-3.mp3", "audio/en/juego-4.mp3", "audio/en/juego-5.mp3", "audio/en/juego-6.mp3", "audio/en/juego-7.mp3", "audio/en/juego-8.mp3", "audio/en/juego-9.mp3", "audio/fr/bienvenida.mp3", "audio/fr/cat-antecesor.mp3", "audio/fr/cat-cuenta.mp3", "audio/fr/cat-horizontal.mp3", "audio/fr/cat-vertical.mp3", "audio/fr/elige.mp3", "audio/fr/juego-1.mp3", "audio/fr/juego-2.mp3", "audio/fr/juego-3.mp3", "audio/fr/juego-4.mp3", "audio/fr/juego-5.mp3", "audio/fr/juego-6.mp3", "audio/fr/juego-7.mp3", "audio/fr/juego-8.mp3", "audio/fr/juego-9.mp3", "audio/juego-1.mp3", "audio/juego-2.mp3", "audio/juego-3.mp3", "audio/juego-4.mp3", "audio/juego-5.mp3", "audio/juego-6.mp3", "audio/juego-7.mp3", "audio/juego-8.mp3", "audio/juego-9.mp3", "audio/muybien/en-garin.mp3", "audio/muybien/en-leo.mp3", "audio/muybien/en-mar.mp3", "audio/muybien/en-morita.mp3", "audio/muybien/es-garin-grave.mp3", "audio/muybien/es-garin.mp3", "audio/muybien/es-leo.mp3", "audio/muybien/es-mar.mp3", "audio/muybien/es-morita.mp3", "audio/muybien/fr-garin.mp3", "audio/muybien/fr-leo.mp3", "audio/muybien/fr-mar.mp3", "audio/muybien/fr-morita.mp3", "audio/muybien/pt-garin.mp3", "audio/muybien/pt-leo.mp3", "audio/muybien/pt-mar.mp3", "audio/muybien/pt-morita.mp3", "audio/pt/bienvenida.mp3", "audio/pt/cat-antecesor.mp3", "audio/pt/cat-cuenta.mp3", "audio/pt/cat-horizontal.mp3", "audio/pt/cat-vertical.mp3", "audio/pt/elige.mp3", "audio/pt/juego-1.mp3", "audio/pt/juego-2.mp3", "audio/pt/juego-3.mp3", "audio/pt/juego-4.mp3", "audio/pt/juego-5.mp3", "audio/pt/juego-6.mp3", "audio/pt/juego-7.mp3", "audio/pt/juego-8.mp3", "audio/pt/juego-9.mp3", "datos.js", "img/garin.png", "img/grupo.webp", "img/icono-192.png", "img/icono-512.png", "img/leo.png", "img/mar.png", "img/morita.png", "img/previa-1-en.jpg", "img/previa-1-fr.jpg", "img/previa-1-pt.jpg", "img/previa-1.jpg", "img/previa-2-en.jpg", "img/previa-2-fr.jpg", "img/previa-2-pt.jpg", "img/previa-2.jpg", "img/previa-3-en.jpg", "img/previa-3-fr.jpg", "img/previa-3-pt.jpg", "img/previa-3.jpg", "img/previa-4-en.jpg", "img/previa-4-fr.jpg", "img/previa-4-pt.jpg", "img/previa-4.jpg", "img/previa-5-en.jpg", "img/previa-5-fr.jpg", "img/previa-5-pt.jpg", "img/previa-5.jpg", "img/previa-6-en.jpg", "img/previa-6-fr.jpg", "img/previa-6-pt.jpg", "img/previa-6.jpg", "img/previa-7-en.jpg", "img/previa-7-fr.jpg", "img/previa-7-pt.jpg", "img/previa-7.jpg", "img/previa-8-en.jpg", "img/previa-8-fr.jpg", "img/previa-8-pt.jpg", "img/previa-8.jpg", "img/previa-9-en.jpg", "img/previa-9-fr.jpg", "img/previa-9-pt.jpg", "img/previa-9.jpg", "img/redes/facebook.png", "img/redes/tiktok.png", "img/redes/youtube.png", "img/rostro-garin.jpg", "img/rostro-leo.jpg", "img/rostro-loky.jpg", "img/rostro-mar.jpg", "img/rostro-morita.jpg", "index.html", "instructivo.html", "manifest.webmanifest", "privacidad.html", "puente.js"];

// cache "reload": al instalar una versión nueva nunca se guarda la copia vieja que tenga el navegador
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(BASICOS.map(u => new Request(u, { cache: "reload" }))))
  .then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n.startsWith("matefam-") && n !== CACHE).map(n => caches.delete(n))))
  .then(() => self.clients.claim())));

async function responder(req) {
  const cache = await caches.open(CACHE);
  let res = await cache.match(req.url, { ignoreSearch: true });
  if (!res) {
    res = await fetch(req.mode === "navigate" ? req.url : req, { cache: "no-cache" });
    if (res.status === 200 || res.type === "opaque") cache.put(req.url, res.clone()).catch(() => {});
    return res;
  }
  // Safari pide el audio por tramos: se recorta la copia guardada
  const rango = /bytes=(\d+)-(\d*)/.exec(req.headers.get("range") || "");
  if (!rango) return res;
  const datos = await res.arrayBuffer(), a = +rango[1], b = rango[2] ? +rango[2] : datos.byteLength - 1;
  return new Response(datos.slice(a, b + 1), { status: 206, headers: {
    "Content-Type": res.headers.get("Content-Type") || "audio/mpeg",
    "Content-Range": `bytes ${a}-${b}/${datos.byteLength}`, "Content-Length": String(b - a + 1) } });
}

self.addEventListener("fetch", e => { if (e.request.method === "GET") e.respondWith(responder(e.request)); });
