var C='rapporto-v26',OC='ocr-v1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x!==OC}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){
  var u;try{u=new URL(e.request.url)}catch(x){return}
  if(e.request.method==='GET'&&(u.hostname==='cdn.jsdelivr.net'||u.hostname==='tessdata.projectnaptha.com')){
    e.respondWith(caches.open(OC).then(function(c){return c.match(e.request).then(function(r){return r||fetch(e.request).then(function(n){if(n&&(n.ok||n.type==='opaque'))c.put(e.request,n.clone());return n})})}));return;
  }
  e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request)}));
});

self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(function(l){if(l.length)return l[0].focus();return clients.openWindow('./')}))});
