// ════════════════════════════════════════════════════════════════
//  SERVICE WORKER — Laylatul Ibadah PWA
//  Strategy: Cache-First for static assets, Network-First for API,
//             Stale-While-Revalidate for pages, Offline fallback
// ════════════════════════════════════════════════════════════════

const CACHE_NAME    = 'laylatul-ibadah-v1';
const OFFLINE_URL   = './offline.html';

// Assets to pre-cache on install
const PRECACHE_ASSETS = [
  './index.html',
  './offline.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

// External origins that can be cached (fonts, etc.)
const CACHEABLE_ORIGINS = [
  'https://fonts.googleapis.com',
  'https://fonts.gstatic.com',
];

// API origins — always network-first, never block on failure
const API_ORIGINS = [
  'https://api.aladhan.com',
  'https://api.alquran.cloud',
];

// ── INSTALL ──────────────────────────────────────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(err => console.warn('[SW] Pre-cache failed (non-fatal):', err))
  );
});

// ── ACTIVATE ─────────────────────────────────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(k => k !== CACHE_NAME)
          .map(k => {
            console.log('[SW] Deleting old cache:', k);
            return caches.delete(k);
          })
      ))
      .then(() => self.clients.claim())
  );
});

// ── FETCH ─────────────────────────────────────────────────────────
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET and chrome-extension requests
  if (request.method !== 'GET') return;
  if (url.protocol === 'chrome-extension:') return;

  // 1. API calls → Network-first, fall through silently on failure
  if (API_ORIGINS.some(o => request.url.startsWith(o))) {
    event.respondWith(networkFirst(request, false));
    return;
  }

  // 2. Google Fonts → Stale-While-Revalidate (long-lived)
  if (CACHEABLE_ORIGINS.some(o => request.url.startsWith(o))) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  // 3. Same-origin pages (HTML) → Stale-While-Revalidate + offline fallback
  if (request.destination === 'document') {
    event.respondWith(
      staleWhileRevalidate(request).catch(() =>
        caches.match(OFFLINE_URL)
      )
    );
    return;
  }

  // 4. All other same-origin assets (CSS, JS, images, icons)
  //    → Cache-first (they are versioned by cache name)
  event.respondWith(cacheFirst(request));
});

// ── STRATEGIES ───────────────────────────────────────────────────

/**
 * Cache-First: serve from cache if available, else fetch & cache.
 */
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    // Nothing useful to return for non-document assets
    return new Response('', { status: 503, statusText: 'Offline' });
  }
}

/**
 * Network-First: try network, fall back to cache.
 * @param {boolean} fallbackToOffline - show offline page on doc failure
 */
async function networkFirst(request, fallbackToOffline = true) {
  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (fallbackToOffline) return caches.match(OFFLINE_URL);
    return new Response('', { status: 503, statusText: 'Offline' });
  }
}

/**
 * Stale-While-Revalidate: serve cached immediately, update in background.
 */
async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);

  const networkFetch = fetch(request).then(response => {
    if (response && response.status === 200) {
      cache.put(request, response.clone());
    }
    return response;
  }).catch(() => null);

  return cached || await networkFetch || caches.match(OFFLINE_URL);
}

// ── BACKGROUND SYNC (optional, for future use) ───────────────────
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
});
