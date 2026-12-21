const C='estante-v6';
const SHELL=['./','index.html','app.js','manifest.webmanifest','banner.jpg','pen.webp','livro.webp','icon-192.png','icon-512.png',
'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
const IMG=['s4.anilist.co','uploads.mangadex.org','covers.openlibrary.org','books.google.com','books.googleusercontent.com','covers.openlibrary.org','fonts.gstatic.com','fonts.googleapis.com','cdnjs.cloudflare.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.origin===location.origin){e.respondWith(caches.open(C).then(async c=>{try{const res=await fetch(r,{cache:'no-cache'});if(res.ok)c.put(r,res.clone());return res}catch(err){return(await c.match(r,{ignoreSearch:true}))||(await c.match('index.html'))||Response.error()}}));return}
if(IMG.includes(u.hostname)){e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r);if(hit)return hit;try{const res=await fetch(r);if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}catch(err){return hit||Response.error()}}))}});
