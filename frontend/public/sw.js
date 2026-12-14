// Minimal service worker: required for PWA installation and the share target.
// The app needs the server (login, data), so nothing is cached offline.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
