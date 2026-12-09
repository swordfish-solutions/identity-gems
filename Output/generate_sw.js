const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync('gems_data.json', 'utf8'));
const gemImages = data.map(g => g.imagePath);

const coreAssets = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './gems_data.js',
  './gems_data.json',
  './manifest.json',
  './assets/menu-stone.jpg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  ...gemImages.map(img => `./${img}`)
];

const swContent = `// Identity Gems Service Worker - Full Offline Support
const CACHE_NAME = 'identity-gems-v3';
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

self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }
        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });
        return networkResponse;
      }).catch(() => {
        // Fallback if offline and asset not cached
        if (event.request.headers.get('accept') && event.request.headers.get('accept').includes('text/html')) {
          return caches.match('./index.html');
        }
      });
    })
  );
});
`;

fs.writeFileSync('sw.js', swContent, 'utf8');
console.log('sw.js generated with', coreAssets.length, 'cached assets');
