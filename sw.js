/* Nexo 1.1.0: todos los recursos de uso cotidiano están disponibles sin conexión. */
const CACHE='nexo-v1.1.0';
const FILES=['./','index.html','style.css','engine.js','app.js','icon.svg','icon-192.png','icon-512.png','manifest.webmanifest','vendor/hdate.min.js','data/words.js','data/bible.js','data/strongs.js','README.html'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('nexo-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith(caches.open(CACHE).then(cache=>cache.match(event.request)).then(hit=>hit||fetch(event.request)));});
