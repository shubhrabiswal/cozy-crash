// Lets the game open without internet. Online visitors always get the newest files.
const CACHE='smash-202612311759',FILES=["./", "index.html", "css/style.css?v=202612311759", "manifest.webmanifest", "js/art.js?v=202612311759", "js/rooms.js?v=202612311759", "js/sound.js?v=202612311759", "js/game.js?v=202612311759", "js/picture.js?v=202612311759", "js/main.js?v=202612311759", "fonts/lilita-one.woff2", "fonts/nunito.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('smash-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
