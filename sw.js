/* Service worker: guarda la app para usarla sin conexión. Sube VERSION al publicar cambios. */
var VERSION='v4';
var CACHE='deutsch-'+VERSION;
var CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png',"b2y.js","common.js","dict.js","ex-es.js","ex-es2.js","ex-es3.js","ex-g.js","ex-m.js","fsp-cases.js","fsp-doku.js","ruta.js","g-e1.js","hoer3.js","sim3.js","reg.js","pron.js","g-d1.js","g-d2.js","m-d1.js","hoer2.js","sim2.js","g-a1.js","g-a2.js","g-b1.js","g-b2.js","g-b2x.js","g-c1.js","g-c1x.js","g-c1y.js","g-more.js","g-plus.js","g-plus2.js","hoer.js","idiom.js","m-a1.js","m-a1x.js","m-a2.js","m-b1.js","m-b2.js","m-b2x.js","m-c1.js","m-c1x.js","m-c1y.js","m-esp.js","m-plus.js","m-plus2.js","prep.js","sim.js"];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE&&k.indexOf('deutsch-')===0;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  var u=new URL(r.url);
  var ok=u.origin===location.origin||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(!ok)return;
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(r,{ignoreSearch:true}).then(function(hit){
      var net=fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;}).catch(function(){return hit;});
      return hit||net;
    });
  }));
});
