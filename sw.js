var C='dakhlkharj-v1';
var FILES=['./','index.html','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(C).then(function(c){
    return c.match(e.request,{ignoreSearch:true}).then(function(r){
      var f=fetch(e.request).then(function(res){if(res&&res.ok)c.put(e.request,res.clone());return res}).catch(function(){return r});
      return r||f;
    });
  }));
});
