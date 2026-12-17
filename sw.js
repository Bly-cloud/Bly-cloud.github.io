/* الشبكة أولاً: تظهر أحدث نسخة عند الاتصال، والنسخة المحفوظة تُستخدم دون إنترنت فقط */
var CACHE='adawati-v18';
var FILES=["./", "app.js", "theme.css", "manifest.webmanifest", "apple-touch-icon.png", "fonts/thmanyah-serif-display-300.woff2", "fonts/thmanyah-serif-display-400.woff2", "fonts/thmanyah-serif-display-500.woff2", "fonts/thmanyah-serif-display-700.woff2", "fonts/thmanyah-serif-display-900.woff2", "tasbih/", "mob-battle/", "mob-battle/apple-touch-icon.png", "tasbih/apple-touch-icon.png", "baloot/", "baloot/apple-touch-icon.png", "date-converter/", "date-converter/apple-touch-icon.png", "prayer-times/", "prayer-times/apple-touch-icon.png", "unit-converter/", "unit-converter/apple-touch-icon.png", "percentage-calculator/", "percentage-calculator/apple-touch-icon.png", "timers/", "timers/apple-touch-icon.png", "draw-wheel/", "draw-wheel/apple-touch-icon.png", "word-builder/", "word-builder/apple-touch-icon.png", "math-puzzles/", "math-puzzles/apple-touch-icon.png"];
var URLS=FILES.map(function(f){return new URL(f,self.registration.scope).href;});
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(URLS.map(function(u){return new Request(u,{cache:'reload'});}));}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('adawati-')===0&&n!==CACHE;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var url=e.request.url.split('#')[0].split('?')[0].replace(/index\.html$/,'');
  if(e.request.method!=='GET'||URLS.indexOf(url)<0)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){
    if(r.ok){var copy=r.clone();e.waitUntil(caches.open(CACHE).then(function(c){return c.put(url,copy);}));}
    return r;
  }).catch(function(){return caches.match(url).then(function(r){return r||Response.error();});}));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window'}).then(function(l){if(l.length)return l[0].focus();}));
});
