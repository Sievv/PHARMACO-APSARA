// PharmacoApsara offline cache (version c0d326a54b)
const CACHE = 'pa-c0d326a54b';
const BASE = "/PHARMACO-APSARA";
const CORE = ["/PHARMACO-APSARA/","/PHARMACO-APSARA/index.html","/PHARMACO-APSARA/manifest.webmanifest","/PHARMACO-APSARA/icon-192.png"];
const SHELL = ["/PHARMACO-APSARA/_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","/PHARMACO-APSARA/_expo/static/css/native-tabs.module-78b0f59737571f455720970791a36bdd.css","/PHARMACO-APSARA/_expo/static/js/web/__expo-metro-runtime-852cfd124ba251ce4afb9a697cab0118.js","/PHARMACO-APSARA/_expo/static/js/web/__common-6915afe6c9bf3e5928e039112d36402e.js","/PHARMACO-APSARA/_expo/static/js/web/entry-21fe4b059263bcb6e31d4c539d179a16.js"];
// install: the page itself must be cached; big script files are tried one by one, so a slow or failed
// download never blocks offline mode (they are cached again the first time the app uses them)
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).then(() => Promise.all(SHELL.map(u => c.add(u).catch(() => null)))))
  .then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  // pages: try the network (new version), fall back to the cached app when offline
  if (r.mode === 'navigate') { e.respondWith(fetch(r).catch(() => caches.match(BASE + '/index.html'))); return; }
  // files have content hashes in their names: cache first, then keep a copy
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); } return res; })));
});
