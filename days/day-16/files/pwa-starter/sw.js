// ============================================================================
// Day 16: Minimal Cache-First App-Shell Service Worker
// NOTE: Uses relative paths ('./') so it works on both http://localhost:8000
// and GitHub Pages project URLs (https://username.github.io/repo-name/).
// ============================================================================

const CACHE_NAME = 'pocket-tracker-shell-v1';

const APP_SHELL_FILES = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg'
];

// 1. INSTALL: Save the core app-shell files into the browser cache.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL_FILES))
  );
  // Activate the updated service worker immediately without waiting for tabs to close.
  self.skipWaiting();
});

// 2. ACTIVATE: Clean up older cache versions when CACHE_NAME changes.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

// 3. FETCH: Cache-first ONLY for our own app-shell files (same origin GET requests).
//    External API calls (like Supabase) bypass the cache so live data stays fresh!
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200) {
          return networkResponse;
        }
        const copy = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return networkResponse;
      });
    })
  );
});
