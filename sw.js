'use strict';
/* Cache de l'application seule (jamais des données). Incrémenter VERSION à chaque mise à jour. */
const VERSION = 'blackveil-v1';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/storage.js', 'js/core.js', 'js/ui.js', 'js/seed.js', 'js/views-main.js', 'js/views-archives.js', 'js/views-admin.js', 'js/app.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('blackveil-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(e.request); }
    catch (err) { if (e.request.mode === 'navigate') return cache.match('index.html'); throw err; }
  }));
});
