const CACHE_NAME = 'work-style-v3-viral1';
const ASSETS = [
  '/work-style/',
  '/work-style/index.html',
  '/work-style/js/i18n.js',
  '/work-style/js/app.js',
  '/work-style/js/locales/ko.json',
  '/work-style/js/locales/en.json',
  '/work-style/js/locales/ja.json',
  '/work-style/js/locales/zh.json',
  '/work-style/js/locales/hi.json',
  '/work-style/js/locales/ru.json',
  '/work-style/js/locales/es.json',
  '/work-style/js/locales/pt.json',
  '/work-style/js/locales/id.json',
  '/work-style/js/locales/tr.json',
  '/work-style/js/locales/de.json',
  '/work-style/js/locales/fr.json',
  '/work-style/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
