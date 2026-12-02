const CACHE_NAME = "babsinogen-v65";
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./logo-mark.png", "./favicon.svg", "./apple-touch.png", "./follicle-folder-fix.js"];

function injectFolderFix(html) {
  if (html.indexOf("follicle-folder-fix.js") !== -1) return html;
  var tag = '<script src="follicle-folder-fix.js?v=65"></script>';
  if (html.indexOf("</body>") !== -1) return html.replace("</body>", tag + "\n</body>");
  return html + tag;
}

function wantsFresh(request) {
  var url = new URL(request.url);
  if (request.mode === "navigate") return true;
  return url.pathname.endsWith("/") || url.pathname.endsWith(".html") || url.pathname.endsWith("/sw.js");
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (wantsFresh(event.request)) {
    event.respondWith(
      fetch(event.request).then((response) => {
        var ct = response.headers.get("content-type") || "";
        if (ct.indexOf("text/html") !== -1) {
          return response.text().then(function (html) {
            var fixed = injectFolderFix(html);
            var headers = new Headers(response.headers);
            headers.set("content-type", "text/html; charset=utf-8");
            var out = new Response(fixed, { status: response.status, statusText: response.statusText, headers: headers });
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, out.clone()));
            return out;
          });
        }
        var copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match(event.request))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        var copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      }).catch(() => cached);
    })
  );
});
