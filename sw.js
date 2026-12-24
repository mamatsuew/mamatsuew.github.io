// The calculator used to live at this address: its old worker is replaced by this one, which clears its cache and removes itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('turcalc-')).map(x => caches.delete(x)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll({ type: 'window' })).then(c => c.forEach(x => x.navigate(x.url)))));
