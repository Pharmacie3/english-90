const CACHE_NAME = 'english90-v5';

const APP_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './src/styles/app.css',
  './src/app.js',
  './src/data/methodology.js',
  './src/data/curriculum.js',
  './src/data/curriculum-m1.js',
  './src/data/curriculum-m2.js',
  './src/data/curriculum-m3.js',
  './src/services/srs.js',
  './src/services/storage.js',
  './src/services/speech.js',
  './src/components/icons.js',
  './src/components/videoPlayer.js',
  './src/components/todayView.js',
  './src/components/grammarView.js',
  './src/components/vocabView.js',
  './src/components/videosHubView.js',
  './src/components/programView.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  if (reqUrl.pathname.includes('/api/')) return;

  // Para MP3 de audio estáticos: caché primero para reproducción instantánea offline en iPhone/iPad
  if (reqUrl.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return resp;
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});
