const CACHE_PREFIX = 'keys-cache-';
const CACHE = CACHE_PREFIX + 'v126';
const ASSETS = [
  './',
  './index.html',
  './manifest.json?v=5',
  './icon-180.png?v=5',
  './icon-512.png?v=5',
  './piano/21.m4a',
  './piano/24.m4a',
  './piano/27.m4a',
  './piano/30.m4a',
  './piano/33.m4a',
  './piano/36.m4a',
  './piano/39.m4a',
  './piano/42.m4a',
  './piano/45.m4a',
  './piano/48.m4a',
  './piano/51.m4a',
  './piano/54.m4a',
  './piano/57.m4a',
  './piano/60.m4a',
  './piano/63.m4a',
  './piano/66.m4a',
  './piano/69.m4a',
  './piano/72.m4a',
  './piano/75.m4a',
  './piano/78.m4a',
  './piano/81.m4a',
  './piano/84.m4a',
  './piano/87.m4a',
  './piano/90.m4a',
  './piano/93.m4a',
  './piano/96.m4a',
  './piano/99.m4a',
  './piano/102.m4a',
  './piano/105.m4a',
  './piano/108.m4a',
  './guitar/40.m4a',
  './guitar/42.m4a',
  './guitar/45.m4a',
  './guitar/48.m4a',
  './guitar/51.m4a',
  './guitar/54.m4a',
  './guitar/57.m4a',
  './guitar/60.m4a',
  './guitar/63.m4a',
  './guitar/66.m4a',
  './guitar/69.m4a',
  './guitar/72.m4a',
  './guitar/75.m4a',
  './guitar/78.m4a',
  './guitar/81.m4a',
  './guitar/83.m4a',
  './banjo/21.m4a',
  './banjo/24.m4a',
  './banjo/27.m4a',
  './banjo/30.m4a',
  './banjo/33.m4a',
  './banjo/36.m4a',
  './banjo/39.m4a',
  './banjo/42.m4a',
  './banjo/45.m4a',
  './banjo/48.m4a',
  './banjo/51.m4a',
  './banjo/54.m4a',
  './banjo/57.m4a',
  './banjo/60.m4a',
  './banjo/63.m4a',
  './banjo/66.m4a',
  './banjo/69.m4a',
  './banjo/72.m4a',
  './banjo/75.m4a',
  './banjo/78.m4a',
  './banjo/81.m4a',
  './banjo/84.m4a',
  './banjo/87.m4a',
  './banjo/90.m4a',
  './banjo/93.m4a',
  './banjo/96.m4a',
  './banjo/99.m4a',
  './banjo/102.m4a',
  './banjo/105.m4a',
  './banjo/108.m4a'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      // Other apps on this site keep their own saved files: only remove HearPlay's old ones
      .then(keys => Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (url.searchParams.has('check')) return;
  if (e.request.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/hearplay/')) {
    e.respondWith(
      fetch(e.request, { cache: 'no-store' }).then(r => {
        if (r && r.ok) {
          const copy = r.clone();
          caches.open(CACHE).then(c => c.put('./', copy));
        }
        return r;
      }).catch(() => caches.open(CACHE).then(c =>
        c.match(e.request, { ignoreSearch: true }).then(hit => hit || c.match('./'))))
    );
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request)).then(cached => cached || fetch(e.request)));
});
