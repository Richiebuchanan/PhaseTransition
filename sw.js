/* Phase Transition service worker: lets the installed app open offline with the last stories it loaded.
   Pages and data: try the network first, fall back to the saved copy. Nothing is sent anywhere. */
const VERSION = "pt-v2";
const PAGES = ["./", "./index.html", "./whatsnew.html", "./start.html", "./baseline.html", "./upside.html", "./risk.html",
  "./bubble.html", "./curve.html", "./discoveries.html", "./timeline.html", "./storyline.html", "./voices.html",
  "./media.html", "./robots.html", "./overview.html", "./manifest.webmanifest", "./icon-192.png", "./apple-touch-icon.png"];
const DATA_HOST = "acxdvzcohjayvmqdaoke.supabase.co";
const MAX_DATA_ENTRIES = 150;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(PAGES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== VERSION + "-data").map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function trimCache(name, max) {
  const c = await caches.open(name); const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

async function networkFirst(req, cacheName) {
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === "opaque")) {
      const copy = res.clone();
      caches.open(cacheName).then((c) => c.put(req, copy)).then(() => cacheName.endsWith("-data") && trimCache(cacheName, MAX_DATA_ENTRIES));
    }
    return res;
  } catch (err) {
    const hit = await caches.match(req, { ignoreSearch: req.mode === "navigate", ignoreVary: true });
    if (hit) return hit;
    if (req.mode === "navigate") { const home = await caches.match("./index.html"); if (home) return home; }
    throw err;
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Public read-only data from Supabase: keep the latest copy for offline reading.
  if (url.hostname === DATA_HOST && url.pathname.startsWith("/rest/v1/")) { e.respondWith(networkFirst(req, VERSION + "-data")); return; }
  // The site's own pages and files (never the admin page).
  if (url.origin === self.location.origin && !url.pathname.endsWith("admin.html")) { e.respondWith(networkFirst(req, VERSION)); return; }
  // The Supabase library and web fonts, so the app can still start offline.
  if (url.hostname === "cdn.jsdelivr.net" || url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") { e.respondWith(networkFirst(req, VERSION)); return; }
  // Everything else: the browser's normal handling.
});
