// Spongie Mobile app-shell cache. Caches only this site's own page files (never shop data: that lives in the app's own storage).
const C = 'spongie-mobile-shell-21';
const SHELL = ['./','index.html','manifest.webmanifest?v=6.12.21','favicon-32.png?v=6.12.21','apple-touch-icon.png?v=6.12.21','icon-192.png?v=6.12.21','icon-512.png?v=6.12.21','icon-maskable-512.png?v=6.12.21'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('spongie-mobile-shell-') && k !== C).map(k => caches.delete(k)))).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if(r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r).then(res => { if(res && res.ok){ const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true })));
});
