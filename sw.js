const CACHE_NAME = 'english90-v7';
const AUDIO_CACHE = 'english90-audio-v1';

const APP_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './audio/manifest.json',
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
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== AUDIO_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function serveMp3WithRangeSupport(request) {
  const url = request.url.split('#')[0];
  const cache = await caches.open(AUDIO_CACHE);
  let fullResp = await cache.match(url);

  if (!fullResp) {
    const netResp = await fetch(url);
    if (netResp && netResp.status === 200) {
      await cache.put(url, netResp.clone());
      fullResp = netResp;
    } else {
      return netResp;
    }
  }

  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) {
    return fullResp;
  }

  // Safari iOS requiere respuesta 206 Partial Content cuando solicita cabecera Range
  const buf = await fullResp.arrayBuffer();
  const total = buf.byteLength;
  const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
  const start = match ? Math.min(total - 1, Number.parseInt(match[1], 10) || 0) : 0;
  const end = match && match[2] ? Math.min(total - 1, Number.parseInt(match[2], 10)) : total - 1;
  const slice = buf.slice(start, end + 1);

  return new Response(slice, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': 'audio/mpeg',
      'Accept-Ranges': 'bytes',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': String(slice.byteLength),
    },
  });
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  if (reqUrl.pathname.includes('/api/')) return;

  if (reqUrl.pathname.endsWith('.mp3')) {
    event.respondWith(serveMp3WithRangeSupport(event.request));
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
