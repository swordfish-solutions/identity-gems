// Identity Gems Service Worker - Full Offline Support
const CACHE_NAME = 'identity-gems-v6';
const ASSETS_TO_CACHE = [
  "/",
  "./styles.css",
  "./app.js",
  "./gems_data.js",
  "./gems_data.json",
  "./manifest.json",
  "./assets/menu-stone.jpg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-192.png",
  "./assets/icon-maskable-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/favicon-32.png",
  "./assets/gems/gem-1.png",
  "./assets/gems/gem-2.png",
  "./assets/gems/gem-3.png",
  "./assets/gems/gem-4.png",
  "./assets/gems/gem-5.png",
  "./assets/gems/gem-6.png",
  "./assets/gems/gem-7.png",
  "./assets/gems/gem-8.jpeg",
  "./assets/gems/gem-9.png",
  "./assets/gems/gem-10.png",
  "./assets/gems/gem-11.png",
  "./assets/gems/gem-12.png",
  "./assets/gems/gem-13.png",
  "./assets/gems/gem-14.png",
  "./assets/gems/gem-15.png",
  "./assets/gems/gem-16.jpeg",
  "./assets/gems/gem-17.png",
  "./assets/gems/gem-18.jpg",
  "./assets/gems/gem-19.png",
  "./assets/gems/gem-20.png",
  "./assets/gems/gem-21.png",
  "./assets/gems/gem-22.png",
  "./assets/gems/gem-23.png",
  "./assets/gems/gem-24.png",
  "./assets/gems/gem-25.png",
  "./assets/gems/gem-26.png",
  "./assets/gems/gem-27.jpeg",
  "./assets/gems/gem-28.png",
  "./assets/gems/gem-29.png",
  "./assets/gems/gem-30.jpg",
  "./assets/gems/gem-31.png",
  "./assets/gems/gem-32.png",
  "./assets/gems/gem-33.png",
  "./assets/gems/gem-34.png",
  "./assets/gems/gem-35.png",
  "./assets/gems/gem-36.png",
  "./assets/gems/gem-37.png",
  "./assets/gems/gem-38.png",
  "./assets/gems/gem-39.png",
  "./assets/gems/gem-40.png",
  "./assets/gems/gem-41.png",
  "./assets/gems/gem-42.png",
  "./assets/gems/gem-43.png",
  "./assets/gems/gem-44.png",
  "./assets/gems/gem-45.png",
  "./assets/gems/gem-46.jpeg",
  "./assets/gems/gem-47.png",
  "./assets/gems/gem-48.png",
  "./assets/gems/gem-49.png",
  "./assets/gems/gem-50.png",
  "./assets/gems/gem-51.jpg",
  "./assets/gems/gem-52.png",
  "./assets/gems/gem-53.png",
  "./assets/gems/gem-54.png",
  "./assets/gems/gem-55.png",
  "./assets/gems/gem-56.png",
  "./assets/gems/gem-57.png",
  "./assets/gems/gem-58.png",
  "./assets/gems/gem-59.png",
  "./assets/gems/gem-60.png",
  "./assets/gems/gem-61.png",
  "./assets/gems/gem-62.png",
  "./assets/gems/gem-63.png",
  "./assets/gems/gem-64.jpg",
  "./assets/gems/gem-65.png",
  "./assets/gems/gem-66.png",
  "./assets/gems/gem-67.png",
  "./assets/gems/gem-68.png",
  "./assets/gems/gem-69.png",
  "./assets/gems/gem-70.png",
  "./assets/gems/gem-71.png",
  "./assets/gems/gem-72.png",
  "./assets/gems/gem-73.jpeg"
];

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
