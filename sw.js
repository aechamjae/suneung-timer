// 앱을 휴대폰에 저장해 인터넷 없이 실행. 새 버전은 다음에 열 때 적용
const V='csat-535AE1E4AD',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','icon-mask.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('csat-')&&k!==V).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>(await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)))});