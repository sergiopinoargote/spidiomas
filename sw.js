const CACHE_NAME = "idiomas-app-v47";
const APP_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./curriculum-a1-it.js",
  "./curriculum-a1-en.js",
  "./curriculum-a1-pt.js",
  "./curriculum-a1-es.js",
  "./curriculum-a1-fr.js",
  "./curriculum-a1-de.js",
  "./curriculum-a1-zh.js",
  "./curriculum-a1-ja.js",
  "./curriculum-a1-ar.js",
  "./curriculum-a1-hi.js",
  "./curriculum-a2-it.js",
  "./curriculum-a2-other.js",
  "./curriculum-b1.js",
  "./curriculum-b2-c2.js",
  "./learning-resources.js",
  "./vendor/supabase.js",
  "./vendor/gsap.min.js",
  "./vendor/ScrollTrigger.min.js",
  "./parallax.js",
  "./config.js",
  "./api.js",
  "./gamification.js",
  "./effects.js",
  "./speech.js",
  "./emoji.js",
  "./mascot.js",
  "./ui-i18n.js",
  "./licencias/index.html",
  "./privacidad/index.html",
  "./terminos/index.html",
  "./assets/flags/en.svg",
  "./assets/flags/es.svg",
  "./assets/flags/pt.svg",
  "./assets/flags/fr.svg",
  "./assets/flags/it.svg",
  "./assets/flags/de.svg",
  "./assets/flags/zh.svg",
  "./assets/flags/ja.svg",
  "./assets/flags/ar.svg",
  "./assets/flags/hi.svg",
  "./assets/scenes/saludos.svg",
  "./assets/scenes/datos.svg",
  "./assets/scenes/familia.svg",
  "./assets/scenes/trabajo.svg",
  "./assets/scenes/casa.svg",
  "./assets/scenes/transporte.svg",
  "./assets/scenes/compras.svg",
  "./assets/scenes/historias.svg",
  "./assets/mascot/idle.svg",
  "./assets/mascot/happy.svg",
  "./assets/mascot/retry.svg",
  "./assets/mascot/party.svg",
  "./assets/mascot/trophy.svg",
  "./script.js",
  "./manifest.json",
  "./logo-sp-idiomas-192.png",
  "./logo-sp-idiomas-512.png"
];

// Una respuesta que pasó por una redirección no se puede usar para abrir una página: el navegador
// la rechaza ("no se puede obtener acceso a esta página"). Por eso nunca se guarda ni se sirve.
function cacheable(response) {
  return response.ok && !response.redirected && response.type !== "opaqueredirect";
}

function offlineNavigationFallback(request) {
  const url = new URL(request.url);
  const legalRoutes = ["/licencias/", "/privacidad/", "/terminos/"];
  const legalRoute = legalRoutes.find((route) => url.pathname.endsWith(route));
  const cachedUrl = legalRoute
    ? new URL(`${legalRoute}index.html`, request.url).toString()
    : "./index.html";
  return caches.match(cachedUrl);
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(APP_ASSETS.map(async (asset) => {
        // "reload" salta la caché HTTP del navegador para no guardar archivos viejos.
        const request = new Request(asset, { cache: "reload" });
        const response = await fetch(request);
        if (!response.ok) throw new Error(`No se pudo guardar ${asset}`);
        if (cacheable(response)) await cache.put(asset, response);
      }))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.startsWith("idiomas-app-") && cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const requestUrl = new URL(request.url);

  if (request.method !== "GET" || requestUrl.origin !== self.location.origin) return;

  // Primero la red, para que cada cambio llegue al recargar; la caché solo cubre el modo sin conexión.
  // Las navegaciones se envían tal cual (con sus redirecciones); el resto pregunta al servidor si cambió.
  const networkRequest = request.mode === "navigate" ? request : new Request(request, { cache: "no-cache" });

  event.respondWith(
    fetch(networkRequest).then((response) => {
      if (cacheable(response)) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
      }
      return response;
    }).catch(() =>
      caches.match(request).then((cached) =>
        cached || (request.mode === "navigate" ? offlineNavigationFallback(request) : undefined)
      ).then((fallback) => fallback || Response.error())
    )
  );
});
