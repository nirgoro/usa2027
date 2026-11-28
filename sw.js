// שומר את האתר בטלפון כדי שייפתח בלי קליטה. גרסה 9c3f1a2274d2
const C = "usa27-9c3f1a2274d2";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "photos/c.jpg", "photos/d.jpg", "photos/day1.jpg", "photos/day10.jpg", "photos/day11.jpg", "photos/day12.jpg", "photos/day13.jpg", "photos/day14.jpg", "photos/day15.jpg", "photos/day16.jpg", "photos/day17.jpg", "photos/day18.jpg", "photos/day19.jpg", "photos/day2.jpg", "photos/day20.jpg", "photos/day21.jpg", "photos/day22.jpg", "photos/day23.jpg", "photos/day24.jpg", "photos/day25.jpg", "photos/day26.jpg", "photos/day27.jpg", "photos/day28.jpg", "photos/day29.jpg", "photos/day3.jpg", "photos/day30.jpg", "photos/day31.jpg", "photos/day32.jpg", "photos/day4.jpg", "photos/day5.jpg", "photos/day6.jpg", "photos/day7.jpg", "photos/day8.jpg", "photos/day9.jpg", "photos/hero.jpg", "photos/w.jpg", "photos/y.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    // הדף עצמו: קודם מהרשת, כדי לקבל עדכונים. בלי קליטה, מהשמור
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put("./", cp)); return r; }).catch(() => caches.match("./").then(r => r || caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(r2 => { if (r2.ok) { const cp = r2.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r2; })));
});
