const fs = require('fs');

const data = JSON.parse(fs.readFileSync('gems_data.json', 'utf8'));
const gemImages = data.map(g => g.imagePath);

const coreAssets = [
  '/',
  './styles.css',
  './app.js',
  './gems_data.js',
  './gems_data.json',
  './manifest.json',
  './assets/menu-stone.jpg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-192.png',
  './assets/icon-maskable-512.png',
  './assets/apple-touch-icon.png',
  './assets/favicon-32.png',
  ...gemImages.map(img => `./${img}`)
];

const swContent = `// Identity Gems Service Worker - Full Offline Support
const CACHE_NAME = 'identity-gems-v6';
const ASSETS_TO_CACHE = ${JSON.stringify(coreAssets, null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Pre-caching all app assets and gemstone images...');
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[SW] Deleting old cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

function cleanRedirectedResponse(response) {
  if (!response || !response.redirected) {
    return Promise.resolve(response);
  }
  return response.blob().then((body) => new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  }));
}

self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Never intercept Digital Asset Links or other .well-known endpoints
  if (url.pathname.startsWith('/.well-known/')) return;

  // Handle top-level page navigations (both "/" and "/index.html") cleanly without redirected responses
  if (event.request.mode === 'navigate') {
    event.respondWith(
      caches.match('/').then((cachedRoot) => {
        if (cachedRoot && !cachedRoot.redirected) {
          return cachedRoot;
        }
        return fetch('/').then((networkResponse) => {
          return cleanRedirectedResponse(networkResponse).then((cleanRes) => {
            if (cleanRes && cleanRes.status === 200) {
              const copy = cleanRes.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put('/', copy));
            }
            return cleanRes;
          });
        });
      }).catch(() => caches.match('/'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cleanRedirectedResponse(cachedResponse);
      }
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }
        return cleanRedirectedResponse(networkResponse).then((cleanRes) => {
          const responseToCache = cleanRes.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
          return cleanRes;
        });
      });
    })
  );
});
`;

fs.writeFileSync('sw.js', swContent, 'utf8');
console.log('sw.js generated with', coreAssets.length, 'cached assets');
