// Service Worker for MCD Unified Portal
// Provides offline support and caching

const CACHE_NAME = 'mcd-portal-v1.0.0'
const RUNTIME_CACHE = 'mcd-runtime-v1.0.0'

// Assets to cache on install
const PRECACHE_ASSETS = [
    '/',
    '/index.html',
    '/manifest.json',
    '/src/main.jsx',
    '/src/App.jsx',
    '/src/index.css'
]

// Install event - cache assets
self.addEventListener('install', (event) => {
    console.log('[Service Worker] Installing...')

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[Service Worker] Precaching assets')
                return cache.addAll(PRECACHE_ASSETS)
            })
            .then(() => {
                console.log('[Service Worker] Skip waiting')
                return self.skipWaiting()
            })
    )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    console.log('[Service Worker] Activating...')

    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames
                        .filter((cacheName) => {
                            return cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE
                        })
                        .map((cacheName) => {
                            console.log('[Service Worker] Deleting old cache:', cacheName)
                            return caches.delete(cacheName)
                        })
                )
            })
            .then(() => {
                console.log('[Service Worker] Claiming clients')
                return self.clients.claim()
            })
    )
})

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    const { request } = event
    const url = new URL(request.url)

    // Skip cross-origin requests
    if (url.origin !== location.origin) {
        return
    }

    // API requests - Network first, then cache
    if (url.pathname.startsWith('/api/')) {
        event.respondWith(networkFirst(request))
        return
    }

    // Static assets - Cache first, then network
    event.respondWith(cacheFirst(request))
})

// Cache first strategy
async function cacheFirst(request) {
    const cache = await caches.open(CACHE_NAME)
    const cached = await cache.match(request)

    if (cached) {
        console.log('[Service Worker] Serving from cache:', request.url)
        return cached
    }

    try {
        const response = await fetch(request)

        // Cache successful responses
        if (response.status === 200) {
            cache.put(request, response.clone())
        }

        return response
    } catch (error) {
        console.error('[Service Worker] Fetch failed:', error)

        // Return offline page if available
        const offlinePage = await cache.match('/offline.html')
        if (offlinePage) {
            return offlinePage
        }

        throw error
    }
}

// Network first strategy
async function networkFirst(request) {
    const cache = await caches.open(RUNTIME_CACHE)

    try {
        const response = await fetch(request)

        // Cache successful API responses
        if (response.status === 200) {
            cache.put(request, response.clone())
        }

        return response
    } catch (error) {
        console.log('[Service Worker] Network failed, trying cache:', request.url)

        const cached = await cache.match(request)
        if (cached) {
            return cached
        }

        // Return offline response
        return new Response(
            JSON.stringify({
                error: 'Offline',
                message: 'You are currently offline. This request will be synced when you reconnect.'
            }),
            {
                status: 503,
                headers: { 'Content-Type': 'application/json' }
            }
        )
    }
}

// Background sync for offline requests
self.addEventListener('sync', (event) => {
    console.log('[Service Worker] Background sync:', event.tag)

    if (event.tag === 'sync-offline-requests') {
        event.waitUntil(syncOfflineRequests())
    }
})

async function syncOfflineRequests() {
    try {
        // Get offline queue from IndexedDB or localStorage
        const offlineQueue = await getOfflineQueue()

        for (const request of offlineQueue) {
            try {
                await fetch(request.url, request.options)
                console.log('[Service Worker] Synced offline request:', request.url)
            } catch (error) {
                console.error('[Service Worker] Failed to sync request:', error)
            }
        }

        // Clear offline queue
        await clearOfflineQueue()
    } catch (error) {
        console.error('[Service Worker] Sync failed:', error)
    }
}

async function getOfflineQueue() {
    // Placeholder - implement with IndexedDB
    return []
}

async function clearOfflineQueue() {
    // Placeholder - implement with IndexedDB
}

// Push notifications
self.addEventListener('push', (event) => {
    console.log('[Service Worker] Push received:', event)

    const data = event.data ? event.data.json() : {}
    const title = data.title || 'MCD Portal Notification'
    const options = {
        body: data.body || 'You have a new notification',
        icon: '/icons/icon-192x192.png',
        badge: '/icons/badge-72x72.png',
        vibrate: [200, 100, 200],
        data: data.data || {},
        actions: data.actions || []
    }

    event.waitUntil(
        self.registration.showNotification(title, options)
    )
})

// Notification click
self.addEventListener('notificationclick', (event) => {
    console.log('[Service Worker] Notification clicked:', event)

    event.notification.close()

    const urlToOpen = event.notification.data?.url || '/'

    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true })
            .then((clientList) => {
                // Check if app is already open
                for (const client of clientList) {
                    if (client.url === urlToOpen && 'focus' in client) {
                        return client.focus()
                    }
                }

                // Open new window
                if (clients.openWindow) {
                    return clients.openWindow(urlToOpen)
                }
            })
    )
})

// Message handler
self.addEventListener('message', (event) => {
    console.log('[Service Worker] Message received:', event.data)

    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting()
    }

    if (event.data && event.data.type === 'CACHE_URLS') {
        const urlsToCache = event.data.payload
        event.waitUntil(
            caches.open(RUNTIME_CACHE)
                .then((cache) => cache.addAll(urlsToCache))
        )
    }
})

console.log('[Service Worker] Loaded successfully')
