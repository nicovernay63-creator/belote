const V='belote-v9';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','cards/10C-4.svg','cards/10C.svg','cards/10D-4.svg','cards/10D.svg','cards/10H.svg','cards/10S.svg','cards/7C-4.svg','cards/7C.svg','cards/7D-4.svg','cards/7D.svg','cards/7H.svg','cards/7S.svg','cards/8C-4.svg','cards/8C.svg','cards/8D-4.svg','cards/8D.svg','cards/8H.svg','cards/8S.svg','cards/9C-4.svg','cards/9C.svg','cards/9D-4.svg','cards/9D.svg','cards/9H.svg','cards/9S.svg','cards/AC-4.svg','cards/AC.svg','cards/AD-4.svg','cards/AD.svg','cards/AH.svg','cards/AS.svg','cards/JC-4.svg','cards/JC.svg','cards/JD-4.svg','cards/JD.svg','cards/JH.svg','cards/JS.svg','cards/KC-4.svg','cards/KC.svg','cards/KD-4.svg','cards/KD.svg','cards/KH.svg','cards/KS.svg','cards/LICENSE.txt','cards/QC-4.svg','cards/QC.svg','cards/QD-4.svg','cards/QD.svg','cards/QH.svg','cards/QS.svg','peerjs.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
