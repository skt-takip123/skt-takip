// İnternetsiz açılma: uygulama dosyalarını telefonda saklar.
const C='skt-v12',OCR='skt-ocr-v1'; // ocr/ büyük: her sürümde yeniden inmesin diye ayrı. ocr/ değişirse OCR adını artır.
const DOSYALAR=['./','index.html','manifest.json','icon.png','lib/barcode-detector.js','lib/urunler.js','lib/zxing_reader.wasm',
  'fb/firebase-app-compat.js','fb/firebase-auth-compat.js','fb/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(DOSYALAR)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==OCR).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('surum.txt'))return;
  const sayfa=e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
  if(sayfa){
    // önce internet (3 sn), olmazsa kayıtlı sayfa
    e.respondWith(new Promise(res=>{
      let bitti=false;
      const yedek=()=>caches.match('index.html',{ignoreSearch:true}).then(r=>{if(!bitti&&r){bitti=true;res(r)}});
      const t=setTimeout(yedek,3000);
      fetch(e.request).then(r=>{clearTimeout(t);if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('index.html',k))}if(!bitti){bitti=true;res(r)}})
        .catch(()=>{clearTimeout(t);yedek().then(()=>{if(!bitti){bitti=true;res(Response.error())}})});
    }));
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const k=n.clone();caches.open(u.pathname.includes('/ocr/')?OCR:C).then(c=>c.put(e.request,k))}return n})));
});
self.addEventListener('push',e=>{
  let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'SKT Takip',{body:d.body||'Listeyi kontrol et.',icon:'icon.png',tag:'skt',renotify:true}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>w.length?w[0].focus():self.clients.openWindow('./')));
});
