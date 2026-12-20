/* sw.js – Agar admin bisa dipasang sebagai aplikasi (jaringan diutamakan) */
const CACHE = "admin-v1";
const FILE = ["admin.html", "css/style.css", "css/admin.css", "js/config.js", "js/utils.js", "js/admin.js", "manifest.json"];

self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILE))));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
