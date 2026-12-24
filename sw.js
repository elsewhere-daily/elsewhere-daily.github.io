// Elsewhere offline support. Registered only on the public site (see app.js), never on the test server.
// Code and pages: network first, so a new version shows up on the next open; the saved copy is the fallback.
// Photos and icons: saved the first time they load, then served from the phone.
const BUILD = "20261224212536";                       // publish_site.sh stamps a new value on every publish
const SHELL = `elsewhere-shell-${BUILD}`, MEDIA = "elsewhere-media-v1";
const SHELL_FILES = ["./", "index.html", "app.js", "config.js", "styles.css", "manifest.webmanifest",
  "data/places.js", "data/photos.js", "data/schedule.js", "data/world.js",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
const MEDIA_LIMIT = 40;                    // about 30 MB of photos at most

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("elsewhere-shell-") && k !== SHELL).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function networkFirst(req) {
  const cache = await caches.open(SHELL);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    return (await cache.match(req, { ignoreSearch: true })) ||
      (req.mode === "navigate" ? cache.match("index.html") : Response.error());
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(MEDIA), hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) {
    await cache.put(req, res.clone());
    const keys = await cache.keys();       // oldest first: drop the oldest photos past the limit
    for (const k of keys.slice(0, Math.max(0, keys.length - MEDIA_LIMIT))) await cache.delete(k);
  }
  return res;
}

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.includes("/api/")) return;
  if (/\/(photos|icons)\//.test(url.pathname)) return e.respondWith(cacheFirst(req));
  e.respondWith(networkFirst(req));
});
