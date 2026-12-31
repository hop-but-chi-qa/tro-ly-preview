'use strict';
if (!(location.origin === 'https://hop-but-chi-qa.github.io' || (location.protocol === 'http:' && ['localhost','127.0.0.1'].includes(location.hostname))) || location.pathname !== '/tro-ly-preview/sw.js' || self.registration.scope !== location.origin + '/tro-ly-preview/') {
  throw new Error('QA scope blocked');
}
const VERSION = 'finance-os-03.1-spending-20261231-r1';
const CACHE = 'qa-v1-troly-' + VERSION;
const FILES = ["./", "index.html", "life-money.css", "finance-os.css", "finance-os.js", "app.js", "calc.js", "bank.js", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "fonts/fonts.css", "fonts/nunito-400.woff", "fonts/nunito-700.woff", "fonts/be-vietnam-pro-latin-400-normal.woff2", "fonts/be-vietnam-pro-latin-500-normal.woff2", "fonts/be-vietnam-pro-latin-600-normal.woff2", "fonts/be-vietnam-pro-latin-700-normal.woff2", "fonts/be-vietnam-pro-latin-ext-400-normal.woff2", "fonts/be-vietnam-pro-latin-ext-500-normal.woff2", "fonts/be-vietnam-pro-latin-ext-600-normal.woff2", "fonts/be-vietnam-pro-latin-ext-700-normal.woff2", "fonts/be-vietnam-pro-vietnamese-400-normal.woff2", "fonts/be-vietnam-pro-vietnamese-500-normal.woff2", "fonts/be-vietnam-pro-vietnamese-600-normal.woff2", "fonts/be-vietnam-pro-vietnamese-700-normal.woff2", "giao-dien.js", "fonts/jetbrains-mono-latin-400-normal.woff2", "fonts/jetbrains-mono-latin-600-normal.woff2", "fonts/jetbrains-mono-vietnamese-400-normal.woff2", "fonts/jetbrains-mono-vietnamese-600-normal.woff2", "fonts/newsreader-latin-400-normal.woff2", "fonts/newsreader-latin-600-normal.woff2", "fonts/newsreader-vietnamese-400-normal.woff2", "fonts/newsreader-vietnamese-600-normal.woff2", "tranh.js"];
const root = self.registration.scope;
const assets = new Set(FILES.map(f => new URL(f,root).href));
self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll([...assets].map(url => new Request(url + '?v=' + VERSION, {
    cache:'reload', credentials:'omit', mode:'same-origin', redirect:'error'
  })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  url.search = ''; url.hash = '';
  if (e.request.method !== 'GET' || !assets.has(url.href)) {
    e.respondWith(Response.error()); return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(url.href + '?v=' + VERSION);
    if (hit) return hit;
    return fetch(url.href + '?v=' + VERSION, {mode:'same-origin', credentials:'omit', redirect:'error'});
  })());
});
