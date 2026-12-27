const CACHE_NAME = 'hummingbirds-pwa-v3'
const APP_SHELL = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.webmanifest',
  '/brand/hummingbirds-crest.webp',
  '/brand/hummingbirds-shield.png',
  '/brand/favicon.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)),
      ))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            event.waitUntil(
              caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy)),
            )
          }
          return response
        })
        .catch(async () => {
          return (await caches.match('/index.html')) || (await caches.match('/offline.html'))
        }),
    )
    return
  }

  if (
    url.pathname.startsWith('/assets/')
    || url.pathname.startsWith('/brand/')
    || url.pathname.startsWith('/fonts/')
    || url.pathname.startsWith('/images/')
    || url.pathname.startsWith('/icons/')
    || url.pathname === '/manifest.webmanifest'
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached
        return fetch(request).then((response) => {
          const contentType = response.headers.get('content-type') || ''
          if (response.ok && response.type === 'basic' && !contentType.includes('text/html')) {
            const copy = response.clone()
            event.waitUntil(
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)),
            )
          }
          return response
        })
      }),
    )
  }
})
