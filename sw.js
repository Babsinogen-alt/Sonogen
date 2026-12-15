/* Sonogen service worker — offline-first, always-fresh HTML.
   Bump CACHE_NAME on every release; the page shows an "Update ready" chip
   when a new worker is waiting, and posts SKIP_WAITING to activate it. */
const CACHE_NAME = "babsinogen-v106";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./logo-mark.png",
  "./favicon.svg",
  "./apple-touch.png",
  "./privacy.html",
  "./follicle-folder-fix.js",
  "./data/banks.v1.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS).catch(() => {}))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

/* Tell every open page that the shell it is running differs from the one now
   on the server, so the app can offer a reload instead of swapping under a
   half-filled form. */
async function notifyShellChanged() {
  try {
    const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    clients.forEach((c) => { try { c.postMessage({ type: "SHELL_UPDATED" }); } catch (e) {} });
  } catch (e) {}
}

function isHtmlRequest(request, url) {
  return request.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith("/sw.js");
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  /* The shell used to be NETWORK-FIRST: every launch, including a launch with
     a complete cache on disk, waited for a round trip to GitHub Pages before
     anything could paint. On a slow mobile connection that is seconds of blank
     screen on every single open — the reported "slow to load". A stale copy
     was never the risk; waiting for the network every time was.

     Now: serve the cached shell immediately and refresh it in the background
     (stale-while-revalidate). The next launch is current. First launch, and
     any launch with no cache, still waits for the network.
     Freshness is not silent: when the refreshed shell differs from the one
     served, the page is told and shows its "Update ready — reload" chip, so a
     clinician can move to the new build deliberately instead of never. */
  if (isHtmlRequest(request, url)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request)
          .then((response) => {
            if (response && response.status === 200 && response.type !== "opaque") {
              const copy = response.clone();
              // Compare before storing: only a real change is worth a prompt.
              Promise.all([
                cached ? cached.clone().text() : Promise.resolve(null),
                copy.clone().text()
              ]).then(([before, after]) => {
                caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
                if (before !== null && before !== after) notifyShellChanged();
              }).catch(() => {
                caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
              });
            }
            return response;
          })
          .catch(() => cached || caches.match("./index.html"));
        return cached || caches.match("./index.html").then((shell) => shell || network) || network;
      })
    );
    return;
  }

  // Cache-first for static assets, refreshed in the background. The page and
  // the manifest ask for these files with a cache-busting ?v= query; without
  // ignoreSearch the first offline launch after an install missed the
  // precached copy (which has no query) and lost the icons and the folder fix.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
