var CACHE_NAME = 'cins-shell-v3';
var SHELL = [
  './',
  './index.html',
  './styles.css',
  './assets/js/app.js',
  './assets/js/data.js',
  './assets/js/footer.js',
  './assets/js/header.js',
  './assets/images/cins-logo.svg',
  './assets/images/cins-logo-animated.svg',
  './favicon.svg',
  './assets/images/pwa-icon-192.png',
  './assets/images/pwa-icon-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function (cache) {
    return cache.addAll(SHELL);
  }).then(function () {
    return self.skipWaiting();
  }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) { return key !== CACHE_NAME; }).map(function (key) {
      return caches.delete(key);
    }));
  }).then(function () {
    return self.clients.claim();
  }));
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request).catch(function () {
    return caches.match(event.request).then(function (cached) {
      return cached || caches.match('./index.html');
    });
  }));
});
