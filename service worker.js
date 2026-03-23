const CACHE_NAME = "stock-taker-cache-v1";
const urlsToCache = [
  "stock-taker.html",
  "manifest.json",
  "service-worker.js"
];

// Install event: cache core files
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

// Fetch event: serve cached files when available
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});

// Listen for push events (optional if you later add server push)
self.addEventListener("push", event => {
  const data = event.data ? event.data.text() : "Stock alert!";
  event.waitUntil(
    self.registration.showNotification("Stock Taker", {
      body: data,
      icon: "icons/icon-192.png",
      badge: "icons/badge.png"
    })
  );
});

// Handle notification clicks
self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow("/") // opens your app root
  );
});

