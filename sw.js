/* SafeStats — Service Worker
 * Estratégias:
 *  - Navegação/HTML: network-first (sempre pega a versão nova) com fallback de cache.
 *  - JSON (tracking/schedule/trends/news): network-first com fallback de cache.
 *  - CSS/JS/imagens: stale-while-revalidate (rápido + atualiza em segundo plano).
 *  - Requisições /api/* e cross-origin não são interceptadas.
 * A versão abaixo deve ser atualizada junto com o index.html (tools/bump_version.py).
 */
const SW_VERSION = "106";
const CACHE_NAME = `safestats-v${SW_VERSION}`;
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.min.css?v=106",
  "./app.min.js?v=106",
  "./fonts/inter-latin-var.woff2",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-192-maskable.png",
  "./icon-512-maskable.png",
  "./apple-touch-icon.png"
];

const OFFLINE_HTML = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#05070B">
<title>SafeStats - Offline</title>
<style>
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#05070B;color:#F1F5F9;
       font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;text-align:center;padding:24px}
  .box{max-width:340px}
  .badge{width:64px;height:64px;border-radius:18px;margin:0 auto 18px;display:grid;place-items:center;
         background:linear-gradient(145deg,#111924,#090D13);border:1.5px solid rgba(52,211,153,.42)}
  h1{font-size:20px;margin:0 0 8px}
  p{color:#94A3B8;font-size:14px;line-height:1.5;margin:0 0 18px}
  button{background:#10B981;color:#04150F;border:0;border-radius:12px;padding:12px 18px;
         font-size:15px;font-weight:800;cursor:pointer}
</style></head>
<body><div class="box">
  <div class="badge">
    <svg viewBox="0 0 36 36" width="38" height="38" aria-hidden="true">
      <rect x="4" y="19" width="6" height="11" rx="2" fill="#10B981"/>
      <rect x="14" y="13" width="6" height="17" rx="2" fill="#10B981"/>
      <rect x="24" y="7" width="6" height="23" rx="2" fill="#34D399"/>
    </svg>
  </div>
  <h1>Você está sem conexão</h1>
  <p>Os dados mais recentes ficaram salvos no aparelho. Reconecte para sincronizar o SafeStats.</p>
  <button onclick="location.reload()">Tentar novamente</button>
</div></body></html>`;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(
      CORE_ASSETS.map((url) => cache.add(new Request(url, { cache: "reload" })))
    );
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  // HTML e JSON são salvos na chave canônica (sem ?_t=...), evitando
  // acumular dezenas de cópias do mesmo arquivo no cache.
  const url = new URL(request.url);
  const canonical = request.mode === "navigate" || /\.(html?|json)$/i.test(url.pathname);
  const cacheKey = canonical ? url.pathname : request;

  try {
    const fresh = await fetch(request);
    if (fresh && fresh.ok) {
      cache.put(cacheKey, fresh.clone()).catch(() => {});
    }
    return fresh;
  } catch (error) {
    const cached = await cache.match(cacheKey, { ignoreSearch: true });
    if (cached) return cached;
    if (request.mode === "navigate") {
      const fallback = await cache.match("./index.html");
      if (fallback) return fallback;
      return new Response(OFFLINE_HTML, {
        headers: { "Content-Type": "text/html; charset=utf-8" }
      });
    }
    throw error;
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response && response.ok) {
        cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    })
    .catch(() => null);

  if (cached) return cached;
  const fresh = await network;
  return fresh || Response.error();
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  if (request.mode === "navigate" || /\.html?$/i.test(url.pathname)) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (/\.json$/i.test(url.pathname) || url.pathname.endsWith("/")) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (/\.(css|js|mjs|png|jpe?g|svg|webp|ico|woff2?|ttf)$/i.test(url.pathname)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});
