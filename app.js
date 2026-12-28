const APPV='2026-12-28g';
const pdfReady=()=>Promise.race([window.__pdfReady||Promise.resolve(),new Promise(r=>setTimeout(r,10000))]);
const PDFX={wasmUrl:new URL('./',location.href).href,isEvalSupported:false};

{
const BASE=[
{id:'op',t:'One Piece',a:'Eiichiro Oda',k:'manga',g:'Aventura',n:105,pp:200,c:'#B9472F',src:'drive'},
{id:'cm',t:'Claymore',a:'Norihiro Yagi',k:'manga',g:'Fantasia',n:27,pp:190,c:'#4C5560',src:'drive'},
{id:'nt',t:'Naruto',a:'Masashi Kishimoto',k:'manga',g:'Ação',n:72,pp:190,c:'#C9702A',src:'drive'},
{id:'vg',t:'Vinland Saga',a:'Makoto Yukimura',k:'manga',g:'Drama',n:14,pp:220,c:'#5E6B4E',src:'drive'},
{id:'wm',t:'Watchmen',a:'Alan Moore',k:'hq',g:'Ficção científica',n:12,pp:32,c:'#2F5D50',src:'drive'},
{id:'sd',t:'Sandman',a:'Neil Gaiman',k:'hq',g:'Fantasia',n:10,pp:240,c:'#2C2B3A',src:'drive'},
{id:'sg',t:'Saga',a:'Brian K. Vaughan',k:'hq',g:'Ficção científica',n:11,pp:160,c:'#8A3C5C',src:'drive'},
{id:'nv',t:'O Nome do Vento',a:'Patrick Rothfuss',k:'livro',g:'Fantasia',pp:656,c:'#6B3F2A',src:'kindle'},
{id:'dn',t:'Duna',a:'Frank Herbert',k:'livro',g:'Ficção científica',pp:680,c:'#A8742F',src:'kindle'},
{id:'or',t:'1984',a:'George Orwell',k:'livro',g:'Ficção',pp:416,c:'#3B3F46',src:'kindle'},
{id:'hm',t:'Projeto Hail Mary',a:'Andy Weir',k:'livro',g:'Ficção científica',pp:496,c:'#2D5C7A',src:'kindle'}];
let WORKS=[];
const KN={manga:'Mangá',livro:'Livro',hq:'HQ'};
const W=id=>WORKS.find(w=>w.id===id);
const mk=()=>{const log=[];const add=(t,pp,d,k)=>log.push({t,pp,d,k});
[1,2,3].forEach((v,i)=>add('One Piece Vol. '+v,200,'2026-01-'+(10+i*7),'manga'));
for(let v=1;v<=11;v++)add('Claymore Vol. '+v,190,'2026-'+String(3+Math.floor(v/2)).padStart(2,'0')+'-12','manga');
for(let v=1;v<=6;v++)add('Watchmen #'+v,32,'2026-'+String(5+v).padStart(2,'0')+'-03','hq');
add('Duna',680,'2026-02-14','livro');add('1984',416,'2026-03-30','livro');add('Sandman Vol. 1',240,'2026-08-21','hq');
return{prog:{op:{v:4,p:58,read:3},cm:{v:12,p:30,read:11},wm:{v:7,p:40,read:6},nv:{pg:412}},
rate:{op:5,cm:4,nv:5,dn:4,wm:5,or:4,sd:4},
notes:{op:'Releitura desde o começo. O ritmo dos primeiros volumes continua ótimo.',nv:'Prosa linda; a parte da Universidade é a melhor do livro.',dn:'Denso no começo, mas o mundo construído é incrível.',wm:'Cada edição fecha com um texto extra que muda a leitura.',cm:'Lutas bem coreografadas, arte melhora muito a partir do Vol. 8.'},
tbr:[{t:'Frieren',a:'Kanehito Yamada',k:'manga',p:'Alta',d:'2026-12-01'},{t:'O Problema dos Três Corpos',a:'Cixin Liu',k:'livro',p:'Média',d:'2026-11-02'},{t:'Maus',a:'Art Spiegelman',k:'hq',p:'Alta',d:'2026-10-15'},{t:'Vagabond',a:'Takehiko Inoue',k:'manga',p:'Baixa',d:'2026-09-28'}],
log,dl:{'op-4':1,'op-5':1,'op-6':1,'wm-7':1},goal:60}};
let S;try{S=JSON.parse(localStorage.getItem('estante-v1'))}catch(e){}
if(!S||!S.prog)S=mk();if(!S.tbrV&&S.lib&&S.lib.length){const DT=['Frieren','O Problema dos Três Corpos','Maus','Vagabond'];S.tbr=(S.tbr||[]).filter(x=>!(DT.includes(x.t)&&/^2026-(09|1[0-2])-(01|02|15|28)$/.test(x.d||'')));S.tbrV=1;setTimeout(()=>{try{save()}catch(e){}},2600)}S.extra=S.extra||[];S.covers=S.covers||{};WORKS=[...BASE,...S.extra];
if(!S.v2){const A=(t,pp,d,k,r)=>S.log.push({t,pp,d,k,r});
for(let v=1;v<=8;v++)A('Naruto Vol. '+v,190,'2024-'+String(v).padStart(2,'0')+'-14','manga',v%3?4:5);
[1,2,3].forEach((v,i)=>A('Saga Vol. '+v,160,'2024-0'+(5+i*2)+'-20','hq',5));A('Projeto Hail Mary',496,'2024-07-28','livro',5);
for(let v=1;v<=4;v++)A('Vinland Saga Vol. '+v,220,'2024-'+String(8+v).padStart(2,'0')+'-05','manga',5);
for(let v=9;v<=20;v++)A('Naruto Vol. '+v,190,'2025-'+String(Math.ceil((v-8)/1.2)).padStart(2,'0')+'-09','manga',4);
[4,5,6].forEach((v,i)=>A('Saga Vol. '+v,160,'2025-0'+(2+i*3)+'-17','hq',4));
for(let v=5;v<=9;v++)A('Vinland Saga Vol. '+v,220,'2025-'+String(v+2).padStart(2,'0')+'-22','manga',5);
A('A Revolução dos Bichos',152,'2025-04-03','livro',4);A('O Hobbit',310,'2025-08-15','livro',5);S.v2=1;try{localStorage.setItem('estante-v1',JSON.stringify(S))}catch(e){}}

const save=()=>{S.updatedAt=Date.now();saveLocal();clearTimeout(pushT);pushT=setTimeout(syncPush,3000)};
let dict=null,smp=null;
const U={group:S.group||'tipo',lview:S.lview||'estante',face:(S.faceV===2&&S.face!=='lombada'?S.face:'box')||'box',pt:'atual',psel:null,kind:'all',gen:'Todos',ltab:'all',q:'',series:null,more:24,loading:{},rd:null,rmode:'manga'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fd=d=>{const p=String(d).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:p.length===2?['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'][+p[1]-1]+'/'+p[0]:esc(d)};
const today=()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
const nf=n=>Math.round(n).toLocaleString('pt-BR');
const $=id=>document.getElementById(id);
const pct=w=>{const p=S.prog[w.id];if(!p)return 0;return w.k==='livro'?Math.round(p.pg/w.pp*100):Math.round(p.p)};
const reading=()=>WORKS.filter(w=>S.prog[w.id]&&(w.k==='livro'?S.prog[w.id].pg<w.pp:S.prog[w.id].read<w.n));
const unit=w=>w.cap?'Cap.':w.k==='hq'?'Ed.':'Vol.';

const cover=(w,o={})=>{const im0=volCover(w,o.v);const im=im0?"'"+String(im0).replace(/["'\\)]/g,'')+"'":null;const c=serColor(w);return`<div class="cv${o.read?' read':''}${im?' im':''}" style="--c:${c}${im?';background-image:url('+im+')':''}">${o.rb?'<span class="rb"></span>':''}${o.v?`<span class="ca">${esc(w.t)}</span><span class="cn">${o.v}</span>`:`<span class="ct">${esc(w.t)}</span><span class="ca">${esc(w.a)}</span>`}</div>`};
const stars=(id,n)=>`<div class="stars" role="group" aria-label="Nota">${[1,2,3,4,5].map(i=>`<button data-act="star" data-id="${id}" data-n="${i}" class="${i<=(n||0)?'':'off'}" aria-label="${i} estrela${i>1?'s':''}">★</button>`).join('')}</div>`;
const icon={cloud:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9"/><path d="M12 12v7m-3-3 3 3 3-3"/></svg>',ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',load:'<svg class="spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 1 1-9 9"/></svg>'};

function offl(){const ks=Object.keys(S.dl);const mb=ks.reduce((t,k)=>t+(+S.dl[k]>1?+S.dl[k]:150*1048576),0)/1048576;const el=$('offl');if(!el)return;
el.innerHTML=`<b>${ks.length} ${ks.length===1?'volume':'volumes'} offline</b>${mb>=1024?(mb/1024).toFixed(1).replace('.',',')+' GB':Math.round(mb)+' MB'} neste aparelho${navigator.onLine?'':' · <span style="color:var(--wine)">sem internet</span>'}<div style="margin-top:8px">${online()?`<span style="color:#4F7A3A">● Drive conectado</span>${lastSync?' · sincronizado '+new Date(lastSync).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):''}`:`<button data-act="${S.cfg.clientId?'conn':'go'}" data-v="config" style="min-height:32px;font-size:13px;padding:4px 10px">${S.cfg.clientId?'Conectar ao Drive':'Configurar Drive'}</button>`}</div>`}
function stats(){const yr=String(new Date().getFullYear());const L=S.log.filter(l=>String(l.d).startsWith(yr));const m=new Date().getMonth()+1;
return{n:L.length,pg:L.reduce((s,l)=>s+(+l.pp||0),0),avg:L.length/m,books:L.filter(l=>l.k==='livro').length}}

function dash(){const R=reading();if(!U.psel||!R.find(w=>w.id===U.psel))U.psel=R[0]?.id;const st=stats();
const ci=R.map(w=>{const p=S.prog[w.id];const pc=pct(w);const det=w.k==='livro'?`${nf(p.pg)} de ${nf(w.pp)} páginas`:`${unit(w)} ${p.v} · pág. ${Math.round(p.p/100*w.pp)} de ${w.pp}`;
return`<div class="ci"><div data-act="open" data-id="${w.id}" style="cursor:pointer">${cover(w,{rb:1,v:w.k==='livro'?0:p.v})}</div><div><div class="tt">${esc(w.t)}</div><div class="bar"><i style="width:${pc}%"></i></div><div class="small">${pc}% completo</div>${stars(w.id,S.rate[w.id])}<div class="small">${esc(w.a)}</div><div class="small">${KN[w.k]}${w.src==='kindle'?' · Kindle':''} · ${det}</div><button class="lk" data-act="cont" data-id="${w.id}">${w.src==='kindle'?'Atualizar página →':'Continuar lendo →'}</button></div></div>`}).join('')||'<p class="small">Nada em andamento. Abra algo na biblioteca.</p>';
const sel=W(U.psel);let prog='';
if(U.pt==='atual'&&sel){const p=S.prog[sel.id];const pc=pct(sel);const done=sel.k==='livro'?p.pg:Math.round(p.p/100*sel.pp);
prog=`<div class="eyb">${esc(sel.t)}${sel.k!=='livro'?' · '+unit(sel)+' '+p.v:''}</div><div class="bar"><i style="width:${pc}%"></i></div><div class="small">${nf(done)} / ${nf(sel.pp)} páginas · faltam ${nf(sel.pp-done)}</div>
<div class="t3"><div><b>${pc}%</b><span>Lido</span></div><div><b>${sel.k==='livro'?nf(done):p.read+'/'+sel.n}</b><span>${sel.k==='livro'?'Páginas':'Volumes'}</span></div><div><b>${S.rate[sel.id]||'–'}</b><span>Nota</span></div></div>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">${R.map(w=>`<button data-act="psel" data-id="${w.id}" class="seg" style="min-height:30px;padding:3px 10px;font-size:12px;border:1px solid ${w.id===U.psel?'var(--ink)':'var(--line)'};background:var(--paper)">${esc(w.t)}</button>`).join('')}</div>`}
else{const gp=Math.min(100,Math.round(st.n/S.goal*100));const rs=Object.values(S.rate).filter(Boolean);const avgR=rs.length?(rs.reduce((a,b)=>a+b,0)/rs.length):0;
prog=`<div class="eyb">Meta de leitura ${new Date().getFullYear()}</div><div class="bar"><i style="width:${gp}%"></i></div><div class="small">${st.n} / ${S.goal} leituras · ${st.avg.toFixed(1).replace('.',',')} por mês</div>
<div class="t3"><div><b>${nf(st.pg)}</b><span>Páginas lidas</span></div><div><b>${st.n}</b><span>Concluídos</span></div><div><b>${avgR.toFixed(1).replace('.',',')}</b><span>Nota média</span></div></div>
<p class="small" style="margin:10px 0 0">${st.books} livros, ${S.log.filter(l=>l.k==='manga').length} volumes de mangá e ${S.log.filter(l=>l.k==='hq').length} de HQ, lidos no app ou registrados.</p>`}
const kinds=[['all','Tudo'],['manga','Mangás'],['livro','Livros'],['hq','HQs']];
const inK=WORKS.filter(w=>U.kind==='all'||w.k===U.kind);const gcount={};inK.forEach(w=>{gcount[w.g||'Sem gênero']=(gcount[w.g||'Sem gênero']||0)+1});const gens=[['Todos',inK.length],...Object.entries(gcount).sort((a,b)=>b[1]-a[1]||natCmp(a[0],b[0]))];if(!gens.some(g=>g[0]===U.gen))U.gen='Todos';
const gcard=w=>`<div class="gc" data-act="open" data-id="${w.id}">${cover(w,{rb:!!R.find(r=>r.id===w.id)})}<p>${esc(w.t)}<span>${KN[w.k]} · ${esc(w.g)}</span></p></div>`;
const byK=WORKS.filter(w=>U.kind==='all'||w.k===U.kind).slice(0,8);
const byG=entriesOf(inK.filter(w=>U.gen==='Todos'||(w.g||'Sem gênero')===U.gen)).slice(0,14);
const gcardE=e=>e.coll?`<div class="gc" data-act="coll" data-v="${esc(e.t)}">${cover(collCov(e))}<p>${esc(e.t)}<span>HQ · ${e.ws.length} títulos</span></p></div>`:gcard(e);
const last=S.log.slice().sort((a,b)=>String(b.d).localeCompare(String(a.d))).map(l=>({l,w:WORKS.find(w=>String(l.t).startsWith(w.t))})).filter((x,i,a)=>x.w&&a.findIndex(y=>y.w&&y.w.id===x.w.id)===i).slice(0,3);
const noteIds=WORKS.filter(w=>S.notes[w.id]);const nsel=U.nsel&&W(U.nsel)?U.nsel:(R[0]||WORKS[0]).id;U.nsel=nsel;
const pen=`<img class="pen" src="pen.webp" alt="">`;
/* Explorar por tipo: uma imagem horizontal só — da obra que está lendo naquele tipo; se não estiver lendo nenhuma, da primeira (ex.: a primeira coleção de HQ, a DC) */
function tileArt(k,es){const ok=u=>u&&imgOk(u,120)!==false;const rd=reading().filter(r=>r.k===k).sort((a,b)=>((S.prog[b.id]||{}).at||0)-((S.prog[a.id]||{}).at||0))[0];const w0=rd||null;
 const artOf=(key,w,cands,first)=>{const u=cands.find(ok)||U.bxa[key];if(u)return u;bxaWant(key);return first};
 if(w0){const v=(S.prog[w0.id]||{}).v;return artOf('w:'+w0.id,w0,[(S.bxImg||{})['w:'+w0.id],BXART[norm0(w0.t)],w0.banner],volCover(w0,v)||volCover(w0)||w0.cover)}
 const e=es[0];if(!e)return null;if(e.coll){const f=e.ws.map(w=>w.vols?volCover(w,w.vols[0].v):null).find(Boolean);return artOf(e.id,null,[(S.bxImg||{})[e.id]],f)}
 return artOf('w:'+e.id,e,[(S.bxImg||{})['w:'+e.id],BXART[norm0(e.t)],e.banner],volCover(e,e.vols?e.vols[0].v:undefined)||e.cover)}
$('main').innerHTML=`
<div class="bleed"><img src="${S.banner||'banner.jpg'}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 55%"></div>
<div class="r1">
<section class="card cur"><div class="hd"><h2 class="cap">Lendo agora</h2><span class="small">toque na capa para abrir a série</span></div><div class="clist">${ci}</div></section>
<section class="card"><div class="hd"><h2 class="cap">Progresso</h2><div style="display:flex;gap:6px;align-items:center"><div class="seg"><button data-act="pt" data-v="atual" class="${U.pt==='atual'?'on':''}">Atual</button><button data-act="pt" data-v="total" class="${U.pt==='total'?'on':''}">Total</button></div><button class="ib" data-act="kindle" aria-label="Registrar leitura feita fora do app" title="Registrar leitura"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg></button></div></div>${prog}</section>
</div>
<div class="r2" style="grid-template-columns:minmax(0,1fr)">
<section class="card"><div class="hd" style="margin-bottom:10px"><h2 class="cap">Explorar por tipo</h2><span class="small">${WORKS.length} obras</span></div>
<div class="tcards">${[['manga','Mangás','séries'],['hq','HQs','coleções'],['livro','Livros','livros']].map(([k,l,u])=>{const ws=WORKS.filter(w=>w.k===k);const es=entriesOf(ws);const im=[tileArt(k,es)].filter(Boolean);
return`<button class="tcard" data-act="golib" data-v="${k}" aria-label="Abrir ${l}"><span class="tc-art">${im.map(u=>`<i style="background-image:url('${bxUrl(u)}')"></i>`).join('')}</span><span class="tc-txt"><b>${l}</b><small>${es.length} ${u}${k!=='livro'?' · '+ws.reduce((a,w)=>a+(w.n||0),0)+(k==='hq'?' edições':' volumes'):''}</small></span></button>`}).join('')}</div></section>

</div>
<div class="r3" style="grid-template-columns:minmax(0,1fr)">
<section class="card"><div class="hd" style="margin-bottom:6px"><h2 class="cap">Para ler</h2><span class="small">${S.tbr.length} na fila</span></div>
<div style="overflow-x:auto"><table class="stack"><thead><tr><th>Título</th><th>Autor</th><th>Tipo</th><th>Adicionado</th><th>Prioridade</th><th></th></tr></thead><tbody>
${S.tbr.map((r,i)=>`<tr><td data-l="Título"><b style="font-weight:600">${esc(r.t)}</b></td><td data-l="Autor">${esc(r.a)}</td><td data-l="Tipo"><span class="pr Média">${KN[r.k]||esc(r.k)}</span></td><td data-l="Adicionado" class="nw">${fd(r.d)}</td><td data-l="Prioridade"><span class="pr ${esc(r.p)}">${esc(r.p)}</span></td><td data-l=""><button class="x" data-act="tdel" data-i="${i}" aria-label="Remover ${esc(r.t)}">✕</button></td></tr>`).join('')||'<tr><td colspan="6" class="small">Fila vazia.</td></tr>'}
</tbody></table></div>
<form class="addf" id="tf"><input id="tt" placeholder="+ Novo título" required aria-label="Título"><input id="ta" placeholder="Autor" aria-label="Autor"><select id="tk" aria-label="Tipo"><option value="manga">Mangá</option><option value="livro">Livro</option><option value="hq">HQ</option></select><select id="tp" aria-label="Prioridade"><option>Alta</option><option selected>Média</option><option>Baixa</option></select><button class="pri">Adicionar</button></form></section>

</div>
<div class="r4">
<section class="card nt"><div class="hd"><h2 class="cap">Notas e reflexões</h2><a href="#notas" class="lk" style="text-decoration:none;font-size:13px">Ver todas</a></div>
<select id="nsel" aria-label="Obra" style="margin-bottom:8px">${WORKS.map(w=>`<option value="${w.id}"${w.id===nsel?' selected':''}>${esc(w.t)}</option>`).join('')}</select>
<textarea id="nta" placeholder="Escreva uma reflexão sobre essa leitura" aria-label="Reflexão">${esc(S.notes[nsel]||'')}</textarea>
<div class="small" style="max-width:62%;margin-top:6px">${noteIds.length} obras com notas</div>${pen}</section>
<section class="card"><div class="hd" style="margin-bottom:6px"><h2 class="cap">Concluídos recentemente</h2></div><div class="gtab"><button class="on">Galeria</button></div>
<div class="g4" style="grid-template-columns:repeat(3,minmax(0,1fr))">${last.map(({l,w})=>`<div class="gc" data-act="open" data-id="${w.id}">${cover(w,{v:w.k==='livro'?0:(String(l.t).match(/(\d+)$/)||[])[1],read:0})}<p>${esc(l.t)}<span>${fd(l.d)}</span></p></div>`).join('')}</div></section>
</div>
${S.lib.length?'':'<p class="small">Obras, progresso e notas são de exemplo, só para visualizar o layout.</p>'}`;
$('tf').onsubmit=e=>{e.preventDefault();const t=$('tt').value.trim();if(!t){$('tt').focus();return}S.tbr.unshift({t,a:$('ta').value.trim(),k:$('tk').value,p:$('tp').value,d:today()});save();render()};
$('nsel').onchange=e=>{U.nsel=e.target.value;render()};$('nta').oninput=e=>{S.notes[U.nsel]=e.target.value;save()}}

const DECO={
planta:[78,118,`<path d="M24 84h30l-4 32H28z" fill="#A9573A"/><rect x="20" y="78" width="38" height="9" rx="2" fill="#C2704C"/><path d="M39 80C38 60 30 46 14 40M39 80c2-22 8-36 24-44M39 80c0-26-2-44 0-62" stroke="#3F5A30" stroke-width="2.5" fill="none"/><g fill="#55763F"><ellipse cx="14" cy="40" rx="13" ry="8" transform="rotate(-25 14 40)"/><ellipse cx="63" cy="36" rx="14" ry="8" transform="rotate(30 63 36)"/><ellipse cx="39" cy="16" rx="9" ry="15"/></g><g fill="#6E9150"><ellipse cx="24" cy="58" rx="12" ry="7" transform="rotate(-40 24 58)"/><ellipse cx="56" cy="58" rx="12" ry="7" transform="rotate(35 56 58)"/></g><path d="M8 40h12M56 36h14M39 6v20" stroke="#2F4524" stroke-width="1"/>`],
figura:[62,124,`<ellipse cx="31" cy="118" rx="26" ry="6" fill="#3B2A22"/><rect x="7" y="110" width="48" height="8" rx="3" fill="#5A4034"/><rect x="21" y="78" width="8" height="32" rx="3" fill="#4A3A30"/><rect x="33" y="78" width="8" height="32" rx="3" fill="#4A3A30"/><path d="M17 50h28l5 40H12z" fill="#8E1B2E"/><rect x="19" y="46" width="24" height="36" rx="6" fill="#6B5A44"/><rect x="19" y="64" width="24" height="5" fill="#3B2A22"/><circle cx="31" cy="36" r="10" fill="#E2B48C"/><ellipse cx="31" cy="28" rx="17" ry="4" fill="#5A3B26"/><path d="M22 28q9-14 18 0z" fill="#6E4A30"/><path d="M43 52l12-14" stroke="#6B5A44" stroke-width="6" stroke-linecap="round"/><path d="M54 40l12-34" stroke="#D3D7DD" stroke-width="3.5" stroke-linecap="round"/><path d="M50 42l9 3" stroke="#8A6A3A" stroke-width="3" stroke-linecap="round"/><path d="M21 50q-8 10-6 30" stroke="#8E1B2E" stroke-width="4" fill="none"/>`],
globo:[72,112,`<rect x="18" y="104" width="36" height="7" rx="3" fill="#5A3B26"/><rect x="33" y="86" width="6" height="20" fill="#7A5236"/><path d="M8 50a28 28 0 0 0 50 22" stroke="#A47A4A" stroke-width="4" fill="none"/><circle cx="36" cy="48" r="25" fill="#3F6B80"/><path d="M22 36q8-6 14 2t12-2q4 6-2 12t-10 4q-6 8-12 2t-2-18zM40 62q6-2 10 2l-4 6q-5-2-6-8z" fill="#6E8E55"/><ellipse cx="28" cy="38" rx="6" ry="4" fill="rgba(255,255,255,.25)"/>`],
ampulheta:[44,86,`<rect x="4" y="2" width="36" height="7" rx="2" fill="#6B4229"/><rect x="4" y="77" width="36" height="7" rx="2" fill="#6B4229"/><rect x="7" y="9" width="3" height="68" fill="#8A5A3A"/><rect x="34" y="9" width="3" height="68" fill="#8A5A3A"/><path d="M12 10h20q0 18-9 32q9 14 9 34H12q0-20 9-34q-9-14-9-32z" fill="rgba(240,230,215,.55)" stroke="#B9A58A"/><path d="M15 60q7-6 14 0v15H15z" fill="#D2AE7E"/><path d="M17 24h10q-2 8-5 12q-3-4-5-12z" fill="#D2AE7E"/><path d="M22 42v18" stroke="#D2AE7E" stroke-width="1.2"/>`],
hera:[64,28,`<path d="M24 8c-6 24-14 50-12 100M34 8c2 26 6 50 4 86M42 8c10 18 16 34 12 60" stroke="#3F5A30" stroke-width="1.8" fill="none"/>${[[18, 30], [13, 48], [11, 66], [15, 84], [12, 100], [34, 34], [39, 52], [37, 70], [40, 88], [50, 30], [55, 48], [53, 64], [22, 10], [42, 10]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="${i%2?'#55763F':'#6E9150'}" transform="rotate(${i*37%80-40} ${x} ${y})"/>`).join('')}<path d="M18 6h28l-3 22H21z" fill="#E7D9C2"/><rect x="15" y="2" width="34" height="7" rx="2" fill="#F2E7D5"/>`],
bau:[74,58,`<rect x="4" y="22" width="66" height="34" rx="3" fill="#7A4A2C"/><path d="M4 24q33-28 66 0z" fill="#8C5A36"/><rect x="4" y="22" width="66" height="5" fill="#5A3420"/><rect x="14" y="8" width="6" height="48" fill="#4A2A1A" opacity=".55"/><rect x="54" y="8" width="6" height="48" fill="#4A2A1A" opacity=".55"/><rect x="31" y="26" width="12" height="14" rx="2" fill="#C9A27A"/><circle cx="37" cy="33" r="2" fill="#4A2A1A"/>`],
lanterna:[48,96,`<path d="M16 10a8 8 0 0 1 16 0" stroke="#3B2A22" stroke-width="3" fill="none"/><path d="M10 18h28l-4-8H14z" fill="#3B2A22"/><rect x="12" y="18" width="24" height="56" fill="rgba(255,226,170,.35)" stroke="#3B2A22" stroke-width="2.5"/><path d="M24 18v56" stroke="#3B2A22" stroke-width="1.5"/><rect x="19" y="48" width="10" height="22" rx="2" fill="#F5EBDD"/><path d="M24 36q5 6 0 12q-5-6 0-12z" fill="#F2B45C"/><circle cx="24" cy="44" r="10" fill="rgba(255,200,120,.35)"/><rect x="8" y="74" width="32" height="8" rx="2" fill="#3B2A22"/>`],
cacto:[50,80,`<path d="M12 54h26l-3 24H15z" fill="#C2704C"/><rect x="9" y="50" width="32" height="6" rx="2" fill="#D98760"/><rect x="18" y="12" width="14" height="40" rx="7" fill="#5C7F46"/><rect x="6" y="26" width="10" height="20" rx="5" fill="#5C7F46"/><rect x="34" y="20" width="10" height="18" rx="5" fill="#5C7F46"/><path d="M12 40h8M38 34h-6" stroke="#5C7F46" stroke-width="6"/><circle cx="25" cy="11" r="3.5" fill="#E58FA0"/>`]};
Object.assign(DECO,{a1:[105,111,null,'deco/a1.webp'],a10:[83,103,null,'deco/a10.webp'],a2:[87,110,null,'deco/a2.webp'],a3:[54,110,null,'deco/a3.webp'],a4:[79,108,null,'deco/a4.webp'],a5:[177,91,null,'deco/a5.webp'],a6:[111,111,null,'deco/a6.webp'],a7:[86,105,null,'deco/a7.webp'],a8:[134,103,null,'deco/a8.webp'],a9:[67,109,null,'deco/a9.webp'],c1:[80,107,null,'deco/c1.webp'],c10:[63,107,null,'deco/c10.webp'],c2:[56,108,null,'deco/c2.webp'],c3:[101,109,null,'deco/c3.webp'],c4:[102,106,null,'deco/c4.webp'],c5:[91,103,null,'deco/c5.webp'],c6:[114,106,null,'deco/c6.webp'],c7:[99,105,null,'deco/c7.webp'],c8:[102,102,null,'deco/c8.webp'],c9:[114,104,null,'deco/c9.webp'],f1:[119,102,null,'deco/f1.webp'],f10:[63,107,null,'deco/f10.webp'],f2:[90,111,null,'deco/f2.webp'],f3:[93,108,null,'deco/f3.webp'],f4:[178,92,null,'deco/f4.webp'],f5:[95,102,null,'deco/f5.webp'],f6:[85,107,null,'deco/f6.webp'],f7:[98,112,null,'deco/f7.webp'],f8:[112,108,null,'deco/f8.webp'],f9:[111,107,null,'deco/f9.webp'],m1:[99,109,null,'deco/m1.webp'],m10:[84,108,null,'deco/m10.webp'],m2:[102,100,null,'deco/m2.webp'],m3:[88,108,null,'deco/m3.webp'],m4:[146,93,null,'deco/m4.webp'],m5:[90,107,null,'deco/m5.webp'],m6:[76,104,null,'deco/m6.webp'],m7:[91,107,null,'deco/m7.webp'],m8:[86,111,null,'deco/m8.webp'],m9:[73,108,null,'deco/m9.webp']});
const DSEQ={manga:['f','a','f','m'],hq:['c','f','c','m'],livro:['f','m']};
const nextDeco=(k,ct)=>{const seq=DSEQ[k]||DSEQ.manga;const t=seq[ct.n%seq.length];ct.n++;ct[t]=(ct[t]||0)+1;return t+(((ct[t]-1)%10)+1)};
const deco=(k,i)=>{const [w,h,inner,src]=DECO[k];if(src)return`<div class="dec dimg" aria-hidden="true" style="width:${w}px;height:${h}px"><img src="${src}" alt="" loading="lazy" decoding="async" width="${w}" height="${h}"></div>`;return`<div class="dec dec-${k}" aria-hidden="true" style="width:${w}px;height:${h}px"><svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="overflow:visible">${inner}</svg></div>`};
/* Coleções de HQ: cada pasta dentro de HQs vira um box (DC Absoluto, X-Men...) */
const topOf=w=>w.top||w.col||w.t;
function entriesOf(list){const out=[],cs=new Map();list.forEach(w=>{if(w.k==='hq'&&w.src==='drive'){const k=topOf(w);if(!cs.has(k)){const c={coll:1,id:'col:'+k,t:k,k:'hq',a:'',ws:[]};cs.set(k,c);out.push(c)}cs.get(k).ws.push(w)}else out.push(w)});
return out.map(e=>{if(!e.coll)return e;if(e.ws.length===1)return e.ws[0];e.ws.sort(hqCmp);const gm={};e.ws.forEach(w=>{gm[w.g]=(gm[w.g]||0)+1});e.g=Object.entries(gm).sort((a,b)=>b[1]-a[1])[0][0];e.n=e.ws.reduce((a,w)=>a+(w.n||0),0);return e})}
const collCov=c=>{const w=c.ws.find(x=>x.vols&&volCover(x,x.vols[0].v))||c.ws[0];return{...w,t:c.t,a:c.ws.length+' títulos'}};
const bxUrl=u=>String(u).replace(/['\\)"]/g,'');
function collBox(c,bw){const own=(S.bxImg||{})[c.id];let art='';
const first=c.ws.map(w=>w.vols?volCover(w,w.vols[0].v):null).find(u=>u&&imgOk(u,60)!==false);art=bxArt(c.id,[own],first);
const isR=c.ws.some(w=>S.prog[w.id]&&reading().some(r=>r.id===w.id));const col=c.ws[0]?serColor(c.ws[0]):'#7D1023';
return pbox({act:`data-act="coll" data-v="${esc(c.t)}"`,t:c.t,sub:`${c.ws.length} títulos · ${c.n} ${c.n===1?'edição':'edições'}`,c:col,bw,art,isR,th:c.ws[0]&&c.ws[0].k==='hq'?hqTheme(norm0(c.t),c.ws[0],1):/^dc\b|dc comics/i.test(c.t)?'metal':c.ws[0]?bxTheme(c.ws[0]):'lacquer',aria:`${esc(c.t)}, ${c.ws.length} títulos`})}
function collPage(){const name=U.coll;const ws=WORKS.filter(w=>w.k==='hq'&&w.src==='drive'&&topOf(w)===name).sort(hqCmp);if(!ws.length){U.coll=null;return lib()}
if(online())queueCovers(ws.map(w=>w.vols&&w.vols[0]).filter(Boolean),1);
const subs=new Map();{const sk=w=>w.col&&w.col!==name&&w.col!==w.t?w.col:name;const rk={};ws.forEach(w=>{const k=sk(w);rk[k]=Math.min(rk[k]??1e9,guideRank(w))});[...new Set(ws.map(sk))].sort((a,b)=>(rk[a]-rk[b])||natCmp(a,b)).forEach(k=>{if(!subs.has(k))subs.set(k,[])})}ws.forEach(w=>{const k=w.col&&w.col!==name&&w.col!==w.t?w.col:name;if(!subs.has(k))subs.set(k,[]);subs.get(k).push(w)});if(subs.has(name)&&!subs.get(name).length)subs.delete(name);
const mainW=($('main').clientWidth||900)-(innerWidth<600?40:110);const mw=mainW-(innerWidth<600?50:70);const id='col:'+name;const ed=ws.reduce((a,w)=>a+(w.n||0),0);
$('main').innerHTML=`<button data-act="cback" style="margin-bottom:16px">← Biblioteca</button>
<div class="hd" style="margin-bottom:10px"><h1 style="font-size:clamp(32px,4.4vw,46px)">${esc(name)}</h1><span class="small">HQs · ${ws.length} títulos · ${ed} edições</span></div>
<div class="acts" style="margin-bottom:16px"><button data-act="bximg" data-v="${esc(id)}">Trocar imagem do box</button>${(S.bxImg||{})[id]?`<button data-act="bximg0" data-v="${esc(id)}">Voltar às capas</button>`:''}</div>
<div class="lib"><div class="mods">${[...subs].map(([n,l])=>`<section class="mod"><div class="mhd"><span class="pill">${esc(n)}</span><span class="small">${l.length} ${l.length===1?'título':'títulos'}</span></div>${bookcase(l,mw)}</section>`).join('')}</div></div>`}
const backBtn=()=>`<button data-act="back" style="margin-bottom:16px">← ${U.coll?esc(U.coll):'Biblioteca'}</button>`;
/* Imagens da internet que falham (ou vêm vazias, como a capa "em branco" do Open Library) saem da tela sozinhas */
U.iok={};let ichkT=0;function imgOk(u,minW){u=String(u||'');if(!u||/^(blob|data):/.test(u)||!/^https?:/.test(u))return true;if(u in U.iok)return U.iok[u];U.iok[u]=undefined;const im=new Image();
 const done=ok=>{U.iok[u]=ok;if(!ok){clearTimeout(ichkT);ichkT=setTimeout(()=>{if(!U.rd&&/biblioteca|dashboard|^$/.test(location.hash.slice(1)))render()},400)}};
 im.onload=()=>done(im.naturalWidth>=(minW||60));im.onerror=()=>done(false);im.src=u+(u.includes('openlibrary')&&!u.includes('?')?'?default=false':'');return undefined}
/* Arte do box: imagem escolhida por você > arte própria > banner horizontal > página dupla achada nos arquivos > a capa, cortada na horizontal (uma imagem só) */
function bxArt(key,cands,first){const u=cands.find(x=>x&&imgOk(x,200)!==false)||U.bxa[key];if(u)return`<span class="bx-art" style="background-image:url('${bxUrl(u)}')"></span>`;
 if(first){bxaWant(key);return`<span class="bx-art bx-one" style="background-image:url('${bxUrl(first)}')"></span>`}bxaWant(key);return''}
/* Procura, nos primeiros volumes, uma página dupla (mais larga que alta) e guarda neste aparelho como a arte horizontal do box */
const BXC='estante-bx-v1';U.bxa={};U.bxq=new Set();let bxaBusy=false,bxaLoaded=null;
function bxaKey(k){return location.origin+'/__bx/'+encodeURIComponent(k)}
function bxaLoad(){if(bxaLoaded)return bxaLoaded;return bxaLoaded=(async()=>{try{if(!('caches'in self))return;const c=await caches.open(BXC);for(const r of await c.keys()){const k=decodeURIComponent(r.url.split('/__bx/')[1]||'');const m=await c.match(r);if(m)U.bxa[k]=URL.createObjectURL(await m.blob())}if(Object.keys(U.bxa).length)render()}catch(e){}})()}
function bxaWant(k){if(U.bxa[k])return;const no=(S.bxNone||{})[k];if(no&&Date.now()-no<20*864e5)return;U.bxq.add(k);clearTimeout(bxaWant.t);bxaWant.t=setTimeout(bxaRun,3000)}
function imgDims(d){try{if(d[0]===0x89&&d[1]===0x50&&d[2]===0x4E)return{w:((d[16]<<24)|(d[17]<<16)|(d[18]<<8)|d[19])>>>0,h:((d[20]<<24)|(d[21]<<16)|(d[22]<<8)|d[23])>>>0};
 if(d[0]===0xFF&&d[1]===0xD8){let i=2;while(i+9<d.length){if(d[i]!==0xFF){i++;continue}const m=d[i+1];if(m>=0xC0&&m<=0xCF&&m!==0xC4&&m!==0xC8&&m!==0xCC)return{h:(d[i+5]<<8)|d[i+6],w:(d[i+7]<<8)|d[i+8]};if(m===0xD8||m===0xFF||(m>=0xD0&&m<=0xD7)){i+=m===0xFF?1:2;continue}i+=2+((d[i+2]<<8)|d[i+3])}}
 if(d[8]===0x57&&d[9]===0x45&&d[10]===0x42&&d[11]===0x50){const t=String.fromCharCode(d[12],d[13],d[14],d[15]);if(t==='VP8X')return{w:1+(d[24]|(d[25]<<8)|(d[26]<<16)),h:1+(d[27]|(d[28]<<8)|(d[29]<<16))};if(t==='VP8 ')return{w:(d[26]|(d[27]<<8))&0x3fff,h:(d[28]|(d[29]<<8))&0x3fff};if(t==='VP8L')return{w:1+(((d[22]&0x3F)<<8)|d[21]),h:1+(((d[24]&0xF)<<10)|(d[23]<<2)|((d[22]&0xC0)>>6))}}}catch(e){}return null}
function bxaVols(k){const ok=x=>x&&x.arc&&!x.zip&&!/^(cbr|rar)$/.test(x.fx||'')&&x.size;if(k.startsWith('col:')){const n=k.slice(4);return WORKS.filter(w=>w.k==='hq'&&w.src==='drive'&&topOf(w)===n).sort(hqCmp).slice(0,6).map(w=>(w.vols||[]).slice().sort((a,b)=>a.v-b.v).find(ok)).filter(Boolean)}
 const w=W(k.slice(2));return w&&w.vols?w.vols.slice().sort((a,b)=>a.v-b.v).filter(ok).slice(0,3):[]}
async function bxaRun(){if(bxaBusy||!online()||!U.logged)return;bxaBusy=true;await bxaLoad();try{while(U.bxq.size){if(U.rd){await sleep(5000);continue}const k=U.bxq.values().next().value;U.bxq.delete(k);if(U.bxa[k])continue;let best=null;
 for(const vol of bxaVols(k)){if(best&&best.r>=1.3)break;let es;try{es=await zipIndex(vol,false)}catch(e){continue}
  const cand=es.map((f,i)=>({f,i})).filter(x=>x.f.method===0&&x.i<es.length-1).sort((a,b)=>b.f.csize-a.f.csize).slice(0,6);
  for(const {f,i} of cand){try{const r=await fetchRange(vol.id,f.off,Math.min(vol.size,f.off+30+600+65536)-1,false);const dv=new DataView(r.buffer,r.byteOffset,r.byteLength);const st=30+dv.getUint16(26,true)+dv.getUint16(28,true);const dm=imgDims(r.subarray(st));
   if(dm&&dm.w>=dm.h*1.25&&dm.w>=900){const sc=(dm.w/dm.h>=1.3&&dm.w/dm.h<=2.2?2:1)*f.csize;if(!best||sc>best.sc)best={vol,f,i,r:dm.w/dm.h,sc}}}catch(e){}}}
 if(!best){(S.bxNone||(S.bxNone={}))[k]=Date.now();save();continue}
 try{const {vol,f}=best;let r=await fetchRange(vol.id,f.off,f.off+30+600+f.csize-1,false);const dv=new DataView(r.buffer,r.byteOffset,r.byteLength);const st=30+dv.getUint16(26,true)+dv.getUint16(28,true);if(st+f.csize>r.length)r=await fetchRange(vol.id,f.off,f.off+st+f.csize-1,false);
  const bm=await createImageBitmap(new Blob([r.subarray(st,st+f.csize)]));const W2=1200,H2=Math.round(W2/2);const sc=Math.max(W2/bm.width,H2/bm.height);const cv=document.createElement('canvas');cv.width=W2;cv.height=H2;const g=cv.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(bm,(W2-bm.width*sc)/2,(H2-bm.height*sc)*0.35,bm.width*sc,bm.height*sc);bm.close&&bm.close();
  const bl=await new Promise(res=>cv.toBlob(res,'image/jpeg',.86));if(!bl)continue;try{await (await caches.open(BXC)).put(bxaKey(k),new Response(bl))}catch(e){}U.bxa[k]=URL.createObjectURL(bl);if(!U.rd)render()}catch(e){}}}finally{bxaBusy=false}}
/* Box premium da série: imagem horizontal (banner do AniList) ou as capas dos volumes lado a lado */
function boxHtml(w,bw){const p=S.prog[w.id];const vs=w.vols?vlist(w):[];const tot=w.cap?(w.vm?volGroups(w).length:vs.length):w.n;
const ds=doneSet(w);const read=p?Math.min(tot,w.cap?(w.vm?volGroups(w).filter(g=>g.chs.every(c=>ds.has(c))).length:0):(vs.filter(v=>ds.has(v)).length)):0;
const pct=tot?Math.round(read/tot*100):0;const url=u=>String(u).replace(/['\\)"]/g,'');let art='';
const src=w.cap&&w.vm?volGroups(w).map(g=>g.chs[0]):vs;const first=[volCover(w,src[0]),volCover(w),w.cover].find(c=>c&&imgOk(c,60)!==false);
art=bxArt('w:'+w.id,[(S.bxImg||{})['w:'+w.id],BXART[norm0(w.t)],w.banner],first);
const unitW=w.k==='hq'?(tot===1?'edição':'edições'):(tot===1?'volume':'volumes');const isR=!!p&&reading().some(r=>r.id===w.id);
return pbox({act:`data-act="open" data-id="${w.id}"`,t:w.t,sub:`${tot} ${unitW}${w.col&&w.col!==w.t&&!U.coll?` · ${esc(w.col)}`:''}`,c:serColor(w),bw,art,pct,isR,th:bxTheme(w),range:tot>1?`VOL. 1-${tot}`:'',aria:`${esc(w.t)}, ${tot} ${unitW}`})}
const norm0=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const BXART={berserk:'deco/bx-berserk.webp'};setTimeout(()=>bxaLoad(),300);
const BX_DARK=/berserk|vagabond|claymore|tokyoghoul|blame|noise|firepunch|monster|parasyte|kiseijuu|devilman|dorohedoro|hellsparadise|jigokuraku|deathnote|evangelion|akira|blade|laminadoimortal|hellsing|chainsaw|attackontitan|shingeki|vinland|gantz|batman|coringa|joker|watchmen|vdevinganca|injustic|sandman|constantine|hellblazer|monstro|terror|asilo|arkham|maldabsoluto|malabsoluto/;
const BX_ADV=/onepiece|hunterxhunter|magi|fairytail|dragonball|dragonquest|frieren|madeinabyss|pirat|aventur|jojo|ranma|toriko|dungeon|mushoku/;
/* HQs: edição de luxo. Preto com prata para DC e histórias sombrias; vinho com dourado para as demais (Marvel, clássicos...) */
function hqTheme(t,w,coll){if(/xmen|xman|wolverine|ciclope|fenix|novosmutantes|mutante/.test(t))return'hqblue';
 if(/batman|coringa|joker|arkham|gotham|asilo|watchmen|vdevinganca|sandman|constantine|hellblazer|injustic|malabsoluto|cavaleirodastrevas|cavaleirobranco|capuz|ravena|monstrodopantano|spawn|hellboy|justiceiro|punisher/.test(t)||BX_DARK.test(t)||/Terror|Horror|Sombri|Dark|Noir/i.test(String(w&&w.g||'')))return'hqdark';
 if(!coll&&/aranha|spider|superman|flash|mulhermaravilha|wonderwoman|lanterna|arqueiro|aquaman|demolidor|daredevil|deadpool|capitao|homemdeferro|ironman|thor|hulk|cacadordemarte|mulhergato|catwoman|robin|asanoturna|nightwing|shazam|supergirl|batgirl|cassandra|blackadam/.test(t))return'hqred';
 return'hqblue-plain'}
function bxTheme(w){const o=(S.ovr[w.id]||{}).bxT;if(o)return o;if(w.k==='hq')return hqTheme(norm0(w.t+' '+(w.col||'')),w);const t=norm0(w.t+' '+(w.col||'')),g=String(w.g||'')+' '+(w.gs||[]).join(' ');
 if(BX_DARK.test(t)||/Terror|Horror|Psicol|Psychological|Suspense|Thriller|Mist[eé]rio|Mystery|Seinen|Sombri|Dark|Trag[eé]dia/i.test(g))return'metal';
 if(BX_ADV.test(t)||/Aventura|Adventure|Fantasia|Fantasy/i.test(g))return'chest';
 return'lacquer'}
/* Boxes de frente no modelo B (molduras desenhadas pelo Levi): metal = obras sombrias, baú = aventura, laqueado = coloridas/padrão.
   A arte da obra entra na "janela" da moldura; o resto (tampa, alça, cantos, cordas, trava) é a própria imagem. */
const BXF={metal:{w:361,h:199,win:[5.4,22.61,96.68,90.95]},chest:{w:367,h:202,win:[4.36,33.66,95.37,92.08]},lacquer:{w:364,h:200,win:[5.49,23.25,95.05,90.75]},hqdark:{w:390,h:195,win:[4.74,8.72,95.38,91.28]},hqred:{w:390,h:195,win:[5.38,9.23,94.87,90.26]},hqblue:{w:390,h:196,win:[4.87,11.22,94.62,90.82]},'hqblue-plain':{w:390,h:196,win:[4.87,11.22,94.62,90.82]}};
/* HQs: caixa de colecionador (como as short boxes de HQ): tampa de cor lisa e a frente inteira com a arte, de ponta a ponta */
function cbox(o){const bw=o.bw,bh=Math.round(bw*.56);
return`<div class="pbx cbx${o.isR?' on':''}" ${o.act} role="button" tabindex="0" aria-label="${o.aria}" title="${esc(o.t)}" style="width:${bw}px;height:${bh}px">
<span class="cbx-top" aria-hidden="true"></span><span class="cbx-lip" aria-hidden="true"></span><span class="pbx-a cbx-f">${o.art||`<span class="bx-txt0">${esc(o.t)}</span>`}${o.pct?`<span class="bx-bar"><i style="width:${o.pct}%"></i></span>`:''}</span>${o.isR?'<em class="bx-tag" style="top:calc(24% + 6px);left:calc(2% + 8px)">Lendo</em>':''}
<span class="pbx-cap"><b>${esc(o.t)}${o.range?` <span>| ${o.range}</span>`:''}</b><small>${o.sub}</small></span></div>`}
/* HQs voltaram ao visual anterior (pedido do Levi em 28/12) */
function bxThemeOld(w){const o=(S.ovr[w.id]||{}).bxT;if(o)return o;const t=norm0(w.t);if(/onepiece|pirat|aventur/.test(t)||/Aventura/i.test(w.g||''))return'chest';if(/berserk|batman|dc|vagabond|claymore|tokyoghoul|hellsing/.test(t)||/Terror|Seinen|Sombri|Dark/i.test(w.g||''))return'metal';
 const c=String(serColor(w)||'');const m=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(c);if(m){const l=(0.3*parseInt(m[1],16)+0.59*parseInt(m[2],16)+0.11*parseInt(m[3],16))/255;if(l<0.2)return'metal'}return'lacquer'}
function pboxOld(o){const bw=o.bw,lid=Math.round(bw*.065),fh=Math.round(bw*.5),th=o.th||'lacquer';const pad=Math.max(9,Math.round(bw*.045));
return`<div class="pbx old th-${th}${o.isR?' on':''}" ${o.act} role="button" tabindex="0" aria-label="${o.aria}" title="${esc(o.t)}" style="--c:${o.c};--lid:${lid}px;--pad:${pad}px;width:${bw}px;height:${lid+fh}px">
<span class="pbx-lid" aria-hidden="true"><span class="pbx-h"></span></span><span class="pbx-f"><span class="pbx-a">${o.art||`<span class="bx-txt0">${esc(o.t)}</span>`}${o.pct?`<span class="bx-bar"><i style="width:${o.pct}%"></i></span>`:''}</span>${th==='chest'?'<i class="rope l"></i><i class="rope r"></i><i class="latch"></i>':''}${th==='lacquer'?'<i class="orn t"></i><i class="orn b"></i>':''}<i class="pc tl"></i><i class="pc tr"></i><i class="pc bl"></i><i class="pc br"></i></span>${o.isR?'<em class="bx-tag">Lendo</em>':''}
<span class="pbx-cap"><b>${esc(o.t)}${o.range?` <span>| ${o.range}</span>`:''}</b><small>${o.sub}</small></span></div>`}
function pbox(o){if(String(o.th).startsWith('old-'))return pboxOld({...o,th:o.th.slice(4)});const th=BXF[o.th]?o.th:'lacquer',F=BXF[th],bw=o.bw,bh=Math.round(bw*F.h/F.w),[x0,y0,x1,y1]=F.win;
const win=`left:${x0}%;top:${y0}%;right:${(100-x1).toFixed(2)}%;bottom:${(100-y1).toFixed(2)}%`;
return`<div class="pbx nw th-${th}${o.isR?' on':''}" ${o.act} role="button" tabindex="0" aria-label="${o.aria}" title="${esc(o.t)}" style="--c:${o.c};width:${bw}px;height:${bh}px">
<span class="pbx-a" style="${win}">${o.art||`<span class="bx-txt0">${esc(o.t)}</span>`}${o.pct?`<span class="bx-bar"><i style="width:${o.pct}%"></i></span>`:''}</span><img class="pbx-fr" src="deco/bx-${th}.webp" alt="" aria-hidden="true" draggable="false" decoding="async">${o.isR?`<em class="bx-tag" style="top:calc(${y0}% + 6px);left:calc(${x0}% + 6px)">Lendo</em>`:''}
<span class="pbx-cap"><b>${esc(o.t)}${o.range?` <span>| ${o.range}</span>`:''}</b><small>${o.sub}</small></span></div>`}
function bookcase(list,cwArg){const cw=cwArg||Math.max(240,($('main').clientWidth||900)-(innerWidth<600?70:160));const face=U.face;
const vary=(hex,i)=>`color-mix(in srgb,${hex} ${86+((i*37)%14)}%,${i%2?'#000':'#fff'})`;
const items=[];const order=['manga','hq','livro'];let since=0,curK='manga';const dct={n:0};const bxW=innerWidth<600?Math.max(200,Math.min(300,innerWidth-110)):Math.max(240,Math.min(340,Math.floor((cw-170)/3)));
const pushDeco=()=>{items.push({d:nextDeco(curK,dct)});since=0};
order.forEach((k,gi)=>{const ws=list.filter(w=>w.k===k);if(!ws.length)return;if(items.length)pushDeco();curK=k;
ws.forEach(w=>{const p=S.prog[w.id];const g0=items.length;
if(w.coll){if(face==='box'){items.push({w,box:1,sw:bxW});since+=3}else{items.push({w,cov:1,sw:92});since+=3}}
else if(face==='lombada'&&w.cap&&w.vols){const gs=volGroups(w);const sc=serColor(w);gs.slice(0,12).forEach((g,i)=>{items.push({w,v:g.num,sw:30,sh:162,c:sc,img:volCover(w,g.chs[0]),pan:true,rb:p&&g.chs.includes(p.v),last:i===Math.min(12,gs.length)-1&&gs.length>12?gs.length-12:0});since++})}
else if(face==='lombada'){const vs=w.k==='livro'?[0]:vlist(w).slice(0,12);const nv=vs.length;const sc=serColor(w);vs.forEach((v,i)=>{const sw=w.k==='livro'?Math.round(Math.max(26,Math.min(46,w.pp/16))):(w.k==='hq'?26:30);const sh=w.k==='livro'?168+((w.pp*7)%22):(w.k==='hq'?178:162);
items.push({w,v,sw,sh,c:w.k==='livro'?vary(w.c,i+1):sc,img:w.k==='livro'?null:volCover(w,v),pan:w.k!=='livro',rb:p&&(w.k==='livro'||p.v===v),last:w.k!=='livro'&&i===nv-1&&w.n>nv?w.n-nv:0});since++})}
else if(face==='box'&&w.k!=='livro'){items.push({w,box:1,sw:bxW});since+=3}
else{items.push({w,cov:1,sw:w.k==='livro'?96:92});since+=3}
const grp=items.splice(g0);items.push({grp});
if(since>=8)pushDeco()})});
if(since>3)pushDeco();
const wOf=it=>(it.d?DECO[it.d][0]+18:it.sw+(it.cov?14:it.box?30:2))+(it.last?30:0);
const fitGrp=g=>{let tot=g.reduce((a,x)=>a+wOf(x),0);if(tot<=cw)return g;const extra=g.reduce((a,x)=>a+(x.last||0),0);const out=[];let acc=30;for(const x of g){const wd=x.sw+2;if(acc+wd>cw)break;out.push(Object.assign({},x,{last:0}));acc+=wd}if(!out.length)return g.slice(0,1);out[out.length-1].last=g.length-out.length+extra;return out};
const rows=[[]];let acc=0;items.forEach(it=>{const g=it.grp?fitGrp(it.grp):[it];const wd=g.reduce((a,x)=>a+wOf(x),0);if(acc+wd>cw&&rows[rows.length-1].length){rows.push([]);acc=0}rows[rows.length-1].push(...g);acc+=wd});
const html=it=>{if(it.d)return deco(it.d);const w=it.w;
if(it.box)return w.coll?collBox(w,it.sw):boxHtml(w,it.sw);
if(it.cov&&w.coll)return`<div class="cvi set" data-act="coll" data-v="${esc(w.t)}" role="button" tabindex="0" aria-label="${esc(w.t)}" style="width:${it.sw}px">${cover(collCov(w))}</div>`;
if(it.cov)return`<div class="cvi${w.k!=='livro'?' set':''}" data-act="open" data-id="${w.id}" role="button" tabindex="0" aria-label="${esc(w.t)}" style="width:${it.sw}px">${cover(w,{rb:!!S.prog[w.id]&&reading().some(r=>r.id===w.id)})}</div>`;
if(it.pan)return`<div class="sp2 pan" data-act="open" data-id="${w.id}" role="button" tabindex="0" aria-label="${esc(w.t)} ${unit(w)} ${it.v}" title="${esc(w.t)} · ${unit(w)} ${it.v}" style="--c:${it.c};width:${it.sw}px;height:${it.sh}px">${it.rb?'<em class="rib"></em>':''}<span class="sq"${it.img?` style="background-image:url('${String(it.img).replace(/['\\)]/g,'')}')"`:''}></span><span class="st">${esc(w.t)}</span><span class="nb">${it.v}</span></div>${it.last?`<span class="more" title="mais ${it.last}">+${it.last}</span>`:''}`;
return`<div class="sp2" data-act="open" data-id="${w.id}" role="button" tabindex="0" aria-label="${esc(w.t)}${it.v?' '+unit(w)+' '+it.v:''}" title="${esc(w.t)}${it.v?' · '+unit(w)+' '+it.v:''}" style="--c:${it.c};width:${it.sw}px;height:${it.sh}px">${it.rb?'<em class="rib"></em>':''}<i></i><span class="st">${esc(w.t)}</span>${it.v?`<span class="sv">${it.v}</span>`:'<span class="sv sa">'+esc(w.a.split(' ').pop())+'</span>'}<i></i></div>${it.last?`<span class="more" title="mais ${it.last}">+${it.last}</span>`:''}`};
while(rows.length>1&&rows[rows.length-1].every(it=>it.d))rows.pop();
return`<div class="case ${face}" style="--sh:${(bxW/361).toFixed(3)}">${rows.map(r=>`<div class="srow">${r.map(html).join('')}</div><div class="board"></div>`).join('')}</div>`}

/* Status da obra (em andamento / completa) e favoritos */
const ST_MAP={RELEASING:'andamento',HIATUS:'andamento',NOT_YET_RELEASED:'andamento',FINISHED:'completo',CANCELLED:'completo'};
const pubSt=w=>{const o=(S.ovr[w.id]||{}).st;if(o)return o;const m=w.meta&&w.meta.status;if(m&&ST_MAP[m])return ST_MAP[m];if(w.k==='livro')return'completo';return null};
const stLbl={andamento:'Em andamento',completo:'Completo'};
const isFav=w=>w.coll?w.ws.some(x=>S.fav[x.id]):!!S.fav[w.id];
function lib(){if(U.series)return series();if(U.coll)return collPage();const q=U.q.toLowerCase();const R=reading();
const fit=w=>(U.ltab==='all'||w.k===U.ltab||(U.ltab==='fav'&&S.fav[w.id]))&&(!U.pst||(U.pst==='lendo'?R.some(x=>x.id===w.id):pubSt(w)===U.pst))&&(!q||(w.t+' '+w.a).toLowerCase().includes(q));
const shelf=(title,list,opt)=>{if(!list.length)return'';return`<div class="sec"><div class="hd"><h2>${title}</h2><span class="small">${opt.sub||''}</span></div>
<div class="shelf">${list.map(w=>{const p=S.prog[w.id];return`<div data-act="${w.coll?'coll':'open'}" data-id="${w.id}" data-v="${esc(w.t)}" class="${w.k!=='livro'&&!opt.cur?'set':''}" tabindex="0" role="button" aria-label="${esc(w.t)}">${cover(w.coll?collCov(w):w,{rb:opt.cur,v:opt.cur&&w.k!=='livro'?p.v:0})}</div>`}).join('')}</div><div class="plank"></div>
<div class="under">${list.map(w=>{const p=S.prog[w.id];const info=w.coll?`${w.ws.length} títulos · ${w.n} edições`:opt.cur?`${pct(w)}%${w.k!=='livro'?' · '+unit(w)+' '+p.v:''}`:w.k==='livro'?(w.src==='kindle'?'Kindle':'')+' · '+esc(w.g):`${w.n} ${w.k==='hq'?'edições':'volumes'}${p?' · '+p.read+' lidos':''}`;return`<div><b>${esc(w.t)}</b><span>${info}</span>${opt.cur?`<div class="mini"><i style="width:${pct(w)}%"></i></div>`:''}</div>`}).join('')}</div></div>`};
$('main').innerHTML=`<div class="hd" style="margin-bottom:16px"><h1 style="font-size:clamp(34px,4.6vw,48px)">Minha biblioteca</h1><span class="small">${WORKS.length} ${WORKS.length===1?'obra':'obras'} · mangás e HQs do Drive, livros do Kindle</span></div>
<div class="lib"><div class="lbar"><div class="seg">${[['all','Tudo'],['manga','Mangás'],['livro','Livros'],['hq','HQs'],['fav','♥ Favoritos']].map(([k,l])=>`<button data-act="ltab" data-v="${k}" class="${U.ltab===k?'on':''}">${l}</button>`).join('')}</div><div class="seg" role="group" aria-label="Status">${[['','Todas'],['lendo','Lendo'],['andamento','Em andamento'],['completo','Completas']].map(([k,l])=>`<button data-act="pst" data-v="${k}" class="${(U.pst||'')===k?'on':''}">${l}</button>`).join('')}</div><input id="lq" type="search" placeholder="Buscar título ou autor" value="${esc(U.q)}" aria-label="Buscar"></div>
<div class="vbar"><div class="seg" role="group" aria-label="Visualização"><button data-act="lview" data-v="secoes" class="${U.lview==='secoes'?'on':''}">Seções</button><button data-act="lview" data-v="estante" class="${U.lview==='estante'?'on':''}">Estante</button></div>${U.lview==='estante'?`<div class="seg" role="group" aria-label="Mostrar"><button data-act="face" data-v="box" class="${U.face==='box'?'on':''}">Boxes</button><button data-act="face" data-v="capa" class="${U.face==='capa'?'on':''}">Capas</button></div><select id="grp" aria-label="Agrupar" style="min-height:34px;padding:2px 8px;font-size:13px">${[...(U.ltab==='all'?[['tipo','Agrupar por tipo']]:[]),['alfa','Ordem alfabética'],['genero','Por gênero'],['status','Por status'],['nota','Por nota']].map(([k,l])=>`<option value="${k}"${grpOf()===k?' selected':''}>${l}</option>`).join('')}</select>`:''}</div>
${U.lview==='estante'?(WORKS.some(fit)?modules(entriesOf(WORKS.filter(fit))):''):`${shelf('Lendo agora',R.filter(fit),{cur:1,sub:'continua de onde parou'})}
${shelf('Mangás',WORKS.filter(w=>w.k==='manga'&&fit(w)),{sub:'direita → esquerda'})}
${shelf('HQs',entriesOf(WORKS.filter(w=>w.k==='hq'&&fit(w))),{sub:'coleções'})}
${shelf('Livros',WORKS.filter(w=>w.k==='livro'&&fit(w)),{sub:'lidos no Kindle'})}`}
${WORKS.some(fit)?'':'<p class="small">Nada encontrado.</p>'}${S.lib.length?'':'<p class="small" style="margin-top:14px">Essas obras são de exemplo. Em <a href="#config" style="color:var(--wine)">Configurações</a> você conecta o Drive e a estante passa a mostrar os seus PDFs.</p>'}</div>`;
if(online())queueCovers(WORKS.filter(w=>w.k==='hq'&&w.vols&&fit(w)).map(w=>w.vols[0]));const gs=$('grp');if(gs)gs.onchange=()=>{U.group=gs.value;S.group=gs.value;saveLocal();render()};const lq=$('lq');lq.oninput=()=>{U.q=lq.value;const pos=lq.selectionStart;render();const n=$('lq');n.focus();n.setSelectionRange(pos,pos)}}

/* Volumes (MangaDex) e verificação de capítulos */
U.vmTry={};U.vcTry={};U.svol=null;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const normT=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const cmp=t=>normT(t).replace(/ /g,'');
const serQ=w=>w.t.replace(/\b(zips?|pdfs?|completo|mang[aá]s?|cap[ií]tulos?|volumes?)\b/gi,' ').replace(/[()\[\]_-]/g,' ').replace(/\s+\d+\s*$/,'').replace(/\s+/g,' ').trim()||w.t;
async function kitsuFind(w){if(w.kId)return w.kId;const q=serQ(w);const j=await(await fetch('https://kitsu.app/api/edge/manga?page[limit]=10&filter[text]='+encodeURIComponent(q))).json();const nq=cmp(q);
const list=j.data||[];const names=m=>{const a=m.attributes||{};return[a.canonicalTitle,...Object.values(a.titles||{}),...(a.abbreviatedTitles||[])].filter(Boolean).map(cmp)};
const best=list.find(m=>names(m).includes(nq))||list.find(m=>names(m).some(n=>n.startsWith(nq)))||list[0];if(best)w.kId=best.id;return w.kId||null}
/* capítulo -> volume (Kitsu) */
async function mdVolumes(w){if(w.vmSrc==='pasta')return true;try{const id=await kitsuFind(w);if(!id)return false;const want=Math.max(...vlist(w));const vm={};
const page=off=>fetch(`https://kitsu.app/api/edge/manga/${id}/chapters?page[limit]=20&page[offset]=${off}&sort=number&fields[chapters]=number,volumeNumber`).then(r=>r.json()).then(j=>j.data||[]).catch(()=>[]);
const offs=[];for(let o=0;o<Math.min(4000,want+60);o+=20)offs.push(o);let qi=0;
const wk=async()=>{while(qi<offs.length){const d=await page(offs[qi++]);d.forEach(c=>{const a=c.attributes||{};if(a.number!=null&&a.volumeNumber){const k=String(a.number);if(vm[k]==null)vm[k]=String(a.volumeNumber)}})}};
await Promise.all(Array.from({length:6},wk));if(!Object.keys(vm).length)return false;
const pairs=Object.entries(vm).map(([c,v])=>[+c,+v]).filter(p=>p[1]>0).sort((x,y)=>x[0]-y[0]);const ok={};let mv=0,lc=0;
pairs.forEach(([c,v])=>{if(v>=mv&&v<=mv+3){ok[String(c)]=String(v);mv=v;lc=c}});
const n=Object.keys(ok).length;if(!n)return false;const v0=Math.max(1,mv-20);const c0=Math.min(...Object.entries(ok).filter(([c,v])=>+v>=v0).map(([c])=>+c));const avg=Math.max(5,(lc-c0+1)/Math.max(1,mv-v0+1));w.vmEst=null;
vlist(w).forEach(c=>{if(ok[String(c)]==null&&c>lc){const e=mv+Math.ceil((c-lc)/avg);ok[String(c)]=String(e);if(!w.vmEst||e<w.vmEst)w.vmEst=e}});
w.vm=ok;return true}catch(e){return false}}
/* capa de cada volume (Open Library) */
async function mdCovers(w){try{const q=serQ(w);const au=w.a&&!/desconhecid/i.test(w.a)?w.a:'';const sur=au?normT(au).split(' ').filter(x=>x.length>2):[];const j=await(await fetch('https://openlibrary.org/search.json?fields=title,cover_i,language,author_name&limit=1000&title='+encodeURIComponent(q)+(sur.length?'&author='+encodeURIComponent(sur[sur.length-1]):''))).json();const nq=cmp(q);const map={};
(j.docs||[]).forEach(d=>{if(!d.cover_i||!d.title)return;const t=normT(d.title);if(!cmp(d.title).startsWith(nq))return;if(/deluxe|omnibus|box ?set|colecao|collection|edicao definitiva|definitive|3 ?(em|in) ?1|2 ?(em|in) ?1|artbook|art book|guide|novel|light novel|databook|official|maximum|vizbig/.test(t))return;const x=/(?:^| )(?:vol|volume|v|tomo|no)\.? ?(\d{1,3})\b/.exec(t.slice(normT(q).length))||/^ ?(\d{1,3})\b/.exec(t.slice(normT(q).length));if(!x)return;const k=String(+x[1]);const pt=(d.language||[]).includes('por');if(!map[k]||pt&&!map[k].pt)map[k]={u:`https://covers.openlibrary.org/b/id/${d.cover_i}-L.jpg`,pt}});
w.vcov=Object.fromEntries(Object.entries(map).map(([k,x])=>[k,x.u]));return Object.keys(w.vcov).length>0}catch(e){return false}}
const vcChk=w=>{if(!w.vcov||U.vcOk[w.id])return;U.vcOk[w.id]=1;Object.entries(w.vcov).forEach(([k,u])=>{const im=new Image();const bad=()=>{if(w.vcov&&w.vcov[k]===u){delete w.vcov[k];save();if(U.series===w.id)render()}};im.onload=()=>{if(im.naturalWidth<60||im.naturalWidth>im.naturalHeight*1.05)bad()};im.onerror=bad;im.src=u+(u.includes('openlibrary')&&!u.includes('?')?'?default=false':'')})};U.vcOk={};
const mdCov=(w,v)=>{if(!w.vcov||v==null)return null;const vol=w.cap?(w.vm&&(w.vm[String(v)]??w.vm[String(Math.floor(v))])):v;if(vol==null)return null;return w.vcov[String(parseFloat(vol))]||null};
let bnRun=false;async function bannerAll(){if(bnRun||!navigator.onLine)return;bnRun=true;let ch=0;for(const w of (S.lib||[])){if(w.k!=='manga'||w.banner||w.bnT===2)continue;w.bnT=2;try{let b=null;try{const r=await aniList(w.t);b=r&&r.banner}catch(e){}
if(!b){const kj=await(await fetch('https://kitsu.app/api/edge/manga?page[limit]=5&filter[text]='+encodeURIComponent(serQ(w)))).json();const nq=cmp(serQ(w));const L=(kj.data||[]).filter(x=>x.attributes&&x.attributes.coverImage);const m=L.find(x=>cmp(x.attributes.canonicalTitle)===nq)||L[0];if(m){const ci=m.attributes.coverImage;b=ci.small||ci.large||ci.original}}
if(b){w.banner=b;ch++;render()}}catch(e){}await sleep(800)}bnRun=false;if(ch)save()}
let mdRun=false;async function mdAll(){bannerAll();if(mdRun||!navigator.onLine)return;mdRun=true;let ch=0;
for(const w of (S.lib||[])){if(w.k!=='manga'||!w.vols)continue;if(w.vcov&&Object.keys(w.vcov).length&&(!w.cap||w.vm))continue;if(w.mdAt&&Date.now()-w.mdAt<864e5)continue;
w.mdAt=Date.now();if(w.cap&&!w.vm)await mdVolumes(w);await mdCovers(w);ch++;await sleep(400);if(ch%2===0)render()}
mdRun=false;if(ch){save();render()}}
function volGroups(w){const chs=vlist(w);const m=new Map();const add=(key,label,num,c)=>{if(!m.has(key))m.set(key,{key,label,num,chs:[]});m.get(key).chs.push(c)};
chs.forEach(c=>{const v=w.vm&&(w.vm[String(c)]??w.vm[String(Math.floor(c))]);if(v!=null)add('v'+v,'Vol. '+v,v,c);else if(w.vm)add('novos','Capítulos recentes','+',c);else{const b=Math.floor((Math.floor(c)-1)/10)*10+1;add('b'+b,`Caps. ${b}–${b+9}`,b,c)}});
return[...m.values()].sort((a,b)=>(a.key==='novos')-(b.key==='novos')||parseFloat(a.num)-parseFloat(b.num))}
function chapterReport(w){const nums=vlist(w).filter(n=>Number.isInteger(n));const have=new Set(nums);const dup=nums.length-have.size;const maxHave=Math.max(0,...nums);const top=maxHave;const pub=Math.max(maxHave,w.mdMax||0,(w.meta&&w.meta.capitulos)||0);
const miss=[];for(let i=1;i<=top;i++)if(!have.has(i))miss.push(i);const rng=[];miss.forEach(n=>{const l=rng[rng.length-1];if(l&&l[1]===n-1)l[1]=n;else rng.push([n,n])});
return{maxHave,top,pub,miss:miss.length,rng,dup,txt:rng.map(([a,b])=>a===b?a:a+'–'+b).join(', ')}}
const stChip=w=>{const st=pubSt(w);return`<button class="chip stc" data-act="stcyc" data-id="${w.id}" title="Toque para corrigir" style="margin-left:6px;cursor:pointer;border:0">${st?stLbl[st]:'Status ?'}</button>`};
const resetBtn=w=>S.prog[w.id]?`<button data-act="reset" data-id="${w.id}" class="${U.resetAsk===w.id?'pri':''}">${U.resetAsk===w.id?'Toque de novo para confirmar':'Recomeçar leitura'}</button>`:'';
const capSeg=w=>w.k==='manga'&&w.vols?`<div class="seg" role="group" aria-label="Capas dos volumes" style="margin-top:12px"><button data-act="capsrc" data-id="${w.id}" data-v="site" class="${capPref(w)==='site'?'on':''}">Capas originais (internet)</button><button data-act="capsrc" data-id="${w.id}" data-v="arquivo" class="${capPref(w)==='arquivo'?'on':''}">Capas do PDF</button></div>`:'';
const capPref=w=>{const o=(S.ovr[w.id]||{}).capa;if(o)return o;return S.set.capaPadrao||'site'};
function seriesVolumes(w,p){const gs=volGroups(w);const rep=chapterReport(w);const per=Math.max(3,Math.min(8,Math.floor(($('main').clientWidth-80)/120)));const rows=[];for(let i=0;i<gs.length;i+=per)rows.push(gs.slice(i,i+per));

if(online())queueCovers(gs.slice(0,24).map(g=>w.vols.find(x=>x.v===g.chs[0])).filter(x=>x&&(capPref(w)==='arquivo'||!mdCov(w,x.v))),1);
const dsg=doneSet(w);const done=g=>g.chs.filter(c=>dsg.has(c)).length;
$('main').innerHTML=`${backBtn()}
<div class="hero"><div class="set">${cover(w,{rb:!!p})}</div><div><span class="chip">${KN[w.k]} · ${esc(w.g)}</span>${stChip(w)}<h1 style="margin-top:8px">${esc(w.t)}</h1><p>${esc(w.a||'Autor desconhecido')} · ${w.n} capítulos em ${gs.length} ${w.vm?'volumes':'blocos'} · leitura ${w.k==='manga'?'direita → esquerda':'esquerda → direita'}</p>${stars(w.id,S.rate[w.id])}
<div class="acts"><button class="pri" data-act="read" data-id="${w.id}" data-v="${p?p.v:vlist(w)[0]}">${p?'Continuar Cap. '+p.v+(p.pg>1?' · pág. '+p.pg:''):'Começar'}</button><button data-act="fav" data-id="${w.id}" class="${S.fav[w.id]?'on':''}">${S.fav[w.id]?'♥ Favorito':'♡ Favoritar'}</button><button data-act="cvr" data-id="${w.id}">Trocar capa</button><button data-act="metaone" data-id="${w.id}">Atualizar dados</button>${resetBtn(w)}</div>${capSeg(w)}</div></div>
<div class="card" style="margin-bottom:16px"><h2 class="cap" style="font-size:22px">Conferência dos capítulos</h2>
<p class="small" style="margin:6px 0 0">${rep.miss?`<b style="color:var(--wine)">Faltam ${rep.miss} capítulo${rep.miss>1?'s':''}</b> entre 1 e ${rep.top}: ${esc(rep.txt.length>400?rep.txt.slice(0,400)+'…':rep.txt)}`:`<b style="color:#4F7A3A">Completo:</b> todos os capítulos de 1 a ${rep.top}.`}${rep.dup?` · ${rep.dup} capítulo${rep.dup>1?'s':''} repetido${rep.dup>1?'s':''}.`:''}${rep.pub>rep.maxHave?` · Já foram publicados capítulos até o ${rep.pub}; do ${rep.maxHave+1} em diante ainda não está no Drive.`:''}</p>
<p class="small" style="margin:6px 0 0">${w.vmSrc==='pasta'?'Volumes organizados pelas suas pastas do Drive ('+new Set(Object.values(w.vm||{})).size+' volumes). Capas por volume: Open Library, ou a primeira página do PDF quando o site não tem.':w.vm?'Volumes organizados com os dados do Kitsu'+(w.vmEst?` (a partir do Vol. ${w.vmEst} a divisão é estimada, porque o Kitsu ainda não tem esses volumes)`:'')+'. Capas por volume: Open Library.':'Ainda sem a divisão oficial por volume; mostrando em blocos de 10 capítulos.'}</p></div>
<div class="lib">${rows.map(r=>`<div class="vrow">${r.map(g=>{const d=done(g);const cur=p&&g.chs.includes(p.v);return`<div><div data-act="svol" data-v="${esc(g.key)}" style="cursor:pointer" role="button" tabindex="0" aria-label="Abrir ${esc(g.label)}">${cover(w,{v:g.chs[0],rb:cur,read:d===g.chs.length})}</div><div class="mini"><i style="width:${Math.round(d/g.chs.length*100)}%"></i></div><div class="vcap"><span>${esc(g.label)}</span><span>${g.chs.length} cap${g.chs.length>1?'s':''}</span></div></div>`}).join('')}</div><div class="plank" style="margin-bottom:10px"></div>`).join('')}</div>`}
/* Nome especial do volume (ex.: "Volume 26 - Arco do Inferno"): aparece embaixo da capa */
function volSub(w,v){const x=(w.vols||[]).find(y=>y.v===v);if(!x||!x.name)return'';const m=String(x.name).match(/(?:vol(?:ume)?\.?|cap(?:[íi]tulo)?\.?)\s*\d+\s*[-–:]\s*(.+)$/i);return m?m[1].trim():''}
function series(){const w=W(U.series);const p=S.prog[w.id];vcChk(w);
let gsel=null;if(w.k==='manga'&&w.vols&&!w.vcov&&!U.vcTry[w.id]&&navigator.onLine){U.vcTry[w.id]=1;mdCovers(w).then(ok=>{if(ok){save();render()}})}if(w.cap&&w.vols){if(!w.vm&&!U.vmTry[w.id]){U.vmTry[w.id]=1;mdVolumes(w).then(ok=>{if(ok){save();if(U.series===w.id)render()}})}if(U.svol==null)return seriesVolumes(w,p);gsel=volGroups(w).find(g=>g.key===U.svol);if(!gsel){U.svol=null;return seriesVolumes(w,p)}}
if(w.k==='livro'){const pg=p?p.pg:0;$('main').innerHTML=`${backBtn()}
<div class="hero"><div>${cover(w,{rb:!!p})}</div><div><span class="chip w">Livro · ${w.vols?'PDF no Drive':'Kindle'}</span><h1 style="margin-top:8px">${esc(w.t)}</h1><p>${esc(w.a)} · ${esc(w.g)} · ${nf(w.pp)} páginas</p>${stars(w.id,S.rate[w.id])}
<div class="bar" style="max-width:420px"><i style="width:${pct(w)}%"></i></div><div class="small">${pct(w)}% · página ${nf(pg)} de ${nf(w.pp)}</div>
<form class="acts" id="pf" style="margin-top:12px"><input id="pgi" type="number" min="0" max="${w.pp}" value="${pg}" style="width:120px" aria-label="Página atual"><button class="pri">Salvar página</button><button type="button" data-act="fin" data-id="${w.id}">Marcar como lido</button><button type="button" data-act="cvr" data-id="${w.id}">Trocar capa</button>${w.vols?`<button type="button" class="pri" data-act="read" data-id="${w.id}" data-v="1">Ler o PDF</button>`:''}</form></div></div>
<p class="small">O Kindle não tem uma API pública de progresso, então aqui você informa a página (ou marca como lido) e as estatísticas se atualizam.</p>`;
$('pf').onsubmit=e=>{e.preventDefault();const v=Math.max(0,Math.min(w.pp,+$('pgi').value||0));S.prog[w.id]={pg:v};save();render()};return}
const dsv=doneSet(w),all=gsel?gsel.chs:vlist(w),cur=p?p.v:all[0];const shown=Math.min(all.length,U.more);
const per=Math.max(3,Math.min(8,Math.floor(($('main').clientWidth-80)/120)));const vols=all.slice(0,shown);if(w.vols&&online())queueCovers(w.vols.filter(x=>vols.includes(x.v)&&(capPref(w)==='arquivo'||!mdCov(w,x.v))),1);const rows=[];for(let i=0;i<vols.length;i+=per)rows.push(vols.slice(i,i+per));
const dlb=v=>{const k=vkey(w,v);if(!k)return'';const st=U.loading[k]!=null?'load':S.dl[k]?'ok':'cloud';return`<button class="dlb ${st==='ok'?'ok':''}" data-act="dl" data-id="${w.id}" data-v="${v}" aria-label="${st==='ok'?'Remover download do':'Baixar o'} ${unit(w)} ${v}">${icon[st]}</button>`};
$('main').innerHTML=`${gsel?`<button data-act="svol" data-v="" style="margin-bottom:16px">← Volumes</button>`:`${backBtn()}`}
<div class="hero"><div class="set">${cover(w,{rb:!!p,v:gsel?gsel.chs[0]:undefined})}</div><div><span class="chip">${KN[w.k]} · ${esc(w.g)}</span>${stChip(w)}<h1 style="margin-top:8px">${esc(w.t)}${gsel?' · '+esc(gsel.label):''}</h1><p>${esc(w.a||'Autor desconhecido')} · ${gsel?gsel.chs.length+' capítulos':w.n+' '+(w.k==='hq'?'edições':'volumes')}${!gsel&&w.meta&&w.meta.volumes&&w.meta.volumes!==w.n?' de '+w.meta.volumes+' publicados':''} · ${all.filter(v=>dsv.has(v)).length} lidos · leitura ${w.k==='manga'?'direita → esquerda':'esquerda → direita'}</p>${stars(w.id,S.rate[w.id])}
<div class="acts"><button class="pri" data-act="read" data-id="${w.id}" data-v="${cur}">${p?'Continuar '+unit(w)+' '+cur+(p.v===cur&&p.pg>1?' · pág. '+p.pg:''):'Começar'}</button>${w.vols?`<button data-act="dl10" data-id="${w.id}">Baixar próximos 10</button>`:''}<button data-act="fav" data-id="${w.id}" class="${S.fav[w.id]?'on':''}">${S.fav[w.id]?'♥ Favorito':'♡ Favoritar'}</button><button data-act="cvr" data-id="${w.id}">Trocar capa</button>${w.vols?`<button data-act="bximg" data-v="w:${w.id}">Imagem do box</button>`:''}${w.vols?`<button data-act="metaone" data-id="${w.id}">Atualizar dados</button>`:''}${resetBtn(w)}</div>${capSeg(w)}${w.meta&&w.meta.fonte&&w.meta.fonte!=='nenhuma'?`<p class="small" style="margin-top:8px">Dados: ${esc(w.meta.fonte)}${w.meta.capitulos?' · '+w.meta.capitulos+' capítulos':''}</p>`:''}</div></div>
<div class="lib">${rows.map(r=>`<div class="vrow">${r.map(v=>`<div><div data-act="read" data-id="${w.id}" data-v="${v}" style="cursor:pointer" role="button" tabindex="0" aria-label="Abrir ${unit(w)} ${v}">${cover(w,{v,read:dsv.has(v),rb:v===cur&&!!p})}</div>${v===cur&&p?`<div class="mini"><i style="width:${p.p}%"></i></div>`:''}<div class="vcap">${mdCov(w,v)&&capPref(w)!=='arquivo'?`<button class="dlb" data-act="vswap" data-id="${w.id}" data-v="${v}" title="Trocar a capa deste volume (internet ↔ arquivo)" aria-label="Trocar a capa do ${unit(w)} ${v}">⇄</button>`:''}<span>${dsv.has(v)?'lido':v===cur&&p?Math.round(p.p)+'%':(U.loading[vkey(w,v)]!=null?U.loading[vkey(w,v)]+'%':unit(w)+' '+v)}</span>${dlb(v)}</div>${volSub(w,v)?`<div class="vsub" title="${esc(volSub(w,v))}">${esc(volSub(w,v))}</div>`:''}</div>`).join('')}</div><div class="plank" style="margin-bottom:10px"></div>`).join('')}
${shown<all.length?`<button data-act="more" style="margin-top:10px">Mostrar todos os ${all.length}</button>`:''}</div>`}

/* Formato do arquivo, mostrado só no topo do leitor */
function fmtName(w,v){const x=(w.vols||[]).find(y=>y.v===v);if(!x||w.src!=='drive'||x.zip)return'';return x.arc?(/^(cbr|rar)$/.test(x.fx||'')?'CBR':'CBZ'):'PDF'}
/* Etiqueta do formato do arquivo: CBZ abre página por página (rápido); PDF baixa o arquivo inteiro */
function fmtTag(w,v){const x=(w.vols||[]).find(y=>y.v===v);if(!x||w.src!=='drive')return'';const f=x.zip?'':x.arc?(/^(cbr|rar)$/.test(x.fx||'')?'CBR':'CBZ'):'PDF';return f?`<span class="fmt fmt-${f.toLowerCase()}" title="${f==='CBZ'?'Abre página por página':f==='PDF'?'Baixa o arquivo inteiro para abrir':'Arquivo compactado'}">${f}</span>`:''}
function recapAll(yrs){const MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];const ys=yrs.slice().sort();
const wOf=l=>WORKS.find(w=>String(l.t).startsWith(w.t));
const cnt=(arr,f)=>{const m={};arr.forEach(x=>{const k=f(x);if(k)m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])};
const YC=['#D9C09A','#B06A74','#7D1023','#4E0A15'];const col=i=>YC[Math.max(0,YC.length-ys.length+i)];
const D=ys.map((y,i)=>{const L=S.log.filter(l=>String(l.d).startsWith(y));const rs=L.map(l=>l.r||S.rate[wOf(l)?.id]||0).filter(Boolean);
return{y,c:col(i),L,n:L.length,pg:L.reduce((s,l)=>s+(+l.pp||0),0),avg:rs.length?rs.reduce((a,b)=>a+b,0)/rs.length:0,g:cnt(L,l=>wOf(l)?.g)[0],f:cnt(L,l=>KN[l.k])[0],m:cnt(L,l=>+String(l.d).slice(5,7))[0],mon:Array.from({length:12},(_,k)=>L.filter(l=>+String(l.d).slice(5,7)===k+1).length),k:['manga','hq','livro'].map(k=>L.filter(l=>l.k===k).length)}});
const mx=Math.max(1,...D.flatMap(d=>d.mon));const best=D.slice().sort((a,b)=>b.n-a.n)[0];const mxn=Math.max(1,...D.map(d=>d.n));
const delta=(d,i,key)=>{if(!i)return'';const p=D[i-1][key];if(!p)return'';const v=Math.round((d[key]-p)/p*100);return`<em style="color:${v>=0?'#4F7A3A':'var(--wine)'}">${v>=0?'+':''}${v}% vs ${D[i-1].y}</em>`};
$('main').innerHTML=`<div class="rc" style="grid-template-areas:none;grid-template-columns:minmax(0,1fr)">
<section class="rk rhd" style="grid-area:auto"><div><div class="lb" style="justify-content:flex-start;gap:14px"><span>Recap · comparação</span><label style="display:flex;gap:6px;align-items:center">Ano <select id="ry" aria-label="Ano">${yrs.map(y=>`<option>${y}</option>`).join('')}<option value="todos" selected>Todos (comparar)</option></select></label></div>
<h1 style="margin-top:8px">${ys[0]} a ${ys[ys.length-1]}, lado a lado</h1><p>${best&&best.n?`${best.y} foi seu maior ano, com ${best.n} leituras e ${nf(best.pg)} páginas.`:'Registre leituras para comparar os anos.'}</p></div><span></span></section>
<div style="display:grid;grid-template-columns:repeat(${D.length},minmax(0,1fr));gap:14px">${D.map((d,i)=>`<section class="rk"><div class="lb"><span style="display:flex;align-items:center;gap:6px"><i style="width:10px;height:10px;border-radius:50%;background:${d.c};display:inline-block"></i>${d.y}</span><span>${d.n?'':'sem registros'}</span></div>
<div style="font:700 46px/1 'Cormorant Garamond',serif;margin-top:8px">${d.n}</div><div class="small">leituras ${delta(d,i,'n')}</div>
<div class="kv" style="margin-top:8px"><span>Páginas</span><b>${nf(d.pg)}</b></div><div class="small" style="text-align:right">${delta(d,i,'pg')}</div>
<div class="kv"><span>Nota média</span><b>${d.avg?d.avg.toFixed(1).replace('.',','):'–'}</b></div><div class="kv"><span>Top gênero</span><b>${d.g?esc(d.g[0]):'–'}</b></div><div class="kv"><span>Top formato</span><b>${d.f?d.f[0]:'–'}</b></div><div class="kv"><span>Melhor mês</span><b>${d.m?MES[d.m[0]-1]:'–'}</b></div>
<div style="display:flex;height:10px;border-radius:6px;overflow:hidden;margin-top:10px;background:var(--line)">${d.k.map((v,j)=>v?`<i style="flex:${v};background:${['#7D1023','#C4A67C','#3E2A1F'][j]}" title="${['Mangá','HQ','Livro'][j]}: ${v}"></i>`:'').join('')}</div><div class="small" style="margin-top:4px">${d.k[0]} mangá · ${d.k[1]} HQ · ${d.k[2]} ${d.k[2]===1?'livro':'livros'}</div></section>`).join('')}</div>
<section class="rk"><div class="lb"><span>Leituras por mês</span><span class="lg" style="justify-content:flex-end">${D.map(d=>`<span><i style="background:${d.c}"></i>${d.y}</span>`).join('')}</span></div>
<div style="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:6px;align-items:end;height:190px;margin-top:14px">${MES.map((m,k)=>`<div style="display:flex;flex-direction:column;justify-content:flex-end;height:100%"><div style="display:flex;gap:2px;align-items:flex-end;height:100%">${D.map(d=>`<i title="${d.y} · ${m}: ${d.mon[k]}" style="flex:1;height:${d.mon[k]/mx*100}%;min-height:${d.mon[k]?3:0}px;background:${d.c};border-radius:2px 2px 0 0"></i>`).join('')}</div><span class="small" style="text-align:center;font-size:11px;margin-top:4px">${m}</span></div>`).join('')}</div></section>
<section class="rk"><div class="lb"><span>Total por ano</span></div>${D.map(d=>`<div style="display:grid;grid-template-columns:52px minmax(0,1fr) 90px;gap:10px;align-items:center;margin-top:10px"><b>${d.y}</b><div style="height:14px;background:var(--line);border-radius:7px;overflow:hidden"><i style="display:block;height:100%;width:${d.n/mxn*100}%;background:${d.c}"></i></div><span class="small" style="text-align:right;white-space:nowrap">${d.n} · ${nf(d.pg)} págs.</span></div>`).join('')}</section>
</div><p class="small" style="margin-top:16px">As leituras de 2024 e 2025 são de exemplo. Me passe as suas que eu substituo.</p>`;
$('ry').onchange=e=>{U.ry=e.target.value;render()}}

function recap(){const cy=String(new Date().getFullYear());const yrs=[...new Set([cy,String(+cy-1),String(+cy-2),...S.log.map(l=>String(l.d).slice(0,4))])].sort().reverse();if(U.ry==='todos')return recapAll(yrs);const Y=U.ry&&yrs.includes(U.ry)?U.ry:cy;
const MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const L=S.log.filter(l=>String(l.d).startsWith(Y));const wOf=l=>WORKS.find(w=>String(l.t).startsWith(w.t));
const n=L.length,pages=L.reduce((s,l)=>s+(+l.pp||0),0);
const rs=Object.entries(S.rate).filter(([id,v])=>v&&W(id));const avg=rs.length?rs.reduce((s,[,v])=>s+v,0)/rs.length:0;
const cnt=(arr,f)=>{const m={};arr.forEach(x=>{const k=f(x);if(k!=null&&k!=='')m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])};
const tg=cnt(L,l=>wOf(l)?.g)[0],tm=cnt(L,l=>+String(l.d).slice(5,7))[0],tf=cnt(L,l=>KN[l.k])[0],ta=cnt(L,l=>wOf(l)?.a)[0];
const stt=w=>{const p=S.prog[w.id];if(w.k==='livro'&&S.log.some(l=>l.t===w.t)&&(!p||p.pg>=w.pp||!p.pg))return'conc';if(!p)return'est';if(w.k==='livro')return p.pg>=w.pp?'conc':'lendo';return p.read>=w.n?'conc':'lendo'};
const sc={conc:0,lendo:0,est:0};WORKS.forEach(w=>sc[stt(w)]++);
const seg=[['Concluídas',sc.conc,'#3E2A1F'],['Lendo',sc.lendo,'#7D1023'],['Na estante',sc.est,'#C4A67C'],['Quero ler',S.tbr.length,'#E3D2B4']];const tot=seg.reduce((s,x)=>s+x[1],0)||1;
let acc=0;const R=52,C=2*Math.PI*R;const arcs=seg.map(([,v,c])=>{const len=v/tot*C;const el=`<circle cx="70" cy="70" r="${R}" fill="none" stroke="${c}" stroke-width="20" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-acc}" transform="rotate(-90 70 70)"/>`;acc+=len;return el}).join('');
const hc=[1,2,3,4,5].map(i=>rs.filter(([,v])=>v===i).length);const hm=Math.max(1,...hc);
const mm=Array.from({length:12},(_,i)=>{const e=L.filter(l=>+String(l.d).slice(5,7)===i+1);return{manga:e.filter(l=>l.k==='manga').length,livro:e.filter(l=>l.k==='livro').length,hq:e.filter(l=>l.k==='hq').length,t:e.length}});const mx=Math.max(1,...mm.map(m=>m.t));
const KC={manga:'#7D1023',livro:'#3E2A1F',hq:'#C4A67C'};
const curM=Y===cy?new Date().getMonth()+1:12;const pace=n/curM*12;const gp=Math.min(100,Math.round(n/S.goal*100));
const done=[];L.forEach(l=>{const w=wOf(l);if(w&&!done.find(d=>d.w.id===w.id))done.push({w,m:+String(l.d).slice(5,7)})});
const wall=done.filter(d=>(!U.wm||d.m===U.wm||L.some(l=>wOf(l)?.id===d.w.id&&+String(l.d).slice(5,7)===U.wm))&&(!U.wg||d.w.g===U.wg));
const gens=[...new Set(done.map(d=>d.w.g))];
const fav=rs.slice().sort((a,b)=>b[1]-a[1]||((S.notes[b[0]]?1:0)-(S.notes[a[0]]?1:0)));const fid=U.fav&&W(U.fav)?U.fav:fav[0]?.[0];const fw=fid?W(fid):null;
const most=cnt(L.filter(l=>l.k!=='livro'),l=>wOf(l)?.t)[0];
const tile=(l,v,e,c)=>`<div class="rk${c?' tp':''}"><div class="lb">${l}</div><b>${v}</b>${e?`<em>${e}</em>`:''}</div>`;
const rows=[];for(let i=0;i<wall.length;i+=3)rows.push(wall.slice(i,i+3));
$('main').innerHTML=`<div class="rc">
<section class="rk rhd"><div><div class="lb" style="justify-content:flex-start;gap:14px"><span>Recap do ano</span><label style="display:flex;gap:6px;align-items:center">Ano <select id="ry" aria-label="Ano">${yrs.map(y=>`<option${y===Y?' selected':''}>${y}</option>`).join('')}<option value="todos">Todos (comparar)</option></select></label></div>
<h1 style="margin-top:8px">Seu ano de leitura · ${Y} <small>${Y===cy?'até agora':''}</small></h1><p>${n?`${nf(pages)} páginas viradas, entre mangás, HQs e livros, no app e fora dele.`:'Nenhuma leitura concluída nesse ano ainda.'}</p></div>
<svg viewBox="0 0 130 110" aria-hidden="true"><rect x="18" y="80" width="66" height="10" rx="2" fill="#6B4A35"/><rect x="22" y="70" width="58" height="10" rx="2" fill="#7D1023"/><rect x="16" y="60" width="62" height="10" rx="2" fill="#7D1023"/><path d="M40 60c0-8 14-8 14 0" fill="#D9C6A5"/><path d="M104 90V30" stroke="#6B4A35" stroke-width="2"/>${[[104,30],[96,40],[112,44],[94,56],[114,60],[100,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#7D1023"/><path d="M104 ${y+10}L${x} ${y}" stroke="#6B4A35" stroke-width="1.5"/>`).join('')}<ellipse cx="60" cy="96" rx="56" ry="3" fill="rgba(0,0,0,.1)"/></svg></section>
<section class="rk rgoal"><div class="lb"><span>Meta de leitura</span><span>${Y}</span></div><div style="display:flex;align-items:center;gap:12px;margin-top:8px"><span class="big">${n}</span><span class="small">de ${S.goal}</span><div class="bar" style="flex:1;height:10px;margin:0"><i style="width:${gp}%;background:#3E2A1F"></i></div></div>
<p class="small" style="margin:8px 0 0">${gp}% da meta · ${(n/curM).toFixed(1).replace('.',',')} por mês · no ritmo atual, ~${Math.round(pace)} no fim do ano${pace>=S.goal?' (meta batida)':', faltam '+Math.max(0,S.goal-n)}</p>
<label class="small" style="display:flex;gap:6px;align-items:center;margin-top:8px">Meta <input id="rg" type="number" min="1" value="${S.goal}" style="width:84px;min-height:32px;padding:2px 8px"></label></section>
<div class="rtl">${tile('Concluídos',n,'leituras')}${tile('Páginas',nf(pages),'lidas')}${tile('Nota média',avg.toFixed(2).replace('.',','),rs.length+' avaliadas')}
${tile('Na biblioteca',WORKS.length,'obras')}${tile('Para ler',S.tbr.length,'na fila')}${tile('Favoritos',rs.filter(([,v])=>v===5).length,'5 estrelas')}
${tile('Top gênero',tg?esc(tg[0]):'–',tg?tg[1]+' leituras':'',1)}${tile('Top mês',tm?MES[tm[0]-1]:'–',tm?tm[1]+' leituras':'',1)}${tile('Top formato',tf?tf[0]:'–',tf?tf[1]+' leituras':'',1)}
${tile('Top autor',ta?esc(ta[0]):'–',ta?ta[1]+' leituras':'',1)}${tile('Mais lida',most?esc(most[0]):'–',most?most[1]+' volumes':'',1)}${tile('Offline',Object.keys(S.dl).length,'volumes')}</div>
<section class="rk rst"><div class="lb"><span>Status e notas</span><span>${Y}</span></div>
<div class="inner"><div class="small">Sua biblioteca por status</div><svg class="donut" viewBox="0 0 140 140" role="img" aria-label="Obras por status">${arcs}<text x="70" y="70" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="30" fill="currentColor">${WORKS.length}</text><text x="70" y="88" text-anchor="middle" font-size="10" fill="currentColor" opacity=".6">OBRAS</text></svg>
<div class="lg">${seg.map(([l,v,c])=>`<span><i style="background:${c}"></i>${l} ${v}</span>`).join('')}</div></div>
<div class="inner"><div class="small">Notas dadas</div><div class="hist">${hc.map((v,i)=>`<div><b>${v}</b><i style="height:${v/hm*100}%"></i>${i+1}★</div>`).join('')}</div></div></section>
<section class="rk rwl"><div class="lb"><span>O mural · concluídos</span><span class="flt"><select id="wm" aria-label="Mês"><option value="0">Mês</option>${MES.map((m,i)=>`<option value="${i+1}"${U.wm===i+1?' selected':''}>${m}</option>`).join('')}</select><select id="wg" aria-label="Gênero"><option value="">Gênero</option>${gens.map(g=>`<option${U.wg===g?' selected':''}>${esc(g)}</option>`).join('')}</select></span></div>
${rows.length?rows.map(r=>`<div class="wall">${r.map(({w})=>`<div class="w" data-act="open" data-id="${w.id}">${cover(w)}<p>${esc(w.t)}</p><span>${'★'.repeat(S.rate[w.id]||0)}</span></div>`).join('')}<div class="wplank"></div></div>`).join(''):'<p class="small" style="margin-top:14px">Nada concluído com esse filtro.</p>'}</section>
<section class="rk rfv"><div class="lb"><span>Maiores notas</span><select id="fv" aria-label="Obra" style="min-height:30px;padding:2px 6px;font-size:13px;border-radius:6px">${fav.map(([id,v])=>`<option value="${id}"${id===fid?' selected':''}>${esc(W(id).t)} · ${v}★</option>`).join('')}</select></div>
${fw?`<div class="fvb"><div>${cover(fw)}</div><div><h3>${esc(fw.t)}</h3><div class="small">${esc(fw.a)} · <span class="chip">${KN[fw.k]}</span> <span class="chip w">${esc(fw.g)}</span></div>${stars(fw.id,S.rate[fw.id])}<q style="display:block;font:italic 18px/1.3 'Cormorant Garamond',serif;quotes:none;margin-top:4px">${esc(S.notes[fw.id]||'Sem review ainda.')}</q></div></div>`:'<p class="small">Dê notas às obras para ver suas favoritas aqui.</p>'}</section>
<section class="rk rmo"><div class="lb"><span>Concluídos por mês</span><span>${tm?'melhor mês: '+MES[tm[0]-1]:''}</span></div>
<div class="lg" style="justify-content:flex-start;margin-top:8px">${Object.entries(KC).map(([k,c])=>`<span><i style="background:${c}"></i>${KN[k]}</span>`).join('')}</div>
<div class="mo">${mm.map((m,i)=>`<div title="${MES[i]}: ${m.t}">${m.t?`<b style="font-size:11px;color:var(--ink)">${m.t}</b>`:''}${['hq','livro','manga'].map(k=>m[k]?`<i style="height:${m[k]/mx*130}px;background:${KC[k]}"></i>`:'').join('')}<span>${MES[i].slice(0,3).toLowerCase()}</span></div>`).join('')}</div></section>
</div><section class="card" style="margin-top:16px"><div class="hd"><h2>Histórico de ${Y}</h2><span class="small">${L.length} ${L.length===1?'registro':'registros'} · <button class="lk" data-act="cleanm">Limpar dados…</button></span></div>${L.length?`<details><summary class="small">Ver e apagar registros</summary>${S.log.map((l,i)=>String(l.d).startsWith(Y)?`<div class="kv"><span>${esc(l.t)}</span><b>${nf(l.pp)} págs. · ${fd(l.d)} <button class="xdel2" data-act="logdel" data-i="${i}" aria-label="Apagar ${esc(l.t)}" title="Apagar">×</button></b></div>`:'').join('')}</details>`:'<p class="small">Nada registrado ainda. Quando você terminar um volume ou capítulo no app, ele aparece aqui.</p>'}</section>
<p class="small" style="margin-top:16px">Números calculados a partir das leituras que você termina no app ou registra.</p>`;
$('ry').onchange=e=>{U.ry=e.target.value;render()};$('wm').onchange=e=>{U.wm=+e.target.value;render()};$('wg').onchange=e=>{U.wg=e.target.value;render()};$('fv').onchange=e=>{U.fav=e.target.value;render()};
$('rg').onchange=e=>{const v=Math.max(1,+e.target.value||1);S.goal=v;save();render()}}

function notas(){const ids=[...new Set([...Object.keys(S.rate),...Object.keys(S.notes),...reading().map(w=>w.id)])].filter(W);
$('main').innerHTML=`<div class="hd" style="margin-bottom:18px"><h1 style="font-size:clamp(34px,4.6vw,48px)">Notas e reviews</h1><span class="small">${ids.length} obras avaliadas · o texto salva sozinho · <button class="lk" data-act="cleanm">Limpar dados…</button></span></div>
<div class="nfull">${ids.map(id=>{const w=W(id);return`<div class="card" style="position:relative"><button class="xdel" data-act="notedel" data-id="${id}" aria-label="Apagar nota de ${esc(w.t)}" title="Apagar nota e review">×</button><div>${cover(w)}</div><div><b style="font-weight:600">${esc(w.t)}</b><div class="small">${KN[w.k]} · ${esc(w.a)}</div>${stars(id,S.rate[id])}<textarea data-note="${id}" aria-label="Review de ${esc(w.t)}" placeholder="O que achou?">${esc(S.notes[id]||'')}</textarea></div></div>`}).join('')}</div>
${S.log.some(l=>l.k==='livro')?`<div class="card" style="margin-top:18px"><div class="hd"><h2>Registradas fora do app</h2></div>${S.log.map((l,i)=>l.k!=='livro'?'':`<div class="kv"><span>${esc(l.t)}${l.r?' · '+'★'.repeat(l.r):''}</span><b>${nf(l.pp)} págs. · ${fd(l.d)} <button class="xdel2" data-act="logdel" data-i="${i}" aria-label="Apagar registro ${esc(l.t)}" title="Apagar">×</button></b></div>`).join('')}</div>`:''}`;
document.querySelectorAll('[data-note]').forEach(t=>t.oninput=()=>{S.notes[t.dataset.note]=t.value;save()})}

function kindleModal(pre){const m=$('modal');const opts=WORKS.map(w=>`<option value="${esc(w.t)}">`).join('');
m.innerHTML=`<form class="mbox" id="kf"><h2 id="mt">Registrar leitura</h2><p class="small" style="margin:0">Digite ou fale, por exemplo: “Duna, página 230” ou “terminei 1984”.</p>
<div style="display:flex;gap:8px;margin-top:14px"><input id="kv" placeholder="O que você leu?" style="flex:1" aria-label="Frase"><button type="button" class="ib" id="mic" data-act="mic" aria-label="Falar" style="display:none;width:44px;height:44px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button></div>
<div id="ks" class="small" style="min-height:18px;margin-top:4px"></div>
<div class="fg"><label class="full">Obra<input id="kt" list="kl" required value="${esc(pre||'')}"><datalist id="kl">${opts}</datalist></label>
<label>Tipo<select id="kk"><option value="livro">Livro</option><option value="manga">Mangá</option><option value="hq">HQ</option></select></label><label>Páginas no total<input id="kp" type="number" min="1"></label>
<label>Estou na página<input id="kg" type="number" min="0"></label><label style="display:flex;align-items:center;gap:8px;flex-direction:row;padding-top:18px;color:var(--ink)"><input id="kf2" type="checkbox" style="min-height:0;width:20px;height:20px"> Terminei</label>
<label class="full">Quando li <span class="small" style="font-weight:400">(se não lembrar o mês ou o dia, deixe em branco)</span><span style="display:flex;gap:8px"><input id="ky" type="number" min="1950" max="2100" value="${new Date().getFullYear()}" aria-label="Ano" style="flex:1.2"><select id="km" aria-label="Mês" style="flex:1.4"><option value="">Mês: não sei</option>${['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'].map((n,i)=>`<option value="${i+1}"${i===new Date().getMonth()?' selected':''}>${n}</option>`).join('')}</select><input id="kdd" type="number" min="1" max="31" placeholder="Dia" value="${new Date().getDate()}" aria-label="Dia" style="flex:1"></span></label><label>Nota<select id="kr"><option value="0">Sem nota</option>${[5,4,3,2,1].map(n=>`<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select></label></div>
<div class="acts" style="justify-content:space-between"><button type="button" data-act="lookup" id="lkb" style="display:none">Buscar páginas e dados</button><span style="display:flex;gap:8px;margin-left:auto"><button type="button" data-act="mclose">Cancelar</button><button class="pri">Salvar</button></span></div><p id="ke" class="small" style="color:var(--wine);margin:8px 0 0"></p></form>`;
m.classList.add('show');fillFromWork();if(dict)$('mic').style.display='grid';$('lkb').style.display='';
$('kp').oninput=()=>{delete $('kp').dataset.auto};$('km').onchange=()=>{if(!$('km').value)$('kdd').value=''};$('kt').oninput=()=>{fillFromWork();clearTimeout(U.apT);U.apT=setTimeout(autoPages,900)};$('kf2').onchange=()=>{if($('kf2').checked)autoPages(true)};$('kv').onchange=()=>parseSpeech($('kv').value);
$('kf').onsubmit=e=>{e.preventDefault();const t=$('kt').value.trim(),pp=+$('kp').value,pg=+$('kg').value,fin=$('kf2').checked,k=$('kk').value,r=+$('kr').value;
if(!t){$('ke').textContent='Informe a obra.';return}if(!(pp>0)){$('ke').textContent='Informe o total de páginas (ou use “Buscar páginas”).';return}if(!fin&&!(pg>0)){$('ke').textContent='Informe a página ou marque “Terminei”.';return}
const d=readDate();if(!d){$('ke').textContent='Informe pelo menos o ano.';return}
const {base,v}=parseTV(t);const lc=base.toLowerCase();
let w=WORKS.find(x=>x.t.toLowerCase()===t.toLowerCase())||WORKS.find(x=>x.t.toLowerCase()===lc)||WORKS.find(x=>x.t.toLowerCase().startsWith(lc)&&lc.length>3);
if(!w){w={id:'x'+Date.now().toString(36),t:v&&k!=='livro'?base:t,a:U.look?.autor||'',k,g:U.look?.genero||'Ficção',pp:v||k==='livro'?pp:190,n:k==='livro'?undefined:(U.look?.volumes||v||1),c:['#6B3F2A','#2D5C7A','#5E6B4E','#8A3C5C','#3B3F46'][Math.floor(Math.random()*5)],src:k==='livro'?'kindle':'drive'};S.extra.push(w);WORKS.push(w)}
if(r)S.rate[w.id]=r;
if(w.k==='livro'){if(fin){S.prog[w.id]={pg:w.pp};S.log.push({t:w.t,pp,d,k:'livro',r})}else S.prog[w.id]={pg:Math.min(pg,w.pp)}}
else{const p=S.prog[w.id]||(S.prog[w.id]={v:1,p:0,read:0,done:[]});p.at=Date.now();
 if(fin&&v){/* um volume */S.log.push({t:w.t+' '+unit(w)+' '+v,pp,d,k:w.k,r});markDone(w,v);const nx=(w.vols||[]).map(x=>x.v).filter(x=>x>v).sort((a,b)=>a-b)[0];if(v>=p.v){p.v=nx||v;p.p=nx?0:100}}
 else if(fin){/* a obra inteira */S.log.push({t:w.t+' (completo)',pp,d,k:w.k,r});const vs=(w.vols||[]).map(x=>x.v);(vs.length?vs:Array.from({length:w.n||1},(_,i)=>i+1)).forEach(x=>markDone(w,x));p.v=Math.max(...(vs.length?vs:[w.n||1]));p.p=100}
 else{if(v)p.v=v;p.p=Math.min(100,Math.round(pg/(v?pp:w.pp)*100))}}
if(U.look&&U.look.capa)w.cover=U.look.capa;U.look=null;save();m.classList.remove('show');render()}}
/* Data do registro: ano obrigatório; mês e dia opcionais (guarda "2024", "2024-03" ou "2024-03-15") */
function readDate(){const y=+$('ky').value,mo=+$('km').value,dd=+$('kdd').value;if(!(y>=1950&&y<=2100))return'';if(!mo)return String(y);const m2=String(mo).padStart(2,'0');if(!dd)return y+'-'+m2;const last=new Date(y,mo,0).getDate();return y+'-'+m2+'-'+String(Math.min(dd,last)).padStart(2,'0')}
function fillFromWork(){const w=WORKS.find(x=>x.t.toLowerCase()===$('kt').value.trim().toLowerCase());if(!w)return;$('kk').value=w.k;$('kp').value=w.pp;$('kp').dataset.auto=1;const p=S.prog[w.id];if(p)$('kg').value=w.k==='livro'?p.pg:Math.round(p.p/100*w.pp);$('ks').textContent=w.k==='livro'?'':'Página dentro do '+unit(w)+' '+(p?p.v:1)+'.'}
/* Páginas automáticas ao registrar: "Claymore" = obra inteira; "Claymore - Volume 1" (ou vol 1, v1, #1) = só esse volume.
   Primeiro olha a sua biblioteca (conta as páginas dos volumes); se não tiver, busca na internet (Google Books / AniList). */
function parseTV(t){const m=String(t).match(/^(.*?)\s*(?:[-–:,]\s*)?(?:vol(?:ume)?\.?|v\.?|#|livro|tomo|ed(?:i[cç][aã]o)?\.?)\s*(\d+)\s*$/i);return m&&m[1].trim()?{base:m[1].trim(),v:+m[2]}:{base:String(t).trim(),v:null}}
function volPages(w,x){const es=x&&x.id?zcdGet(x.id):null;return es&&es.length?es.length:(x&&x.pages)||w.pp||0}
/* conta as páginas de verdade lendo só o índice do .cbz (pedido pequeno); sem internet, usa a estimativa */
async function countPages(w,list){let exact=true;const fx=x=>x.arc&&!x.zip&&!/^(cbr|rar)$/.test(x.fx||'');const need=list.filter(x=>fx(x)&&!zcdGet(x.id)&&x.size);
 if(need.length&&online()){let i=0;await Promise.all(Array.from({length:Math.min(6,need.length)},async()=>{while(i<need.length){const x=need[i++];try{await zipIndex(x,false)}catch(e){}}}))}
 const n=list.reduce((a,x)=>{const es=zcdGet(x.id);if(es&&es.length)return a+es.length;exact=false;return a+((x.pages)||w.pp||0)},0);return{n,exact}}
async function autoPages(force){const kt=$('kt'),kp=$('kp');if(!kt||!kp)return;const raw=kt.value.trim();if(raw.length<2)return;if(kp.value&&!kp.dataset.auto&&!force)return;
 const {base,v}=parseTV(raw);const lc=base.toLowerCase();const w=WORKS.find(x=>x.t.toLowerCase()===lc)||WORKS.find(x=>x.t.toLowerCase().startsWith(lc))||WORKS.find(x=>lc.startsWith(x.t.toLowerCase())&&x.t.length>3);
 const put=(n,src)=>{if(!n)return false;kp.value=Math.round(n);kp.dataset.auto=1;$('ks').textContent=src;return true};
 if(w&&w.k!=='livro'&&w.vols&&w.vols.length){$('kk').value=w.k;$('ks').textContent='Contando as páginas…';const list=v?w.vols.filter(y=>y.v===v):w.vols;
  if(list.length){const r=await countPages(w,list);const lab=v?`${w.t} · ${unit(w)} ${v}`:`${w.t} inteiro: ${list.length} ${w.k==='hq'?'edições':'volumes'}`;if(put(r.n,`${lab} · ${r.exact?'':'≈'}${nf(r.n)} páginas (${r.exact?'contadas nos seus arquivos':'estimativa; conecte ao Drive para contar exato'})`))return}}
 if(w&&w.k==='livro'&&w.pp&&!v&&put(w.pp,`${w.t}: ${w.pp} páginas (da sua biblioteca)`))return;
 $('ks').textContent='Buscando páginas…';const k=$('kk').value;
 try{if(k==='manga'||k==='hq'){const per=k==='hq'?32:190;if(v){const g=await gBooks(base+' '+v).catch(()=>null);if(put(g&&g.paginas&&g.paginas<600?g.paginas:per,g&&g.paginas&&g.paginas<600?`${base} ${v}: ${g.paginas} páginas (Google Books)`:`${base} ${v}: ~${per} páginas (média de um volume)`))return}
   const a=k==='manga'?await aniList(base).catch(()=>null):null;if(a&&a.volumes&&put(a.volumes*per,`${a.titulo||base}: ${a.volumes} volumes · ~${nf(a.volumes*per)} páginas (AniList, média de ${per} por volume)`))return}
  const g=await gBooks(v?base+' '+v:base).catch(()=>null);if(g&&g.paginas&&put(g.paginas,`${g.titulo||base}: ${g.paginas} páginas (Google Books)`))return;
  const o=await openLib(v?base+' '+v:base).catch(()=>null);if(o&&o.paginas&&put(o.paginas,`${o.titulo||base}: ${o.paginas} páginas (Open Library)`))return;
  $('ks').textContent='Não achei o número de páginas. Preencha à mão.'}catch(e){$('ks').textContent='Não deu para buscar agora. Preencha à mão.'}}
function parseSpeech(txt){if(!txt)return;const s=txt.toLowerCase();const fin=/termin|acabei|conclu/.test(s);const num=(s.match(/(?:p[aá]gina|pag\.?)\s*(\d+)/)||s.match(/(\d+)\s*$/)||[])[1];
let t=txt.replace(/(?:na |estou na |parei na )?(?:p[aá]gina|pag\.?)\s*\d+.*/i,'').replace(/^(?:terminei|acabei|conclu[ií])\s*(?:de ler\s*)?(?:o |a )?/i,'').replace(/^(?:li|lendo|estou lendo)\s*/i,'').replace(/[,.]\s*$/,'').trim();
const w=WORKS.find(x=>s.includes(x.t.toLowerCase()));if(w)t=w.t;if(t)$('kt').value=t;if(num)$('kg').value=num;$('kf2').checked=fin;fillFromWork();if(num)$('kg').value=num;
$('ks').textContent='Entendi: '+(t||'?')+(num?' · página '+num:'')+(fin?' · terminei':'')}
async function lookup(){const t=$('kt').value.trim();if(!t){$('ke').textContent='Digite o nome da obra primeiro.';return}const b=$('lkb');b.disabled=true;b.textContent='Buscando…';$('ke').textContent='';
try{const r=await lookupInfo(t,$('kk').value);if(!r){$('ke').textContent='Não encontrei essa obra. Preencha as páginas à mão.';return}U.look={autor:r.autor,genero:r.genero,volumes:r.volumes,capa:r.capa};
if(r.titulo&&!WORKS.find(x=>x.t.toLowerCase()===t.toLowerCase()))$('kt').value=r.titulo;if(r.paginas)$('kp').value=r.paginas;
$('ks').textContent=[r.autor,r.genero,r.volumes?r.volumes+' volumes':'',r.capitulos?r.capitulos+' capítulos':'',r.paginas?r.paginas+' páginas':''].filter(Boolean).map(String).join(' · ')+' · fonte: '+r.fonte}
catch(e){$('ke').textContent='Não deu para buscar agora. Preencha à mão.'}finally{b.disabled=false;b.textContent='Buscar páginas e dados'}}

/* Leitura imersiva: tela cheia (esconde a barra do sistema) e cor da barra igual ao fundo da leitura */
function immersive(on){const mt=document.querySelector('meta[name=theme-color]');if(on){if(L().telaCheia!==false&&!document.fullscreenElement&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{});
  setTimeout(()=>{const r=$('reader');const bg=r&&getComputedStyle(r).backgroundColor;if(mt&&bg&&bg!=='rgba(0, 0, 0, 0)')mt.content=bg;else if(mt)mt.content='#000'},60)}
 else{if(mt)mt.content='#7D1023';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}}
/* Atalho "Continuar lendo" (segurar o ícone do app): abre a última obra lida, na página onde parou */
function contLast(){try{const q=new URLSearchParams(location.search);if(!q.has('continuar'))return;history.replaceState(null,'',location.pathname+location.hash);
 const last=Object.entries(S.prog||{}).filter(([id,p])=>p&&p.at&&W(id)&&W(id).src!=='kindle').sort((a,b)=>b[1].at-a[1].at)[0];if(!last){toast&&toast('Você ainda não começou nenhuma leitura');return}
 const id=last[0],w=W(id),p=last[1];ensureTok();U.rmode=modeFor(w);U.rd=w.k==='livro'?{id,v:1,pg:Math.max(1,p.pg||1)}:{id,v:p.v,pg:Math.max(1,p.pg||Math.round((p.p||0)/100*w.pp))};reader()}catch(e){}}
function reader(){const o=U.rd;if(!o){const r=$('reader');r.classList.remove('show');r.innerHTML='';r.dataset.mode='';keepAwake(false);immersive(false);return}const w=W(o.id);if(w.vols){if(o.doc)buildReader();else if(!o.opening){o.opening=1;openPdf()}return}const p=S.prog[w.id];
const tot=w.pp;const pg=Math.max(1,Math.min(tot,o.pg));const mode=({rtl:'manga',ltr:'hq',webgap:'web'})[U.rmode]||U.rmode;
const lay=n=>{const L=['2fr 1fr 1fr','1fr 2fr','1fr 1fr 1fr','3fr 2fr','1fr'];return L[(n*7+w.n)%L.length]};
const page=n=>`<div class="pg" style="grid-template-rows:${lay(n)}">${lay(n).split(' ').map(()=>'<div></div>').join('')}<em>${n}</em></div>`;
let stage='';if(mode==='manga')stage=(pg<tot?page(pg+1):'')+page(pg);else if(mode==='hq')stage=page(pg);else stage=[0,1,2,3].map(i=>`<div class="strip" style="grid-template-columns:${(pg+i)%3?'1fr 1fr':'1fr'}"><div></div>${(pg+i)%3?'<div></div>':''}</div>`).join('');
const r=$('reader');r.innerHTML=`<div class="rtop"><button data-act="rclose">← Voltar</button><b style="margin-right:auto">${esc(w.t)} · ${unit(w)} ${o.v}</b><div class="seg">${[['rtl','Mangá ←','manga'],['web','Webtoon ↓','web'],['ltr','HQ →','hq']].map(([k,l,mm])=>`<button data-act="rmode" data-v="${k}" class="${mode===mm?'on':''}">${l}</button>`).join('')}</div>
<button data-act="dl" data-id="${w.id}" data-v="${o.v}">${S.dl[w.id+'-'+o.v]?'Disponível offline':'Baixar volume'}</button></div>
<div class="stage ${mode==='web'?'web':''}">${stage}${mode!=='web'?'<button class="zone l" data-act="rz" data-v="l" aria-label="Página à esquerda"></button><button class="zone r" data-act="rz" data-v="r" aria-label="Página à direita"></button>':''}</div>
<div class="rbot"><span>${mode==='manga'?tot:1}</span><input id="rs" type="range" min="1" max="${tot}" step="1" value="${pg}" style="direction:${mode==='manga'?'rtl':'ltr'}" aria-label="Página"><span>${mode==='manga'?1:tot}</span><b style="color:#E9E3D8;white-space:nowrap">pág. ${pg} de ${tot}</b></div>`;
r.classList.add('show');$('rs').oninput=e=>{go(+e.target.value)}}
function record(n){const o=U.rd;if(!o)return;const w=W(o.id);const tot=o.total||w.pp;o.pg=Math.max(1,Math.min(tot,n));
if(w.k==='livro'){S.prog[w.id]={pg:Math.round(o.pg/tot*w.pp)};if(o.pg>=tot&&!o.logged){o.logged=1;S.log.push({t:w.t,pp:w.pp,d:today(),k:'livro',r:S.rate[w.id]||0})}}
else{const p=S.prog[w.id]||(S.prog[w.id]={v:o.v,p:0,read:0,done:[]});p.at=Date.now();if(o.v>p.v&&o.pg>1)p.v=o.v;
if(p.v===o.v){p.p=Math.round(o.pg/tot*100);p.pg=o.pg;const vs=vlist(w);const nx=vs.find(x=>x>o.v);
if(o.pg>=tot&&!o.logged){o.logged=1;markDone(w,o.v);S.log.push({t:w.t+' '+unit(w)+' '+o.v,pp:tot,d:today(),k:w.k});if(nx){p.v=nx;p.p=0;p.pg=0}}}}save()}
function go(n,anim){const o=U.rd;if(!o)return;const pg0=o.pg;record(n);if(o.doc){o.endScreen=false;if(isWeb(o.mode)){const el=document.querySelector(`[data-pn="${o.pg}"]`);if(el)$('stg').scrollTop=el.offsetTop-$('stg').offsetTop;updateBars()}else drawPages(anim)}else reader()}



/* Guia de leitura das HQs: ordem sugerida, estrelas e o que você já tem */
const GUIAS=[
{id:'dcc',col:'DC',nome:'DC',cor:'#14284a',sub:'As histórias que os fãs e a crítica mais recomendam da DC, de Batman a Lanterna Verde. As pastas no Drive já estão numeradas na ordem de leitura de cada personagem.',
comece:['Nunca leu Batman? Comece por Batman: Ano Um e siga para O Longo Dia das Bruxas.','Watchmen, O Cavaleiro das Trevas e A Piada Mortal são histórias fechadas: dá para ler a qualquer momento.','Lanterna Verde: a fase de Geoff Johns vai de Renascimento (2004) até A Noite Mais Densa. Leia nessa ordem.','Flashpoint fecha a fase do Flash de Geoff Johns e leva aos Novos 52.','O Universo Absoluto (no fim do guia) é separado de tudo: dá para começar por ele a qualquer momento, sem ter lido nada antes.'],
eras:[{n:'Batman: os anos de formação',d:'A origem e o primeiro ano do Morcego, e os vilões que surgem com ele.',it:[
 {t:'Batman: Ano Um',y:'1987',st:3,m:/^batman.{0,3}ano um/i,d:'Frank Miller e David Mazzucchelli. A origem definitiva de Batman e de Gordon. Comece por aqui.'},
 {t:'Batman: Ano Dois',y:'1987',st:1,m:/ano dois/i,d:'Continuação direta de Ano Um, com o Ceifador. Leia depois de Ano Um.'},
 {t:'Batman: O Homem que Ri',y:'2005',st:2,m:/homem que ri/i,d:'A primeira vez do Coringa, ligada ao final de Ano Um.'},
 {t:'Batman: O Longo Dia das Bruxas',y:'1996',st:3,m:/longo dia das bruxas/i,d:'Jeph Loeb e Tim Sale. Um assassino ataca nos feriados e nasce o Duas-Caras. Um dos mais recomendados.'},
 {t:'Batman: Vitória Sombria',y:'1999',st:2,m:/vit[óo]ria sombria/i,d:'Sequência de O Longo Dia das Bruxas, com a chegada de Robin.'},
 {t:'Robin: Ano Um',y:'2000',st:2,m:/robin.{0,3}ano um/i,d:'O primeiro ano de Dick Grayson como Robin.'}]},
{n:'Batman: as grandes sagas',d:'As histórias que mudaram o personagem.',it:[
 {t:'Batman: A Piada Mortal',y:'1988',st:3,m:/piada mortal/i,d:'Alan Moore e Brian Bolland. Coringa e Batman em sua história mais famosa (e pesada).'},
 {t:'Batman: Morte em Família',y:'1988',st:3,m:/morte em fam/i,d:'A morte de Jason Todd, o segundo Robin.'},
 {t:'Batman: Um Lugar Solitário Para Morrer',y:'1989',st:2,m:/lugar solit/i,d:'Tim Drake descobre quem é Batman e vira o novo Robin.'},
 {t:'Asilo Arkham',y:'1989',st:3,m:/asilo arkham/i,d:'Grant Morrison e Dave McKean. Batman dentro do Arkham, quase uma pintura.'},
 {t:'A Queda do Morcego',y:'1993',st:3,m:/queda do morcego/i,d:'Bane quebra Batman. Saga longa, mas central.'},
 {t:'Batman: Terra de Ninguém',y:'1999',st:2,m:/terra de ningu/i,d:'Gotham isolada depois de um terremoto. Longa, para quem quer mergulhar.'},
 {t:'Batman: Silêncio',y:'2002',st:3,m:/sil[êe]ncio/i,d:'Jeph Loeb e Jim Lee. Um mistério que passa por toda a galeria de vilões.'},
 {t:'Batman: Sob o Capuz',y:'2005',st:3,m:/sob o capuz/i,d:'O Capuz Vermelho aparece em Gotham. Leia depois de Morte em Família.'},
 {t:'Batman por Grant Morrison',y:'2006–2010',st:3,m:/grant morrison|retorno de bruce/i,d:'Batman e Filho, Batman R.I.P. e O Retorno de Bruce Wayne. Siga os volumes 1, 2, Retorno e 3.'},
 {t:'Batman: Espelho Sombrio',y:'2011',st:3,m:/espelho sombrio/i,d:'Scott Snyder com Dick Grayson como Batman. Terror policial excelente.'}]},
{n:'Batman moderno e histórias à parte',d:'Fases recentes e versões alternativas.',it:[
 {t:'Batman (Novos 52) – Scott Snyder',y:'2011–2016',st:3,m:/novos 52.{0,5}scott|snyder/i,d:'A Corte das Corujas e a Morte da Família. A melhor fase recente.'},
 {t:'Batman (Renascimento) – Tom King',y:'2016–2019',st:2,m:/tom king|renascimento\).{0,3}tom/i,d:'Batman e Mulher-Gato no centro. Elogiada, mas divide opiniões.'},
 {t:'Batman: O Cavaleiro das Trevas',y:'1986',st:3,m:/cavaleiro das trevas/i,d:'Frank Miller. Bruce Wayne velho volta à ativa. Fora da cronologia, essencial.'},
 {t:'Batman: Cavaleiro Branco',y:'2017',st:2,m:/cavaleiro branco/i,d:'Sean Murphy. E se o Coringa ficasse são e virasse o herói?'},
 {t:'Batman: Terra Um',y:'2012',st:2,m:/^batman.{0,3}terra um/i,d:'Geoff Johns recria a origem do zero.'},
 {t:'Batman: O Último Cavaleiro da Terra',y:'2019',st:2,m:/[úu]ltimo cavaleiro/i,d:'Snyder e Capullo num futuro pós-apocalíptico.'}]},
{n:'Superman e Mulher-Maravilha',d:'',it:[
 {t:'A Morte do Superman',y:'1992',st:2,m:/morte do superman/i,d:'Apocalypse mata o Superman. Um marco dos anos 90.'},
 {t:'Mulher-Maravilha (1987) – George Pérez',y:'1987',st:3,m:/p[ée]rez|mulher-maravilha \(1987/i,d:'A versão definitiva de Diana, com os deuses gregos no centro.'},
 {t:'Mulher-Maravilha: Terra Um',y:'2016',st:1,m:/maravilha.{0,3}terra um/i,d:'Releitura de Grant Morrison. Polêmica.'}]},
{n:'Lanterna Verde',d:'A fase de Geoff Johns é a espinha dorsal: Renascimento, Guerra dos Anéis e A Noite Mais Densa.',it:[
 {t:'Lanterna Verde e Arqueiro Verde',y:'1970',st:3,m:/lanterna verde e arqueiro/i,d:'Denny O\'Neil e Neal Adams levam os heróis para temas sociais. Clássico.'},
 {t:'Lanterna Verde: Amanhecer Esmeralda',y:'1989',st:1,m:/amanhecer esmeralda/i,d:'A origem de Hal Jordan recontada.'},
 {t:'Lanterna Verde: Renascimento',y:'2004',st:3,m:/lanterna verde.{0,3}renascimento/i,d:'Geoff Johns traz Hal Jordan de volta. Ponto de partida da fase.'},
 {t:'Lanterna Verde (2005) – Geoff Johns',y:'2005–2009',st:3,m:/\(2005\)/i,d:'Inclui a Guerra dos Anéis (Tropa Sinestro). Leva direto à Noite Mais Densa.'},
 {t:'A Noite Mais Densa',y:'2009',st:3,m:/noite mais densa/i,d:'Os mortos voltam como Lanternas Negros. Um dos grandes eventos da DC.'},
 {t:'Lanterna Verde (2011) – Geoff Johns',y:'2011–2013',st:2,m:/\(2011\).{0,5}johns/i,d:'Sinestro de volta à Tropa e o fim da fase de Johns.'},
 {t:'O Lanterna Verde (2018) – Grant Morrison',y:'2018',st:2,m:/\(2018\).{0,5}morrison/i,d:'Hal Jordan como policial espacial, cheio de ideias malucas.'},
 {t:'Setor Final',y:'2019',st:3,m:/setor final/i,d:'N.K. Jemisin cria uma nova Lanterna, num mistério de ficção científica. Premiada.'}]},
{n:'Flash',d:'',it:[
 {t:'Flash (1987) – Wally West',y:'1987–2006',st:3,m:/wally/i,d:'A fase de Mark Waid (O Retorno de Barry Allen, Força de Aceleração) é a mais elogiada.'},
 {t:'Flash: Renascimento',y:'2009',st:2,m:/flash.{0,3}renascimento/i,d:'Geoff Johns traz Barry Allen de volta.'},
 {t:'Flash (2010) – Geoff Johns',y:'2010',st:2,m:/flash \(2010\)/i,d:'Barry Allen de volta, levando ao Flashpoint.'},
 {t:'Flashpoint',y:'2011',st:3,m:/flashpoint/i,d:'Barry acorda num mundo alterado. Termina o universo antigo e começa os Novos 52.'}]},
{n:'Liga da Justiça e grandes eventos',d:'',it:[
 {t:'Crise nas Infinitas Terras',y:'1985',st:3,m:/crise nas infinitas/i,d:'O evento que reorganizou todo o universo DC.'},
 {t:'Liga da Justiça (Novos 52)',y:'2011',st:2,m:/liga da justi[çc]a \(novos/i,d:'Geoff Johns e Jim Lee: a formação da Liga. Leia antes de A Guerra de Darkseid.'},
 {t:'A Guerra de Darkseid',y:'2015',st:2,m:/guerra de darkseid/i,d:'O fim da fase de Johns na Liga.'},
 {t:'Injustice',y:'2013–',st:2,m:/injustice|ano [123]$/i,d:'Superman vira tirano depois de uma tragédia. Ótima mesmo para quem não joga o game.'}]},
{n:'Clássicos para adultos',d:'Obras fechadas, para ler a qualquer momento.',it:[
 {t:'Watchmen',y:'1986',st:3,m:/watchmen/i,d:'Alan Moore e Dave Gibbons. Considerada por muitos a maior HQ já feita.'},
 {t:'V de Vingança',y:'1988',st:3,m:/v de vingan/i,d:'Alan Moore e David Lloyd. Um anarquista mascarado contra um governo fascista.'},
 {t:'Homem-Animal – Grant Morrison',y:'1988',st:3,m:/homem.animal/i,d:'Começa simples e termina como uma das HQs mais criativas da época.'},
 {t:'Patrulha do Destino',y:'1989',st:2,m:/patrulha do destino/i,d:'Os heróis mais estranhos da DC, na fase de Grant Morrison.'}]}]},
{id:'dc',col:'DC Absoluto',cor:'#3b1d4a',sub:'Um universo novo da DC, lançado em 2024: Batman, Superman e Mulher-Maravilha recriados do zero, sem precisar saber nada antes.',
comece:['Não precisa de nenhuma leitura anterior: cada série começa do zero no #1.','Se quiser o contexto, leia antes o DC All In Especial #1 (é opcional).','Comece pelo trio Batman, Mulher-Maravilha e Superman, alternando um número de cada, na ordem em que saíram.','Depois vem a segunda leva de 2025 (Flash, Caçador de Marte e Lanterna Verde). Mal Absoluto abre o segundo ano.'],
eras:[{n:'Prólogo (2024)',d:'Opcional. Mostra de onde vem o Universo Absoluto.',it:[
 {t:'DC All In Especial #1',y:'2024',st:2,m:/all in/i,d:'Edição especial que liga o universo DC normal ao Absoluto. Ajuda, mas não é obrigatória.'}]},
{n:'Primeira leva (2024)',d:'As três séries que abriram a linha. Dá para ler em paralelo.',it:[
 {t:'Batman Absoluto',y:'2024–',st:3,m:/batman absoluto/i,d:'Scott Snyder e Nick Dragotta. Um Bruce Wayne sem fortuna, enorme e brutal. É o carro-chefe da linha.'},
 {t:'Mulher-Maravilha Absoluta',y:'2024–',st:3,m:/mulher.maravilha/i,d:'Kelly Thompson e Hayden Sherman. Diana criada no inferno por Circe. Muito elogiada.'},
 {t:'Superman Absoluto',y:'2024–',st:2,m:/superman absoluto/i,d:'Jason Aaron e Rafa Sandoval. Um Kal-El que chega à Terra já adulto e sem os Kent.'}]},
{n:'Segunda leva (2025)',d:'Novos heróis entram no universo. Leia depois do primeiro arco do trio.',it:[
 {t:'Flash Absoluto',y:'2025–',st:2,m:/flash absoluto/i,d:'Jeff Lemire e Nick Robles. Wally West jovem, numa história mais de terror e ficção científica.'},
 {t:'Caçador de Marte Absoluto',y:'2025',st:3,m:/ca[çc]ador de marte/i,d:'Deniz Camp e Javier Rodríguez. Minissérie fechada, a mais experimental e uma das mais premiadas da linha.'},
 {t:'Lanterna Verde Absoluta',y:'2025–',st:2,m:/lanterna verde/i,d:'Al Ewing e Jahnoy Lindsay. Começa como mistério numa cidade pequena.'},
 {t:'DC Tudo ou Nada Especial #1',y:'2025',st:1,m:/tudo ou nada/i,d:'Edição do Free Comic Book Day com prévias das séries. Pode pular.'}]},
{n:'Segundo ano (2025–2026)',d:'Aqui o universo começa a se cruzar.',it:[
 {t:'Mal Absoluto #1',y:'2025',st:2,m:/mal absoluto/i,d:'Especial que abre o segundo ano e apresenta os vilões do universo.'},
 {t:'Arqueiro Verde Absoluto',y:'2026',st:0,m:/arqueiro verde/i,d:'Série nova. Ainda é cedo para dizer se é essencial.'},
 {t:'Mulher-Gato Absoluta',y:'2026',st:0,m:/mulher.gato/i,d:'Série nova, liga-se ao Batman Absoluto.'},
 {t:'Cassandra Cain Absoluta',y:'2026',st:0,m:/cassandra cain/i,d:'Série nova da família Batman.'}]}]},
{id:'xmen',col:'X-Men',cor:'#1d3557',sub:'Mais de 50 anos de mutantes. O segredo é não tentar ler tudo: siga as grandes sagas e pule para a era que mais te interessa.',
comece:['Nunca leu X-Men? Comece por Dias de um Futuro Esquecido (são só 2 edições) e depois A Saga da Fênix Negra.','Prefere algo moderno? A Era Krakoa (2019–2024) é um ótimo recomeço: comece por Dinastia X e Potências de X.','Os títulos com três estrelas são os essenciais. O resto você lê se gostar daquela fase.'],
eras:[{n:'Era clássica · Claremont (1975–1991)',d:'A base de tudo que veio depois.',it:[
 {t:'A Saga da Fênix Negra',y:'1980',st:3,m:/f[êe]nix negra/i,d:'Jean Grey e a Força Fênix. A história mais famosa dos X-Men.'},
 {t:'Dias de um Futuro Esquecido',y:'1981',st:3,m:/futuro esquecido/i,d:'Kitty Pryde volta de um futuro dominado por Sentinelas. Curta e perfeita para começar.'},
 {t:'Deus Ama, o Homem Mata',y:'1982',st:3,m:/deus ama/i,d:'Graphic novel sobre preconceito, com Magneto ao lado dos X-Men. Base do filme X-Men 2.'},
 {t:'A Saga da Ninhada',y:'1982–83',st:2,m:/ninhada/i,d:'Aventura espacial contra os Ninhada, com clima de Alien.'},
 {t:'Massacre de Mutantes',y:'1986',st:3,m:/massacre (de|dos) mutantes/i,d:'Os Carrascos atacam os Morlocks. Uma das fases mais sombrias.'},
 {t:'A Queda dos Mutantes',y:'1988',st:2,m:/queda dos mutantes/i,d:'Os X-Men são dados como mortos e o grupo muda de vez.'},
 {t:'A Saga Inferno',y:'1988–89',st:2,m:/inferno \(1988|saga inferno/i,d:'Madelyne Pryor e Illyana no centro de uma invasão demoníaca em Nova York.'}]},
{n:'Anos 90',d:'O auge de vendas, com a fase que inspirou o desenho animado.',it:[
 {t:'X-Men (1991)',y:'1991',st:2,m:/^x-men \(1991\)/i,d:'Claremont e Jim Lee relançam a equipe azul e dourada. Base do desenho dos anos 90.'},
 {t:'Era do Apocalipse',y:'1995',st:3,m:/era do apocalipse \(1995|^era do apocalipse$/i,d:'Uma realidade em que Xavier morreu e Apocalipse domina o mundo.'},
 {t:'Operação Tolerância Zero',y:'1997',st:2,m:/toler[âa]ncia zero/i,d:'Bastion caça os mutantes com Sentinelas humanos.'}]},
{n:'Anos 2000 e 2010',d:'Fases mais curtas e eventos que mudam a equipe.',it:[
 {t:'Surpreendentes X-Men',y:'2004–',st:3,m:/surpreendentes|caixas fantasma/i,d:'A fase de Joss Whedon e John Cassaday (2004) é uma das melhores da equipe. As Caixas Fantasma vêm depois.'},
 {t:'Canção Final da Fênix',y:'2005',st:2,m:/can[çc][ãa]o final/i,d:'A Fênix volta e Jean Grey reaparece. Curta.'},
 {t:'Complexo de Messias',y:'2007',st:3,m:/complexo de messias/i,d:'Nasce o primeiro mutante desde a Dinastia M. Começa uma trilogia que vai até Segundo Advento.'},
 {t:'Segundo Advento',y:'2010',st:2,m:/segundo advento/i,d:'Fecha a trilogia da Hope Summers.'},
 {t:'Cisma',y:'2011',st:2,m:/^cisma|prel[úu]dio/i,d:'Ciclope e Wolverine rompem e os X-Men se dividem em dois grupos.'},
 {t:'Novíssimos X-Men',y:'2012–',st:2,m:/nov[íi]ssimos/i,d:'Brian Bendis traz os X-Men originais adolescentes para o presente.'},
 {t:'Morte do X',y:'2016',st:1,m:/morte do x/i,d:'Prelúdio da guerra entre Inumanos e X-Men.'},
 {t:'X-Men Azuis',y:'2017',st:1,m:/x-men azuis/i,d:'Continuação da equipe jovem, agora liderada por Jean Grey.'},
 {t:'Ressurreição da Fênix',y:'2017–18',st:2,m:/ressur?rei[çc][ãa]o da f[êe]nix/i,d:'A volta definitiva de Jean Grey adulta.'}]},
{n:'Era Krakoa (2019–2024)',d:'O grande recomeço moderno. Os mutantes criam uma nação na ilha de Krakoa.',it:[
 {t:'Dinastia X / Potências de X',y:'2019',st:3,m:/dinastia x|pot[êe]ncias de x/i,d:'Jonathan Hickman reinventa os X-Men. Leia as duas intercaladas. É o ponto de partida desta era.'},
 {t:'X-Corp',y:'2021',st:1,m:/x-corp/i,d:'Os mutantes como empresa. Para fãs.'},
 {t:'Gala do Fogo Infernal',y:'2021',st:2,m:/hellfire|fogo infernal/i,d:'A festa anual de Krakoa, onde a nova equipe dos X-Men é escolhida.'},
 {t:'Inferno (2021)',y:'2021',st:3,m:/^inferno \(2021\)/i,d:'O fim da fase de Hickman, com Moira MacTaggert no centro.'},
 {t:'Legião do X',y:'2022',st:2,m:/legi[ãa]o do x/i,d:'Nightcrawler cria a religião e a justiça de Krakoa.'},
 {t:'Cavaleiros do X',y:'2022',st:1,m:/cavaleiros do x/i,d:'Betsy Braddock em Outromundo. Para fãs.'},
 {t:'Imortais X-Men',y:'2022–',st:3,m:/imortais x-men/i,d:'Kieron Gillen e o conselho que governa Krakoa. Uma das melhores da era.'},
 {t:'Pecados de Sinistro',y:'2023',st:2,m:/pecados de sinistro|dom[íi]nio|imorais|noturnos|tempestade e a irmandade/i,d:'Evento de Gillen: um universo onde Sinistro venceu. Leia logo depois de Imortais X-Men.'},
 {t:'Dias do Demônio',y:'2021',st:1,m:/dias do dem[ôo]nio/i,d:'Peach Momoko reimagina os X-Men no Japão antigo. Lindo de ver, à parte da cronologia.'}]}]}];
(()=>{const a=GUIAS.find(g=>g.id==='dc'),d=GUIAS.find(g=>g.id==='dcc');if(a&&d){a.eras.forEach(e=>d.eras.push({...e,n:'Universo Absoluto · '+e.n}));GUIAS.splice(GUIAS.indexOf(a),1)}})();
/* Ordem do guia de leitura: as HQs da biblioteca aparecem na mesma ordem do guia; o que não está no guia vem depois, na ordem das pastas */
var GR=null;function guideRank(w){if(!GR){GR=new Map()}if(GR.has(w.id))return GR.get(w.id);let r=1e6;const tops=[topOf(w),w.col,...(w.anc||[])].filter(Boolean);
 for(const g of GUIAS){if(!tops.includes(g.col))continue;if(g.excl&&(g.excl.test(w.col||'')||(w.anc||[]).some(a=>g.excl.test(a))))continue;let i=0;for(const e of g.eras)for(const it of e.it){if(r===1e6&&(it.m.test(w.t)||(w.col&&w.col!==g.col&&it.m.test(w.col))))r=i;i++}if(r<1e6)break}
 GR.set(w.id,r);return r}
const hqCmp=(a,b)=>(guideRank(a)-guideRank(b))||natCmp(a.ord||a.t,b.ord||b.t);
function guia(){const owned=g=>WORKS.filter(w=>w.k==='hq'&&w.src==='drive'&&(topOf(w)===g.col||w.col===g.col||(w.anc||[]).includes(g.col))&&!(g.excl&&(g.excl.test(w.col||'')||(w.anc||[]).some(a=>g.excl.test(a)))));
const tabs=GUIAS.map(g=>({g,ws:owned(g)}));if(!U.guia||!GUIAS.some(g=>g.id===U.guia))U.guia=(tabs.find(t=>t.ws.length)||tabs[0]).g.id;const T=tabs.find(t=>t.g.id===U.guia),G=T.g,ws=T.ws;const f=U.gf||'todas';
const used=new Set();let num=0;const starS=n=>n?`<span class="gst" aria-label="${n} de 3 estrelas">${'★'.repeat(n)}<i>${'★'.repeat(3-n)}</i></span>`:'<span class="gst new">nova</span>';
const stt=w=>{const p=S.prog[w.id];if(!p)return'';return p.read>=w.n?' · lido':` · ${pct(w)}%`};
const itemsAll=G.eras.flatMap(e=>e.it);const mOf=it=>ws.filter(w=>it.m.test(w.t)||(w.col&&w.col!==G.col&&it.m.test(w.col)));
const nOwn=itemsAll.filter(it=>mOf(it).length).length,nEss=itemsAll.filter(it=>it.st===3).length;
const eraH=G.eras.map(e=>{const its=e.it.map(it=>{num++;const m=mOf(it);m.forEach(w=>used.add(w.id));const show=f==='todas'||(f==='ess'&&it.st===3)||(f==='tenho'&&m.length);if(!show)return'';
 const done=m.length&&m.every(w=>{const p=S.prog[w.id];return p&&p.read>=w.n});
 return`<li class="gi${m.length?' own':''}${done?' done':''}"><span class="gn">${done?'✓':num}</span><div class="gb"><div class="gh"><b>${esc(it.t)}</b><span class="small">${esc(it.y)}</span>${starS(it.st)}</div><p>${esc(it.d)}</p>
 ${m.length?`<div class="gw">${m.slice(0,6).map(w=>`<button data-act="open" data-id="${w.id}"><span class="gcv" style="${(()=>{const u=w.vols?volCover(w,w.vols[0].v):null;return u?`background-image:url('${bxUrl(u)}')`:'background:'+serColor(w)})()}"></span>${esc(w.t)}<small>${w.n} ${w.n===1?'edição':'edições'}${stt(w)}</small></button>`).join('')}${m.length>6?`<span class="small">+${m.length-6}</span>`:''}</div>`:'<span class="gno">Não está na sua pasta</span>'}</div></li>`}).join('');
 return its?`<section class="gera"><h3>${esc(e.n)}</h3><p class="small">${esc(e.d)}</p><ol>${its}</ol></section>`:''}).join('');
const extra=ws.filter(w=>!used.has(w.id));
const art=ws.map(w=>w.vols?volCover(w,w.vols[0].v):null).filter(Boolean).slice(0,5);
$('main').innerHTML=`<div class="hd" style="margin-bottom:14px"><h1 style="font-size:clamp(34px,4.6vw,48px)">Guia de leitura</h1><span class="small">por onde começar e o que vale a pena ler</span></div>
<div class="seg" style="margin-bottom:14px">${tabs.map(t=>`<button data-act="gtab" data-v="${t.g.id}" class="${t.g.id===G.id?'on':''}">${esc(t.g.nome||t.g.col)}</button>`).join('')}</div>
<section class="ghero" style="--c:${G.cor}"><div class="ga">${art.map(u=>`<i style="background-image:url('${bxUrl(u)}')"></i>`).join('')}</div><div class="gt"><h2>${esc(G.nome||G.col)}</h2><p>${esc(G.sub)}</p>
<div class="gnums"><span><b>${itemsAll.length}</b>no guia</span><span><b>${nEss}</b>essenciais</span><span><b>${nOwn}</b>você tem</span><span><b>${ws.length}</b>títulos na pasta</span></div></div></section>
<section class="card gstart"><h2 class="cap">Por onde começar</h2><ol>${G.comece.map(c=>`<li>${esc(c)}</li>`).join('')}</ol></section>
<div class="gfil"><div class="seg">${[['todas','Ordem completa'],['ess','Só essenciais ★★★'],['tenho','Só o que eu tenho']].map(([k,l])=>`<button data-act="gf" data-v="${k}" class="${f===k?'on':''}">${l}</button>`).join('')}</div><span class="small">★★★ essencial · ★★ muito bom · ★ para fãs</span></div>
${eraH||'<p class="small">Nada com esse filtro.</p>'}
${extra.length?`<section class="card"><h2 class="cap">Também na sua pasta</h2><p class="small">Títulos que não entraram no guia. Leia quando quiser, depois da fase em que eles se passam.</p><div class="gw">${extra.map(w=>`<button data-act="open" data-id="${w.id}"><span class="gcv" style="${(()=>{const u=w.vols?volCover(w,w.vols[0].v):null;return u?`background-image:url('${bxUrl(u)}')`:'background:'+serColor(w)})()}"></span>${esc(w.t)}<small>${w.n} ${w.n===1?'edição':'edições'}${stt(w)}</small></button>`).join('')}</div></section>`:''}
<p class="small" style="margin-top:10px">As estrelas são uma curadoria a partir de guias de leitura e da recepção das críticas. A ordem segue a publicação.</p>`;
if(online())queueCovers(ws.map(w=>w.vols&&w.vols[0]).filter(Boolean),1)}

function render(){const v=(location.hash.slice(1)||'dashboard');document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav===v));
if(v==='biblioteca')lib();else if(v==='notas')notas();else if(v==='guia')guia();else if(v==='recap')recap();else if(v==='config')config();else dash();offl();roboBar();if(U.rd)reader()}
/* Progresso do robô conversor (roda no GitHub; aqui só acompanha). O endereço é o mesmo do script da conta Google. */
const ROBO_URL='https://script.google.com/macros/s/AKfycbylroX6lxjeKrQaCe3yTaoZcPr1XDkVJXVjgT_HfHy--STp0yx9rdLDcMHmYuiKfltLVQ/exec';
let ROBO=null,roboT=0,roboBusy=false;
async function roboFetch(force){if(roboBusy||(!force&&Date.now()-roboT<25000))return;roboBusy=true;try{const j=await fetch(ROBO_URL,{cache:'no-store'}).then(r=>r.json());ROBO=j&&j.prog||null;roboT=Date.now();roboBar();const p=ROBO;if(p&&p.estado==='fim'&&p.convertidos>0&&p.atualizado*1000>(S.cfg.scanned||0)&&online()&&!U.scan&&!U.rd&&S.cfg.rootId){S.cfg.scanned=Date.now();saveLocal();scan()}}catch(e){}finally{roboBusy=false}}
function roboBar(){const v=(location.hash.slice(1)||'dashboard');const show=v==='config'&&U.ctab==='drive';let el=document.getElementById('robo');if(!show){if(el)el.remove();return}
 if(Date.now()-roboT>25000)roboFetch();const p=ROBO;if(!p){if(el)el.remove();return}
 const now=Date.now()/1000,age=now-(p.atualizado||0),fases=p.fases||[],f=fases[fases.length-1]||{};
 const live=(p.estado==='rodando'&&age<1200)||(p.estado==='continua'&&age<900);
 const pct=f.bytes?Math.min(1,(f.bytesFeitos||0)/f.bytes):0;
 const ago=s=>s<90?'agora há pouco':s<3600?`há ${Math.round(s/60)} min`:s<86400?`há ${Math.round(s/3600)} h`:`há ${Math.round(s/86400)} dias`;
 let eta='';if(live&&f.bytesFeitos>0&&p.inicio){const el2=now-p.inicio;const r=(f.bytes-f.bytesFeitos)*el2/f.bytesFeitos/60;eta=r<1?' · falta menos de 1 min':r<60?` · faltam ~${Math.round(r)} min`:` · faltam ~${Math.floor(r/60)} h ${Math.round(r%60)} min`}
 const html=live?`<div class="rb-h"><b>Robô convertendo ${esc(f.nome||'')}</b><span>${(pct*100).toFixed(0)}%</span></div><div class="rb-bar"><i style="width:${(pct*100).toFixed(1)}%"></i></div><div class="small">${f.feitos||0} de ${f.total||0} arquivos${p.atual?' · agora: '+esc(p.atual):''}${eta}${p.estado==='continua'?' · trocando de rodada, continua sozinho':''}</div>`
  :`<div class="rb-h"><b>Robô conversor · ${p.estado==='fim'&&!(fases.some(x=>x.total>x.feitos))?'em dia, aguardando arquivos novos':'parado'}</b><span class="small">última verificação ${ago(age)}</span></div><div class="small">${p.convertidos||0} convertidos${p.mantidos?` · ${p.mantidos} mantidos como PDF`:''}${p.erros?` · ${p.erros} com erro`:''} · confere o Drive a cada 3 horas${p.bloqueado?`<br>HQs esperando os mangás ficarem 100%: ${esc(p.bloqueado)}`:''}</div>`;
 if(!el){el=document.createElement('div');el.id='robo';el.className='card robo'}const main=$('main');if(el.parentNode!==main||main.firstChild!==el)main.prepend(el);el.innerHTML=html;el.classList.toggle('live',live)}
setInterval(()=>{if(document.visibilityState==='visible')roboFetch()},30000);

/* Animação ao abrir: o volume sai da estante como se fosse pego na mão e fica na tela enquanto carrega.
   Quando o volume está pronto, a capa abre mostrando as páginas de verdade e vira o leitor. Não mexe no carregamento. */
async function docPages(doc,from,n){const out=[];try{for(let i=0;i<n&&from+i<=doc.numPages;i++){const pg=await doc.getPage(from+i);const v1=pg.getViewport({scale:1});const vp=pg.getViewport({scale:560/v1.height});const c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;out.push(c.toDataURL('image/jpeg',.82))}}catch(e){}return out}
function bookFx(el,w,v){if(matchMedia('(prefers-reduced-motion: reduce)').matches||(S.set.leitura||{}).anim===false)return;
const old=$('bfx');if(old)old.remove();const src=(el&&(el.querySelector('.cv')||el.closest('.cv')))||null;const r0=src?src.getBoundingClientRect():null;
const img=volCover(w,w.k==='livro'?undefined:v);const ar=r0&&r0.width>0?Math.min(1.6,Math.max(1.3,r0.height/r0.width)):1.45;
const H=Math.min(innerHeight*.72,(innerWidth*.42)*ar),Wd=H/ar;const cx=innerWidth/2-Wd/2,cy=Math.max(10,innerHeight/2-H/2-18);const bg=u=>`background-image:url('${bxUrl(u)}')`;
const fx=document.createElement('div');fx.id='bfx';
fx.innerHTML=`<div class="bk" style="width:${Wd}px;height:${H}px;left:${cx}px;top:${cy}px;--c:${serColor(w)}"><div class="bk-in"><div class="bk-base"><div class="pgR"></div></div>
<div class="bk-cv"><div class="f"${img?` style="${bg(img)}"`:''}><span>${img?'':esc(w.t)}</span></div><div class="b"></div></div></div></div>
<p class="bk-msg">Abrindo ${esc(w.t)}${w.k!=='livro'?' · '+unit(w)+' '+v:''}</p>`;
document.body.appendChild(fx);const bk=fx.querySelector('.bk'),inn=fx.querySelector('.bk-in'),cv=fx.querySelector('.bk-cv'),pgR=fx.querySelector('.pgR');const t0=Date.now();
fx.animate([{background:'rgba(8,5,5,.55)'},{background:'rgba(8,5,5,.93)'}],{duration:420,fill:'forwards'});
let arrived=!r0;
if(r0&&r0.width){const sx=r0.width/Wd,sy=r0.height/H,dx=r0.left-cx,dy=r0.top-cy;
 bk.animate([{transform:`translate(${dx}px,${dy}px) scale(${sx},${sy})`},{transform:`translate(${dx}px,${dy-16}px) scale(${sx*1.1},${sy*1.1}) rotateX(12deg) rotateZ(-3deg)`,offset:.3},{transform:'translate(0,0) scale(1) rotateX(0) rotateZ(0)'}],{duration:340,easing:'cubic-bezier(.25,.8,.25,1)'}).onfinish=()=>{arrived=true}}
// enquanto carrega: o volume fica "na mão", balançando de leve
let float=null;setTimeout(()=>{float=inn.animate([{transform:'translateY(0) rotateY(0deg) rotateZ(0deg)'},{transform:'translateY(-7px) rotateY(-7deg) rotateZ(.6deg)'},{transform:'translateY(0) rotateY(0deg) rotateZ(0deg)'}],{duration:2600,iterations:Infinity,easing:'ease-in-out'})},r0?340:0);
const msg=fx.querySelector('.bk-msg');const o=U.rd;let ending=false;
const out=()=>fx.animate([{opacity:1},{opacity:0}],{duration:180,fill:'forwards'}).onfinish=()=>fx.remove();
const finish=async ok=>{ending=true;clearInterval(tick);let ps=[];const two=o&&(o.shown!=null?o.shown>1:spreadOn());if(ok&&U.rd===o&&o&&o.doc)ps=await docPages(o.doc,o.pg||1,two?2:1);else if(ok&&o&&o.prevUrl)ps=[o.prevUrl];
 if(!ps.length){out();return}
 const rtl=o.mode==='rtl';pgR.style.backgroundImage=`url('${ps[rtl&&ps[1]?1:0]}')`;if(ps[1])cv.querySelector('.b').style.backgroundImage=`url('${ps[rtl?0:1]}')`;
 if(float)float.cancel();
 bk.animate([{transform:'translateX(0)'},{transform:`translateX(${Wd/2}px)`}],{duration:300,easing:'cubic-bezier(.3,.7,.2,1)',fill:'forwards'});
 cv.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-178deg)'}],{duration:320,easing:'cubic-bezier(.35,.6,.25,1)',fill:'forwards'}).onfinish=()=>{
  const sc=two?Math.min(innerWidth/(Wd*2),innerHeight/H):Math.min(innerWidth/Wd,innerHeight/H);bk.animate([{transform:`translateX(${Wd/2}px)`},{transform:`translateX(${two?Wd/2*sc:0}px) translateY(${innerHeight/2-cy-H/2}px) scale(${sc})`}],{duration:220,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
  fx.animate([{opacity:1},{opacity:1,offset:.4},{opacity:0}],{duration:260,fill:'forwards'}).onfinish=()=>fx.remove()}};
const tick=setInterval(()=>{if(ending)return;const l=$('rload');const txt=l?l.textContent:'';if(l&&/%|MB/.test(txt))msg.textContent=txt;
 const err=l&&/não|Não|erro|Erro|Sem internet|expir/.test(txt);if(U.rd!==o||err){finish(false);return}const ready=!l||(o&&o.prevUrl);if(ready&&Date.now()-t0<500&&o&&o.view){ending=true;clearInterval(tick);out();return}/* página já guardada: só some o efeito */if(ready&&arrived&&Date.now()-t0>350)finish(true)},50)}
document.addEventListener('pointerdown',e=>{if(!U.sheet)return;const sh=$('rsheet');if(!sh||sh.hidden){U.sheet=false;return}if(sh.contains(e.target)||e.target.closest('[data-act=rsheet]'))return;sh.hidden=true;U.sheet=false;U.shClosed=Date.now()},true);
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act,id=t.dataset.id,v=t.dataset.v;
if(a==='star'){S.rate[id]=+t.dataset.n;save();render()}
else if(a==='pt'){U.pt=v;render()}else if(a==='psel'){U.psel=id;U.pt='atual';render()}
else if(a==='kind'){U.kind=v;render()}else if(a==='gen'){U.gen=v;render()}
else if(a==='ltab'){U.ltab=v;U.coll=null;render()}
else if(a==='coll'){U.coll=v;U.series=null;if(location.hash!=='#biblioteca')location.hash='biblioteca';else render();scrollTo(0,0)}
else if(a==='cback'){U.coll=null;render();scrollTo(0,0)}
else if(a==='golib'){U.ltab=v;U.coll=null;U.series=null;if(location.hash!=='#biblioteca')location.hash='biblioteca';else render();scrollTo(0,0)}
else if(a==='bximg'){U.cvid='__bx:'+v;$('cvf').click()}
else if(a==='bximg0'){if(S.bxImg)delete S.bxImg[v];save();render()}
else if(a==='covretry'){U.covFail={};U.covErr={};wantFileCovers();toast('Tentando gerar as capas de novo…');render()}
else if(a==='vswap'){const o=S.ovr[id]=S.ovr[id]||{};const l=new Set(o.vpdf||[]);const n=+v;l.has(n)?l.delete(n):l.add(n);o.vpdf=[...l];save();const ww=W(id);if(ww&&ww.vols){const fv=ww.vols.find(x=>x.v===n);if(fv)queueCovers([fv],1)}render()}
else if(a==='gtab'){U.guia=v;render();scrollTo(0,0)}else if(a==='gf'){U.gf=v;render()}
else if(a==='fav'){if(S.fav[id])delete S.fav[id];else S.fav[id]=1;save();render()}
else if(a==='pst'){U.pst=v||'';render()}
else if(a==='stcyc'){const w=W(id);const o=S.ovr[id]=S.ovr[id]||{};const cur=pubSt(w);o.st=cur==='andamento'?'completo':cur==='completo'?'andamento':'andamento';save();render();toast('Status: '+stLbl[o.st])}
else if(a==='rview'){const o=U.rd;const w=W(o.id);const ov=S.ovr[w.id]=S.ovr[w.id]||{};if(v==='cascata'){if(!isWeb(o.mode))ov.modoPag=o.mode;ov.modo='web'}else{if(isWeb(o.mode))ov.modo=ov.modoPag||(w.k==='manga'?'rtl':'ltr');L().dupla=v==='dupla'?'sempre':'nunca'}o.mode=ov.modo||o.mode;o.zoom=1;saveLocal();buildReader()}
else if(a==='rdir'){const o=U.rd;if(isWeb(o.mode))return;const w=W(o.id);const ov=S.ovr[w.id]=S.ovr[w.id]||{};ov.modo=o.mode==='rtl'?'ltr':'rtl';o.mode=ov.modo;saveLocal();buildReader()}
else if(a==='rfit'){const seq=['tela','altura','largura','original'];const i=seq.indexOf(L().escala);L().escala=seq[(i+1)%seq.length];saveLocal();const o=U.rd;t.textContent=FITL[L().escala];const sc=$('rsc');if(sc)sc.value=L().escala;drawPages();toast('Ajuste: '+FITL[L().escala])}
else if(a==='logdel'){const i=+t.dataset.i;if(S.log[i]){S.log.splice(i,1);save();render();toast('Registro apagado.')}}
else if(a==='notedel'){delete S.rate[id];delete S.notes[id];save();render();toast('Nota apagada.')}
else if(a==='resetm')resetModal();else if(a==='cleanm')cleanModal();
else if(a==='lview'){U.lview=v;S.lview=v;save();render()}
else if(a==='face'){U.face=v;S.face=v;S.faceV=2;save();render()}
else if(a==='open'){{const ww=W(id);U.coll=ww&&ww.k==='hq'&&ww.src==='drive'&&WORKS.filter(x=>x.k==='hq'&&x.src==='drive'&&topOf(x)===topOf(ww)).length>1?topOf(ww):null}U.series=id;U.svol=null;U.more=24;if(location.hash!=='#biblioteca')location.hash='biblioteca';else render();scrollTo(0,0)}
else if(a==='back'){U.series=null;U.svol=null;render()}
else if(a==='svol'){U.svol=v||null;U.more=999;render();scrollTo(0,0)}
else if(a==='cont'){immersive(true);const w=W(id);if(w.src==='kindle'){U.series=id;location.hash==='#biblioteca'?render():location.hash='biblioteca'}else{ensureTok();const p=S.prog[id];U.rmode=modeFor(w);U.rd=w.k==='livro'?{id,v:1,pg:Math.max(1,p.pg||1)}:{id,v:p.v,pg:Math.max(1,p.pg||Math.round(p.p/100*w.pp))};reader();bookFx(t,w,U.rd.v)}}
else if(a==='read'){immersive(true);const w=W(id);const p=S.prog[id];const vv=+v;ensureTok();U.rmode=modeFor(w);U.rd=w.k==='livro'?{id,v:1,pg:Math.max(1,(p&&p.pg)||1)}:{id,v:vv,pg:p&&p.v===vv?Math.max(1,p.pg||Math.round(p.p/100*w.pp)):1};const r=$('reader');r.dataset.mode='';reader();bookFx(t,w,U.rd.v)}
else if(a==='rclose'){U.rd=null;reader();render();setTimeout(warmReading,2500)}
else if(a==='rmode'){U.rmode=v;$('reader').dataset.mode='';reader()}
else if(a==='rz'){const step=rstep();const fwd=(U.rmode==='rtl'||U.rmode==='manga')?v==='l':v==='r';go(U.rd.pg+(fwd?step:-step))}
else if(a==='dl'){ensureTok();dl(id,+v);if(U.rd&&U.rd.doc)updateBars()}
else if(a==='dl10'){ensureTok();const w=W(id);const p=S.prog[id];let n=0;for(const i of vlist(w)){if(n>=10)break;if(p&&i<p.v)continue;const k=vkey(w,i);if(k&&!S.dl[k]&&U.loading[k]==null){dl(id,i);n++}}if(!n)toast('Nada novo para baixar.')}
else if(a==='rzoom'){const o=U.rd;if(o&&o.view){const vw=o.view;const z=+v===0?1:Math.round((vw.z+(+v)*.5)*2)/2;zoomAt(o,z,vw.VW/2,vw.VH/2)}}
else if(a==='reset'){if(U.resetAsk!==id){U.resetAsk=id;render();clearTimeout(U.resetT);U.resetT=setTimeout(()=>{U.resetAsk=null;render()},4000);return}U.resetAsk=null;const w=W(id);delete S.prog[id];if(w)S.log=(S.log||[]).filter(l=>!String(l.t).startsWith(w.t));save();render();toast('Leitura zerada. É como se você nunca tivesse aberto.')}
else if(a==='capsrc'){const o=S.ovr[id]=S.ovr[id]||{};o.capa=v;const w=W(id);save();if(v==='site'&&w&&!w.vcov){U.vcTry[id]=0;w.mdAt=0}if(v==='arquivo'&&w&&w.vols&&!online())toast('Conecte o Drive para gerar as capas a partir dos PDFs.');render()}
else if(a==='more'){U.more=999;render()}
else if(a==='tdel'){S.tbr.splice(+t.dataset.i,1);save();render()}
else if(a==='kindle')kindleModal();
else if(a==='go'){location.hash=v;if(U.rd){U.rd=null;reader()}}
else if(a==='lookup')lookup();
else if(a==='mic')micToggle();
else if(a==='cvr'){U.cvid=id;$('cvf').click()}
else if(a==='bnr'){U.cvid='__banner';$('cvf').click()}
else if(a==='bnr0'){delete S.banner;save();render()}
else if(a==='mclose')$('modal').classList.remove('show');
else if(a==='fin'){const w=W(id);S.prog[id]={pg:w.pp};S.log.push({t:w.t,pp:w.pp,d:today(),k:'livro',r:S.rate[id]||0});save();render()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('modal').classList.remove('show');if(U.rd){U.rd=null;reader();render()}}
if(U.rd&&U.rd.doc)pdfKey(e);else if(U.rd&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){const step=rstep();const fwd=(U.rmode==='rtl'||U.rmode==='manga')?e.key==='ArrowLeft':e.key==='ArrowRight';go(U.rd.pg+(fwd?step:-step))}
if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=button][data-act]')){e.preventDefault();e.target.click()}});
$('modal').addEventListener('click',e=>{if(e.target.id==='modal')$('modal').classList.remove('show')});
addEventListener('hashchange',()=>{if(location.hash!=='#biblioteca'){U.series=null;U.coll=null}render();scrollTo(0,0)});
const cvf=document.createElement('input');cvf.type='file';cvf.accept='image/*';cvf.id='cvf';cvf.hidden=true;document.body.append(cvf);
cvf.onchange=()=>{const f=cvf.files[0];if(!f)return;const img=new Image();const u=URL.createObjectURL(f);img.onload=()=>{const BX=String(U.cvid).startsWith('__bx:');const B=U.cvid==='__banner'||BX;const CW=BX?1100:B?1600:320,CH=BX?440:B?Math.round(1600*Math.min(.35,img.height/img.width)):480;const c=document.createElement('canvas');c.width=CW;c.height=CH;const x=c.getContext('2d');const sc=Math.max(CW/img.width,CH/img.height);const w=img.width*sc,h=img.height*sc;x.drawImage(img,(CW-w)/2,(CH-h)/2,w,h);const d=c.toDataURL('image/jpeg',BX?.8:.85);if(BX){S.bxImg=S.bxImg||{};S.bxImg[U.cvid.slice(5)]=d}else if(B)S.banner=d;else S.covers[U.cvid]=d;URL.revokeObjectURL(u);cvf.value='';save();render()};img.src=u};
let listening=false;
function micToggle(){if(!dict)return;if(listening){dict.stop().catch(()=>{});return}$('kv').value='';dict.start().catch(e=>{$('ks').textContent=e&&e.code==='not_granted'?'Microfone não autorizado. Pode digitar.':'Não deu para usar o microfone agora.'})}
/* ===== versão hospedada: Drive, PDF, offline, sincronização, metadados ===== */
const SCOPES='https://www.googleapis.com/auth/drive.readonly https://www.googleapis.com/auth/drive.appdata';
S.cfg=S.cfg||{};S.cfg.clientId=S.cfg.clientId||'691017462583-qt85ldlka7fm70edicm5s7rb17o40o2h.apps.googleusercontent.com';S.lib=S.lib||[];S.ovr=S.ovr||{};Object.keys(S.dl||{}).forEach(k=>{if(/^[a-z]{2}-\d+$/.test(k))delete S.dl[k]});
/* Volumes lidos: guarda quais foram terminados (antes era só "até qual", e abrir o 10 marcava 1–9 como lidos) */
function doneSet(w){const p=S.prog[w.id];if(!p)return new Set();if(!Array.isArray(p.done)){const pre=w.t+' '+unit(w)+' ';p.done=[...new Set((S.log||[]).filter(l=>String(l.t).startsWith(pre)).map(l=>+String(l.t).slice(pre.length)).filter(n=>n>0))];p.read=p.done.length}return new Set(p.done)}
function markDone(w,v){const p=S.prog[w.id];if(!p)return;doneSet(w);if(!p.done.includes(v))p.done.push(v);p.read=p.done.length}
function rebuildWorks(){GR=null;(S.lib||[]).forEach(w=>{if(w.k0==null)w.k0=w.k;const o=(S.ovr||{})[w.id]||{};const k=o.k||w.k0;w.web=k==='webtoon'||(!o.k&&w.web0);w.k=k==='webtoon'?'manga':k});WORKS=[...(S.lib.length?S.lib:BASE),...S.extra];WORKS.forEach(w=>{if(S.prog[w.id]&&w.k!=='livro')doneSet(w)})}
(S.lib||[]).forEach(w=>{if(w.mdV!==6){delete w.mdId;delete w.kId;delete w.vcov;delete w.vm;delete w.mdMax;delete w.mdAt;w.mdV=6}});rebuildWorks();setTimeout(()=>{try{mdAll()}catch(e){}},1500);
const vkey=(w,v)=>w.vols?(w.vols.find(x=>x.v===v)||{}).id:null;
const vlist=w=>w.vols?w.vols.map(x=>x.v):Array.from({length:w.n||1},(_,i)=>i+1);
function toast(msg){let t=$('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.append(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3800)}
/* IndexedDB para PDFs baixados */
const idb=(()=>{let dbp;const open=()=>dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open('estante',2);r.onupgradeneeded=()=>{['pdf','cov'].forEach(n=>{if(!r.result.objectStoreNames.contains(n))r.result.createObjectStore(n)})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
const tx=async(st,m,f)=>{const db=await open();return new Promise((res,rej)=>{const t=db.transaction(st,m);const q=f(t.objectStore(st));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)})};
return{get:(st,k)=>tx(st,'readonly',s=>s.get(k)),put:(st,k,v)=>tx(st,'readwrite',s=>s.put(v,k)),del:(st,k)=>tx(st,'readwrite',s=>s.delete(k)),clear:st=>tx(st,'readwrite',s=>s.clear()),all:async st=>{const ks=await tx(st,'readonly',s=>s.getAllKeys());const vs=await tx(st,'readonly',s=>s.getAll());return ks.map((k,i)=>[k,vs[i]])}}})();
U.cov={};U.covFail={};idb.all('cov').then(a=>{a.forEach(([k,v])=>U.cov[k]=v);if(a.length)render()}).catch(()=>{});
/* Login Google */
let tok=null,tokExp=0;
const gisReady=()=>new Promise((r,j)=>{let n=0;const t=()=>window.google&&google.accounts&&google.accounts.oauth2?r():(++n>75?j(new Error('gis')):setTimeout(t,200));t()});
async function token(){if(tok&&Date.now()<tokExp-60000)return tok;if(!S.cfg.clientId){location.hash='config';throw new Error('Configure o Client ID primeiro.')}
await gisReady();return new Promise((res,rej)=>{const tc=google.accounts.oauth2.initTokenClient({client_id:S.cfg.clientId,scope:SCOPES,
callback:r=>{if(r.error){rej(new Error(r.error));return}const first=!U.logged;tok=r.access_token;tokExp=Date.now()+(+r.expires_in||3600)*1000;S.cfg.ok=1;saveLocal();tokSave();res(tok);if(first)afterLogin()},
error_callback:e=>rej(new Error(e&&e.type==='popup_closed'?'Login cancelado.':'Não foi possível entrar no Google.'))});tc.requestAccessToken({prompt:S.cfg.ok?'':'consent'})})}
const online=()=>tok&&Date.now()<tokExp-60000;
/* O acesso do Google vale 1 hora: guardo neste aparelho para não pedir de novo a cada vez que o app abre */
function tokSave(){try{localStorage.setItem('estante-tok',JSON.stringify({t:tok,e:tokExp}))}catch(e){}}
function tokLoad(){try{const j=JSON.parse(localStorage.getItem('estante-tok')||'null');if(j&&j.t&&j.e>Date.now()+90000){tok=j.t;tokExp=j.e;return true}}catch(e){}return false}
/* Depois de conectar: sincroniza progresso e capas; só relê o Drive inteiro se a última leitura tiver mais de 12 horas */
function afterLogin(){if(U.logged)return;U.logged=1;setTimeout(bxaRun,6000);syncPull().then(()=>{applyTheme();render();setTimeout(warmReading,4000);setTimeout(()=>roboFetch(true),2500);packPull().finally(wantFileCovers);if(S.cfg.rootId&&(!S.cfg.scanned||Date.now()-S.cfg.scanned>12*3600000||(S.lib||[]).some(w=>w.src==='drive'&&w.top==null)))scan()})}
async function gd(path,opt={},retry){const t=await token();const r=await fetch((path.startsWith('http')?'':'https://www.googleapis.com/drive/v3/')+path,{...opt,headers:{Authorization:'Bearer '+t,...(opt.headers||{})}});
if(r.status===401&&!retry){tok=null;return gd(path,opt,1)}if(!r.ok)throw new Error('Drive respondeu '+r.status);return r}
async function listQ(q,extra=''){let out=[],pt='';do{const r=await gd(`files?q=${encodeURIComponent(q)}&fields=nextPageToken,files(id,name,mimeType,size,modifiedTime)&pageSize=1000&orderBy=name${extra}${pt?'&pageToken='+pt:''}`);const j=await r.json();out=out.concat(j.files||[]);pt=j.nextPageToken}while(pt);return out}
const FOLDER='application/vnd.google-apps.folder';
/* Escaneamento das pastas */
const kindOf=n=>{n=n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');return/webtoon|manhwa/.test(n)?'webtoon':/mang/.test(n)?'manga':/\bhq|quadrinh|comic|gibi|graphic/.test(n)?'hq':/livro|book|ebook/.test(n)?'livro':null};
const serKey=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\b(zips?|pdfs?|rar|cbz|parte?|pt|vol(ume)?s?|cap(itulos)?|\d+)\b/g,' ').replace(/[^a-z]+/g,' ').trim();
function mergeSeries(lib){const out=[],by={};lib.forEach(w=>{if(!w.vols||!w.cap){out.push(w);return}const k=serKey(w.t);w.t=w.t.replace(/\s*\b(zips?|pdfs?)\b\s*/gi,' ').replace(/\s+\d+\s*$/,'').trim()||w.t;
if(!by[k]){by[k]=w;out.push(w);return}const m=by[k];const have=new Set(m.vols.map(x=>x.v));w.vols.forEach(x=>{if(!have.has(x.v)){m.vols.push(x);have.add(x.v)}});m.vols.sort((a,b)=>a.v-b.v);m.n=m.vols.length});return out}
const natCmp=(a,b)=>String(a).localeCompare(String(b),'pt',{numeric:true,sensitivity:'base'});
const clean=n=>n.replace(/\.(pdf|cbr|cbz|cb7|rar|zip)$/i,'').replace(/\.(cbr|cbz)$/i,'').replace(/\s*\((?:[^()]*(?:club|scans?|digital|empire|zone|team|br))\)/ig,'').replace(/^\s*\d{1,3}\s*[-–.]\s+(?=\D)/,'').replace(/[_]+/g,' ').replace(/\s+/g,' ').trim();
const PAL=['#8E1B2E','#4C5560','#C9702A','#5E6B4E','#2F5D50','#2C2B3A','#8A3C5C','#6B3F2A','#A8742F','#3B3F46','#2D5C7A','#7A4A2C'];
const colorFor=s=>PAL[[...s].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7)%PAL.length];
const volNum=(name,i)=>{const n=clean(name);const m=n.match(/(?:vol(?:ume)?|v|#|ed(?:i[cç][aã]o)?|n[ºo°]?|cap(?:[ií]tulo)?)\.?\s*(\d+(?:\.\d+)?)/i)||n.match(/(\d+(?:\.\d+)?)(?!.*\d)/);return m?parseFloat(m[1]):i+1};
/* Números repetidos: se quase nenhum arquivo tem número, numera na ordem; se só alguns repetem (ex.: "Volume 26 - Arco do Inferno" além do "Volume 26"), o volume normal fica com o número e o especial vai para o fim */
function fixVolNums(vols){const u=new Set(vols.map(x=>x.v));if(u.size===vols.length)return vols;if(u.size<vols.length*.6)return vols.map((x,i)=>({...x,v:i+1}));
 const sub=x=>/(?:vol(?:ume)?\.?|cap(?:[íi]tulo)?\.?)\s*\d+\s*[-–:]\s*\S/i.test(x.name||'');const reg=vols.filter(x=>!sub(x)),sp=vols.filter(sub);
 /* volumes especiais (com nome) vão para depois dos normais, na ordem em que vieram */
 if(sp.length&&new Set(reg.map(x=>x.v)).size===reg.length){let mx=Math.max(0,...reg.map(x=>x.v));sp.sort((a,b)=>(a.v-b.v)||natCmp(a.name,b.name)).forEach(x=>{if(reg.some(r=>r.v===x.v)||x.v<=mx)x.v=++mx;else mx=Math.max(mx,x.v)});return vols}
 const by={};vols.forEach(x=>(by[x.v]=by[x.v]||[]).push(x));let mx=Math.max(...vols.map(x=>x.v));const extra=[];Object.values(by).forEach(g=>{if(g.length<2)return;g.slice(1).forEach(x=>extra.push(x))});extra.sort((a,b)=>natCmp(a.name,b.name)).forEach(x=>{x.v=++mx});return vols}
async function scan(){if(!S.cfg.rootId){toast('Escolha a pasta da biblioteca primeiro.');return}
U.scan='Lendo pastas…';render();try{const old=Object.fromEntries(S.lib.map(w=>[w.id,w]));const lib=[];
const top=await listQ(`'${S.cfg.rootId}' in parents and trashed=false`);try{const rr=await gd(`files/${S.cfg.rootId}?fields=name`);const rj=await rr.json();if(rj.name)S.cfg.rootName=rj.name}catch(e){}
const ARCX=/\.(cbr|cbz|rar)$/i;const addSeries=async(f,k,col,depth=0,top,par,anc=[])=>{const all=await listQ(`'${f.id}' in parents and trashed=false`);const subs=all.filter(x=>x.mimeType===FOLDER);let fs=all.filter(x=>x.mimeType==='application/pdf'||/\.pdf$/i.test(x.name)).map(x=>({id:x.id,name:x.name,size:+x.size||0}));
all.filter(x=>ARCX.test(x.name)||/x-rar|comicbook|x-cbr|x-cbz/i.test(x.mimeType)).forEach(x=>fs.push({id:x.id,name:x.name,size:+x.size||0,arc:1}));
for(const z of all.filter(x=>(/zip/i.test(x.mimeType)||/\.zip$/i.test(x.name))&&!ARCX.test(x.name)&&!/comicbook|x-cbz/i.test(x.mimeType))){U.scan='Lendo o ZIP '+z.name+'…';render();try{const zes=await listZip(z);if(!zes.length)fs.push({id:z.id,name:z.name,size:+z.size||0,arc:1});zes.forEach((e,i)=>fs.push({id:z.id+'#'+e.off,name:e.name,size:e.usize,zip:{fid:z.id,off:e.off,csize:e.csize,method:e.method}}))}catch(err){fs.push({id:z.id,name:z.name,size:+z.size||0,arc:1})}}
fs.sort((a,b)=>baseName(a.name).localeCompare(baseName(b.name),'pt',{numeric:true}));
/* Mangá com uma pasta por volume (Volume 01, Volume 02…) com os capítulos dentro: vira uma série só */
let volMap=false;const VOLRX=/^(vol(ume)?\.?|v\.?|tomo|livro)\s*\d+|^\d{1,3}$/i;
if(k!=='hq'&&k!=='livro'&&!fs.length&&subs.length>=2&&subs.filter(x=>VOLRX.test(clean(x.name).trim())).length>=Math.max(2,subs.length*.7)){volMap=true;
 const ss=subs.slice().sort((a,b)=>natCmp(a.name,b.name));for(const sf of ss){U.scan='Lendo '+f.name+' · '+sf.name+'…';render();const vn=volNum(sf.name,0);
  const it=(await listQ(`'${sf.id}' in parents and trashed=false`)).filter(x=>x.mimeType==='application/pdf'||/\.pdf$/i.test(x.name)||ARCX.test(x.name)||/x-rar|comicbook/i.test(x.mimeType)).sort((a,b)=>natCmp(baseName(a.name),baseName(b.name)));
  it.forEach(x=>fs.push({id:x.id,name:x.name,size:+x.size||0,arc:/\.pdf$/i.test(x.name)||x.mimeType==='application/pdf'?undefined:1,vf:vn}))}subs.length=0}
if(depth<4)for(const sf of subs){U.scan='Lendo '+sf.name+'…';render();await addSeries(sf,kindOf(sf.name)||k,fs.length?(col||null):clean(f.name).replace(/\s*@\S+/g,''),depth+1,top||clean(f.name).replace(/\s*@\S+/g,''),clean(f.name).replace(/\s*@\S+/g,''),[...anc,clean(f.name).replace(/\s*@\S+/g,'')])}if(!fs.length)return;
let vols=fs.map((x,i)=>({v:volNum(baseName(x.name),i),id:x.id,name:clean(baseName(x.name)),fx:((x.name||'').match(/\.(\w+)$/)||['',''])[1].toLowerCase(),size:x.size,zip:x.zip,arc:x.arc,vf:x.vf}));vols=fixVolNums(vols);if(!volMap)vols.sort((a,b)=>a.v-b.v);
const vmF={};if(volMap)vols.forEach(x=>{vmF[String(x.v)]=String(x.vf);delete x.vf});
const o=old['d_'+f.id]||{};vols.forEach(x=>{const ov=(o.vols||[]).find(y=>y.id===x.id);if(ov&&ov.pages)x.pages=ov.pages});
const isCap=volMap||k!=='hq'&&k!=='livro'&&(vols.length>150||vols.slice(0,5).some(x=>/cap[ií]tulo|cap\.?\s*\d|chapter|ch\.?\s*\d/i.test(x.name)));let tt=clean(f.name).replace(/\s*@\S+/g,'');if(/^\(?\d{4}\)?$/.test(tt)&&par)tt=par+' ('+tt.replace(/[()]/g,'')+')';else if(par&&/^(ano|vol(ume)?\.?|parte|livro|temporada|fase|arco)\s*([ivx]+|\d+)$/i.test(tt))tt=par+' – '+tt.replace(/^./,c=>c.toUpperCase());lib.push({...o,...(volMap?{vm:vmF,vmSrc:'pasta',vmEst:null}:o.vmSrc==='pasta'?{vm:null,vmSrc:null}:{}),cap:isCap,id:'d_'+f.id,t:o.tt||tt,top:top||tt,ord:f.name,anc,k:k==='webtoon'?'manga':k,k0:k==='webtoon'?'manga':k,web0:k==='webtoon',n:vols.length,vols,src:'drive',c:o.c||colorFor(f.name),a:o.a||'',g:(o.g&&o.g!==col&&o.g!==o.col&&o.g!=='Sem gênero')?o.g:(k==='hq'?'Super-heróis':'Sem gênero'),col:col||null,pp:o.pp||(k==='hq'?32:k==='livro'?300:190)})};
const addFile=(x,k)=>{const o=old['f_'+x.id]||{};lib.push({...o,id:'f_'+x.id,t:o.tt||clean(x.name),k:k==='webtoon'?'manga':k,k0:k==='webtoon'?'manga':k,web0:k==='webtoon',n:1,vols:[{v:1,id:x.id,name:x.name,size:+x.size||0,pages:o.vols?.[0]?.pages}],src:'drive',c:o.c||colorFor(x.name),a:o.a||'',g:o.g||'Sem gênero',pp:o.pp||(k==='livro'?300:k==='hq'?32:190)})};
/* Lê os mangás primeiro e já mostra; depois HQs e livros. Várias pastas ao mesmo tempo. */
const kOrd=f=>({manga:0,webtoon:1,hq:2,livro:3}[kindOf(f.name)||'manga']??4);top.sort((a,b)=>kOrd(a)-kOrd(b));const done=new Set();const oldLib=S.lib.slice();
const pool=async(items,fn,n=4)=>{let i=0;await Promise.all(Array.from({length:Math.min(n,items.length)},async()=>{while(i<items.length){const x=items[i++];await fn(x)}}))};
for(const f of top){const k=kindOf(f.name);if(f.mimeType===FOLDER){U.scan='Lendo '+f.name+'…';render();
if(k){const ch=await listQ(`'${f.id}' in parents and trashed=false`);ch.filter(c=>c.mimeType==='application/pdf').forEach(c=>addFile(c,k));let nd=0;const fl=ch.filter(c=>c.mimeType===FOLDER);await pool(fl,async c=>{await addSeries(c,k,undefined,0,clean(c.name).replace(/\s*@\S+/g,''));nd++;U.scan=`Lendo ${f.name}… ${nd} de ${fl.length}`;render()})}
else await addSeries(f,'manga');done.add(k||'manga');
 /* mostra já o que foi lido; o resto continua como estava até chegar a vez */
 S.lib=mergeSeries([...lib,...oldLib.filter(w=>w.src==='drive'&&!done.has(w.k0||w.k))]);rebuildWorks();render()}else if(f.mimeType==='application/pdf')addFile(f,'manga')}
S.lib=mergeSeries(lib);S.cfg.scanned=Date.now();S.libAt=Date.now();S.libV=2;rebuildWorks();save();U.scan='';toast(`${lib.length} obras encontradas no Drive.`);render();wantFileCovers();metaAll()}
catch(e){U.scan='';toast('Erro ao ler o Drive: '+e.message);render()}}
/* Pastas para escolher a raiz */
async function folderPicker(parent,trail){const m=$('modal');m.innerHTML='<div class="mbox"><h2 id="mt">Escolher pasta</h2><p class="small">Carregando…</p></div>';m.classList.add('show');
try{const fs=(await listQ(parent==='shared'?`sharedWithMe=true and trashed=false and mimeType='${FOLDER}'`:`'${parent}' in parents and trashed=false and mimeType='${FOLDER}'`));if(parent==='root')fs.unshift({id:'shared',name:'Compartilhadas comigo (de outra pessoa)'});
m.innerHTML=`<div class="mbox"><h2 id="mt">Escolher pasta</h2><p class="small" style="margin:0 0 10px">${trail.map((t,i)=>`<a href="#" data-fp="${i}" style="color:var(--wine)">${esc(t.n)}</a>`).join(' / ')}</p>
<div style="max-height:46vh;overflow:auto;border:1px solid var(--line);border-radius:10px">${fs.map(f=>`<button class="frow" data-fid="${esc(f.id)}" data-fn="${esc(f.name)}">📁 ${esc(f.name)}</button>`).join('')||'<p class="small" style="padding:12px">Sem subpastas.</p>'}</div>
<div style="margin-top:12px"><label class="small" for="fplink">Ou cole o link de uma pasta compartilhada com você</label><div style="display:flex;gap:8px;margin-top:4px"><input id="fplink" placeholder="https://drive.google.com/drive/folders/…" style="flex:1"><button id="fplinkgo">Usar link</button></div><p class="small" id="fperr" aria-live="polite" style="color:var(--wine);margin:4px 0 0"></p></div>
<div class="acts" style="justify-content:space-between;margin-top:14px"><button data-act="mclose">Cancelar</button>${parent==='shared'?'':`<button class="pri" id="fpuse">Usar “${esc(trail[trail.length-1].n)}”</button>`}</div></div>`;
$('fplinkgo').onclick=async()=>{const v=$('fplink').value.trim();const id=(v.match(/folders\/([\w-]{10,})/)||v.match(/[?&]id=([\w-]{10,})/)||v.match(/^([\w-]{20,})$/)||[])[1];if(!id){$('fperr').textContent='Não reconheci esse link. Cole o link da pasta do Drive.';return}
 try{const r=await gd(`files/${id}?fields=name,mimeType`);const j=await r.json();if(!j.name)throw 0;if(j.mimeType!==FOLDER){$('fperr').textContent='Esse link é de um arquivo, não de uma pasta.';return}S.cfg.rootId=id;S.cfg.rootName=j.name;save();m.classList.remove('show');scan()}catch(e){$('fperr').textContent='Não consegui abrir essa pasta. Ela foi compartilhada com esta conta Google?'}};
m.querySelectorAll('.frow').forEach(b=>b.onclick=()=>folderPicker(b.dataset.fid,[...trail,{id:b.dataset.fid,n:b.dataset.fn}]));
m.querySelectorAll('[data-fp]').forEach(a=>a.onclick=e=>{e.preventDefault();const t=trail.slice(0,+a.dataset.fp+1);folderPicker(t[t.length-1].id,t)});
if($('fpuse'))$('fpuse').onclick=()=>{const t=trail[trail.length-1];S.cfg.rootId=t.id;S.cfg.rootName=t.n;save();m.classList.remove('show');scan()}}
catch(e){m.innerHTML=`<div class="mbox"><h2>Não deu para listar</h2><p class="small">${esc(e.message)}</p><button data-act="mclose">Fechar</button></div>`}}
/* Metadados: AniList, Google Books, Open Library */
const GEN={Action:'Ação',Adventure:'Aventura',Fantasy:'Fantasia',Drama:'Drama','Sci-Fi':'Ficção científica',Romance:'Romance',Mystery:'Suspense',Thriller:'Suspense',Horror:'Terror',Comedy:'Comédia','Slice of Life':'Cotidiano',Sports:'Esporte',Psychological:'Psicológico',Supernatural:'Sobrenatural',Mecha:'Mecha',Music:'Música'};
const catPt=c=>{if(!c)return'';const s=c.toLowerCase();return/fantas/.test(s)?'Fantasia':/science fiction|ficção científica|sci-fi/.test(s)?'Ficção científica':/horror|terror/.test(s)?'Terror':/myster|thriller|suspense|crime/.test(s)?'Suspense':/romance/.test(s)?'Romance':/comic|graphic|quadrinh/.test(s)?'HQ':/biograph|history|histor|self-help|business|nonfiction|não ficção/.test(s)?'Não ficção':/fiction|ficção/.test(s)?'Ficção':c.split('/')[0].trim()};
const qt=t=>t.replace(/\b(vol(ume)?|v|ed(ição|icao)?)\.?\s*\d+.*/i,'').trim();
async function aniList(title){const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query:'query($s:String){Media(search:$s,type:MANGA){title{romaji english} volumes chapters status genres coverImage{extraLarge large color} bannerImage staff(perPage:3,sort:RELEVANCE){edges{role node{name{full}}}}}}',variables:{s:qt(title)}})});
const j=await r.json();const m=j.data&&j.data.Media;if(!m)return null;const au=(m.staff.edges.find(e=>/story/i.test(e.role))||m.staff.edges[0]||{}).node;
return{fonte:'AniList',titulo:m.title.english||m.title.romaji,autor:au?au.name.full:'',genero:GEN[m.genres[0]]||m.genres[0]||'',generos:m.genres||[],volumes:m.volumes,capitulos:m.chapters,status:m.status,capa:m.coverImage.extraLarge||m.coverImage.large,cor:m.coverImage.color,banner:m.bannerImage||null}}
async function gBooks(title){const r=await fetch('https://www.googleapis.com/books/v1/volumes?maxResults=8&printType=books&q='+encodeURIComponent('intitle:'+qt(title)));const j=await r.json();const it=(j.items||[]).map(x=>x.volumeInfo);
const b=it.find(v=>v.pageCount&&v.imageLinks)||it.find(v=>v.pageCount)||it[0];if(!b)return null;
return{fonte:'Google Books',titulo:b.title,autor:(b.authors||[])[0]||'',genero:catPt((b.categories||[])[0]),paginas:b.pageCount||null,capa:b.imageLinks?(b.imageLinks.thumbnail||b.imageLinks.smallThumbnail).replace('http:','https:').replace('&edge=curl',''):null}}
async function openLib(title){const r=await fetch('https://openlibrary.org/search.json?limit=5&fields=title,author_name,number_of_pages_median,cover_i,subject&title='+encodeURIComponent(qt(title)));const j=await r.json();const d=(j.docs||[]).find(x=>x.number_of_pages_median)||(j.docs||[])[0];if(!d)return null;
return{fonte:'Open Library',titulo:d.title,autor:(d.author_name||[])[0]||'',genero:catPt((d.subject||[])[0]),paginas:d.number_of_pages_median||null,capa:d.cover_i?`https://covers.openlibrary.org/b/id/${d.cover_i}-L.jpg`:null}}
async function lookupInfo(title,k){const tries=k==='manga'?[aniList,gBooks]:[gBooks,openLib];let best=null;
for(const f of tries){try{const r=await f(title);if(r){best=best?{...r,...Object.fromEntries(Object.entries(best).filter(([,v])=>v))}:r;if(best.capa&&(best.paginas||best.volumes))break}}catch(e){}}
if(best&&!best.paginas&&k!=='livro'){try{const o=k==='manga'?null:await openLib(title);if(o&&o.paginas)best.paginas=o.paginas}catch(e){}}return best}
async function meta(w,force){if(!force&&w.meta)return;const r=await lookupInfo(w.t,w.k);if(!r){w.meta={fonte:'nenhuma',at:Date.now()};return}
if(r.autor&&(!w.a||force))w.a=r.autor;if(r.genero&&(!w.g||w.g==='Sem gênero'||force))w.g=r.genero;if(r.generos&&r.generos.length)w.gs=r.generos;if(r.capa&&!S.covers[w.id])w.cover=r.capa;if(r.banner)w.banner=r.banner;if(r.cor)w.c=r.cor;
if(r.paginas&&w.k==='livro'&&!(w.vols||[]).some(x=>x.pages))w.pp=r.paginas;
w.meta={fonte:r.fonte,volumes:r.volumes||null,capitulos:r.capitulos||null,status:r.status||null,at:Date.now()}}
let metaRun=false;async function metaAll(force){if(metaRun)return;metaRun=true;const ws=S.lib.filter(w=>force||!w.meta);let i=0;
for(const w of ws){i++;U.scan=`Buscando dados ${i}/${ws.length}: ${w.t}`;if(i%3===1)render();try{await meta(w,force)}catch(e){}await new Promise(r=>setTimeout(r,700))}
metaRun=false;U.scan='';rebuildWorks();save();render()}
/* Download para leitura offline */
/* Leitura de PDFs dentro de arquivos ZIP no Drive (sem baixar o ZIP inteiro) */
async function rangeBuf(fid,a,b,onp){const ac=new AbortController();const r=await gd(`files/${fid}?alt=media`,{headers:{Range:`bytes=${a}-${b}`},signal:ac.signal});if(r.status!==206){ac.abort();throw new Error('O Drive não permitiu ler só um pedaço do ZIP.')}
const len=b-a+1;if(!onp||!r.body)return new Uint8Array(await r.arrayBuffer());const rd=r.body.getReader();const out=new Uint8Array(len);let got=0;
for(;;){const{done,value}=await rd.read();if(done)break;out.set(value.subarray(0,Math.min(value.length,len-got)),got);got+=value.length;onp(Math.min(99,Math.round(got/len*100)))}return out}
async function listZip(z){const size=+z.size;if(!size)return[];const tailLen=Math.min(size,65557);const tail=await rangeBuf(z.id,size-tailLen,size-1);const dv=new DataView(tail.buffer);let e=-1;
for(let i=tail.length-22;i>=0;i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}if(e<0)throw new Error('ZIP inválido: '+z.name);
let n=dv.getUint16(e+10,true),cdSize=dv.getUint32(e+12,true),cdOff=dv.getUint32(e+16,true);
if(cdOff===0xFFFFFFFF||n===0xFFFF||cdSize===0xFFFFFFFF){const l=e-20;if(l>=0&&dv.getUint32(l,true)===0x07064b50){const z64=Number(dv.getBigUint64(l+8,true));const rec=await rangeBuf(z.id,z64,z64+55);const d2=new DataView(rec.buffer);n=Number(d2.getBigUint64(32,true));cdSize=Number(d2.getBigUint64(40,true));cdOff=Number(d2.getBigUint64(48,true))}}
const cd=await rangeBuf(z.id,cdOff,cdOff+cdSize-1);const c=new DataView(cd.buffer);const td=new TextDecoder('utf-8');const out=[];let p=0;
while(p+46<=cd.length&&c.getUint32(p,true)===0x02014b50){const method=c.getUint16(p+10,true);let csize=c.getUint32(p+20,true),usize=c.getUint32(p+24,true);const nl=c.getUint16(p+28,true),xl=c.getUint16(p+30,true),cl=c.getUint16(p+32,true);let off=c.getUint32(p+42,true);
const name=td.decode(cd.subarray(p+46,p+46+nl));let x=p+46+nl;const xe=x+xl;while(x+4<=xe){const id=c.getUint16(x,true),sz=c.getUint16(x+2,true);if(id===1){let q=x+4;if(usize===0xFFFFFFFF){usize=Number(c.getBigUint64(q,true));q+=8}if(csize===0xFFFFFFFF){csize=Number(c.getBigUint64(q,true));q+=8}if(off===0xFFFFFFFF){off=Number(c.getBigUint64(q,true))}}x+=4+sz}
if(/\.pdf$/i.test(name)&&!/(^|\/)__MACOSX\//.test(name)&&(method===0||method===8))out.push({name,method,csize,usize,off});p=xe+cl}return out}
async function zipEntry(vol,onp){const z=vol.zip;const h=await rangeBuf(z.fid,z.off,z.off+29);const hv=new DataView(h.buffer);const start=z.off+30+hv.getUint16(26,true)+hv.getUint16(28,true);
const raw=await rangeBuf(z.fid,start,start+z.csize-1,onp);if(z.method===0){onp&&onp(100);return raw.buffer}
const ab=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();onp&&onp(100);return ab}
const volBytes=(vol,onp)=>vol.zip?zipEntry(vol,onp):vol.size>8e6?fetchPar(vol.id,vol.size,onp):fetchPdf(vol.id,vol.size,onp);
const baseName=n=>n.split('/').pop();
async function fetchPar(fid,size,onp,parts=4){const seg=Math.ceil(size/parts);const out=new Uint8Array(size);const got=new Array(parts).fill(0);
const one=async(i,n=0)=>{const a=i*seg,b=Math.min(size,(i+1)*seg)-1;if(a>b)return;try{const r=await gd(`files/${fid}?alt=media`,{headers:{Range:`bytes=${a}-${b}`}});if(r.status!==206)throw new Error('sem_range');
const rd=r.body.getReader();let p=a;got[i]=0;for(;;){const{done,value}=await rd.read();if(done)break;out.set(value,p);p+=value.length;got[i]+=value.length;U.net.bytes+=value.length;onp&&onp(Math.min(99,Math.floor(got.reduce((x,y)=>x+y,0)/size*100)))}
if(p!==b+1)throw new Error('incompleto')}catch(e){if(n<4){await sleep(800*(n+1));return one(i,n+1)}throw e}};
await Promise.all(Array.from({length:parts},(_,i)=>one(i)));onp&&onp(100);return out.buffer}
async function fetchPdf(fid,size,onp){const r=await gd(`files/${fid}?alt=media`);const len=size||+r.headers.get('content-length')||0;
if(!r.body||!len){const b=await r.arrayBuffer();onp&&onp(100);return b}const rd=r.body.getReader();const parts=[];let got=0;
for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;onp&&onp(Math.min(99,Math.round(got/len*100)))}
const out=new Uint8Array(got);let o=0;for(const p of parts){out.set(p,o);o+=p.length}onp&&onp(100);return out.buffer}
/* Leitura online: guarda o volume atual e o próximo no aparelho e apaga os anteriores */
S.tmp=S.tmp||{};U.pre={};const BIG=60e6;
async function keepTmp(vol,buf){if(S.dl[vol.id]||S.tmp[vol.id]||!buf)return;try{await idb.put('pdf',vol.id,buf);S.tmp[vol.id]=Date.now();saveLocal()}catch(e){}}
function rolling(w,vol){if(!w.vols)return;const i=w.vols.indexOf(vol);const nx=w.vols[i+1];const keep=new Set([vol.id,nx&&nx.id]);
Object.keys(S.tmp).forEach(k=>{if(!keep.has(k)){idb.del('pdf',k).catch(()=>{});delete S.tmp[k]}});saveLocal();
if(nx&&!(nx.arc&&/\.(cbz|zip)$/i.test(nx.name||''))&&L().baixarProximo&&online()&&!S.dl[nx.id]&&!S.tmp[nx.id]&&!U.pre[nx.id]){U.pre[nx.id]=1;idb.get('pdf',nx.id).catch(()=>null).then(h=>h?null:volBytes(nx).then(b=>keepTmp(nx,b))).catch(()=>{}).finally(()=>{delete U.pre[nx.id]})}}
let dlQ=Promise.resolve();
function dl(id,v){const w=W(id);const vol=w&&w.vols&&w.vols.find(x=>x.v===v);if(!vol){toast('Conecte o Drive para baixar volumes de verdade.');return}const k=vol.id;
if(S.dl[k]){idb.del('pdf',k).catch(()=>{});delete S.dl[k];saveLocal();render();toast(`${unit(w)} ${v} removido do aparelho.`);return}if(U.loading[k]!=null)return;
if(S.tmp[k]){S.dl[k]=vol.size||1;delete S.tmp[k];saveLocal();render();toast(`${unit(w)} ${v} salvo no aparelho.`);return}
U.loading[k]=0;render();dlQ=dlQ.then(async()=>{try{let last=0;const buf=await volBytes(vol,p=>{U.loading[k]=p;if(p-last>=10){last=p;render()}});
await idb.put('pdf',k,buf);S.dl[k]=vol.size||buf.byteLength;if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();delete U.loading[k];saveLocal();render()}
catch(e){delete U.loading[k];render();toast('Falhou o download: '+e.message)}})}
/* Sincronização entre aparelhos (pasta oculta do app no seu Drive) */
const SYNC=['prog','rate','notes','tbr','log','extra','covers','lib','goal','v2','set','ovr','demoGone','bxImg','libAt','libV','fav'];let syncId=null,pushT=null,lastSync=0;
function saveLocal(){try{localStorage.setItem('estante-v1',JSON.stringify(S))}catch(e){toast('Memória do navegador cheia: remova capas personalizadas.')}}
async function syncPull(){try{const fs=await listQ("name='estante.json' and trashed=false",'&spaces=appDataFolder');if(!fs.length){await syncPush();return}syncId=fs[0].id;
const r=await gd(`files/${syncId}?alt=media`);const remote=await r.json();if(remote.root&&remote.root.id&&!S.cfg.rootId){S.cfg.rootId=remote.root.id;S.cfg.rootName=remote.root.name}const keepLib=(S.libAt||0)>(remote.libAt||0)&&(S.libV||0)>=(remote.libV||0)?{lib:S.lib,libAt:S.libAt,libV:S.libV}:null;let libNew=false;if(remote.lib&&(remote.libAt||0)>(S.libAt||0)&&(remote.libV||0)>=(S.libV||0)){S.lib=remote.lib;S.libAt=remote.libAt;S.libV=remote.libV;libNew=true}
if((remote.updatedAt||0)>(S.updatedAt||0)){SYNC.forEach(k=>{if(remote[k]!==undefined)S[k]=remote[k]});if(keepLib)Object.assign(S,keepLib);S.updatedAt=remote.updatedAt;rebuildWorks();saveLocal();if(keepLib)await syncPush()}else{if(libNew){rebuildWorks();saveLocal();render()}if((remote.updatedAt||0)<(S.updatedAt||0)||keepLib)await syncPush()}lastSync=Date.now()}catch(e){console.warn(e)}}
async function syncPush(){if(!online())return;const body=JSON.stringify(Object.fromEntries([...SYNC.map(k=>[k,S[k]]),['root',{id:S.cfg.rootId,name:S.cfg.rootName}],['updatedAt',S.updatedAt||Date.now()]]));
try{if(syncId){await gd(`https://www.googleapis.com/upload/drive/v3/files/${syncId}?uploadType=media`,{method:'PATCH',headers:{'Content-Type':'application/json'},body})}
else{const bd='estb'+Date.now();const mp=`--${bd}\r\nContent-Type: application/json\r\n\r\n${JSON.stringify({name:'estante.json',parents:['appDataFolder']})}\r\n--${bd}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${bd}--`;
const r=await gd('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+bd},body:mp});syncId=(await r.json()).id}lastSync=Date.now();offl()}catch(e){console.warn(e)}}
/* Leitor de PDF (inspirado no Mihon) */
const PDFV='3.11.174';
const MODES=[['rtl','Paginado (direita → esquerda)'],['ltr','Paginado (esquerda → direita)'],['web','Faixa longa (webtoon)'],['webgap','Faixa longa com espaço']];
const SCALES=[['livre','Livre (zoom com os dedos)'],['tela','Ajustar à tela'],['largura','Ajustar à largura'],['altura','Ajustar à altura'],['original','Tamanho original']];
const L=()=>S.set.leitura;
const isWeb=m=>m==='web'||m==='webgap';
const modeFor=w=>{const ov=S.ovr[w.id]||{};if(ov.modo)return ov.modo;if(w.web)return L().modoWebtoon;return{manga:L().modoManga,hq:L().modoHq,livro:L().modoLivro}[w.k]||'ltr'};
let wake=null;async function keepAwake(on){try{if(on&&L().telaLigada&&navigator.wakeLock){if(!wake)wake=await navigator.wakeLock.request('screen');wake.onrelease=()=>{wake=null}}else if(!on&&wake){await wake.release();wake=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&U.rd&&U.rd.doc)keepAwake(true)});
async function openPdf(){const o=U.rd;const w=W(o.id);const vol=w.vols.find(x=>x.v===o.v)||w.vols[0];o.v=vol.v;o.mode=modeFor(w);const r=$('reader');r.style.background=rdBg();
r.innerHTML=`<div class="rmenu on"><div class="rtop2"><button class="rbtn" data-act="rclose" aria-label="Voltar">←</button><div class="rtt"><b>${esc(w.t)}</b><span>${w.k!=='livro'?unit(w)+' '+o.v:''}${fmtName(w,o.v)?' · '+fmtName(w,o.v):''}</span></div></div></div><div class="stage2"><p id="rload" class="rload">Abrindo…</p></div>`;r.classList.add('show');keepAwake(true);
try{await pdfReady();if(!window.pdfjsLib)throw new Error('O leitor de PDF não carregou. Abra o app com internet uma vez.');
const slow=setTimeout(()=>{const l=$('rload');if(l&&U.rd===o&&/^Abrindo/.test(l.textContent))l.textContent='Ainda abrindo… Se não abrir, toque em “Conectar ao Drive” (o acesso pode ter expirado) e tente de novo.'},20000);
let buf=await idb.get('pdf',vol.id).catch(()=>null);let doc;
if(buf)doc=await docFrom(vol,buf);
else if(vol.arc&&!vol.zip&&!/^(cbr|rar)$/.test(vol.fx||'')&&vol.size&&navigator.onLine&&(doc=await lazyZipDoc(vol,o.pg||1).catch(()=>null))){o.lazy=1;/* já começa a baixar a página atual e a seguinte juntas; as outras vêm depois */const p0=o.pg||1;doc.warm(p0);doc.warm(p0+1);setTimeout(()=>nextIdx(o),6000)}
else{if(!navigator.onLine)throw new Error('Sem internet e esse volume não está baixado.');
if(!vol.arc&&!vol.zip&&vol.size>3e6)pagePreview(o,vol);
const t0=Date.now();buf=await volBytes(vol,p=>{const l=$('rload');if(l){const mb=vol.size?` de ${Math.round(vol.size/1e6)} MB`:'';const sec=(Date.now()-t0)/1000;const sp=sec>1&&p>0?` · ${(vol.size*p/100/1e6/sec).toFixed(1)} MB/s`:'';l.textContent=`Carregando ${p}%${mb}${sp}`}});await keepTmp(vol,buf);doc=await docFrom(vol,buf)}
clearTimeout(slow);if(U.rd!==o){doc.destroy&&doc.destroy();return}setTimeout(()=>{if(U.rd===o)rolling(w,vol)},6000);if(U.rd!==o)return;o.doc=doc;o.total=doc.numPages;
if(vol.pages!==doc.numPages){vol.pages=doc.numPages;const kn=w.vols.filter(x=>x.pages);w.pp=Math.round(kn.reduce((s,x)=>s+x.pages,0)/kn.length);save()}
if(!U.cov[vol.id])coverFromDoc(vol.id,doc).then(()=>{}).catch(()=>{});
o.pg=Math.max(1,Math.min(o.total,o.pg||1));U.menu=false;buildReader()}catch(e){const l=$('rload');if(l)l.textContent=e.message}}
const rdBg=()=>({preto:'#000',cinza:'#2B2826',branco:'#F4F1EC'})[L().fundo]||'#000';
const opt=(arr,v)=>arr.map(([k,l])=>`<option value="${k}"${k===v?' selected':''}>${l}</option>`).join('');
const FITL={tela:'Tela',altura:'Altura',largura:'Largura',original:'Original'};
const readTools=o=>{const m=o.mode;const view=isWeb(m)?'cascata':L().dupla==='sempre'?'dupla':L().dupla==='nunca'?'unica':(spreadOn()?'dupla':'unica');
return`<div class="rtools2"><div class="rseg" role="group" aria-label="Visualização">${[['unica','Única'],['dupla','Dupla'],['cascata','Cascata']].map(([k,l])=>`<button data-act="rview" data-v="${k}" class="${view===k?'on':''}">${l}</button>`).join('')}</div>
${isWeb(m)?'':`<button class="rbtn rpill" data-act="rdir" title="Direção da leitura">${m==='rtl'?'Oriental ←':'Ocidental →'}</button><button class="rbtn rpill" data-act="rfit" title="Ajuste da página: toque para alternar">${FITL[L().escala]||'Tela'}</button>`}</div>`};
function buildReader(){const o=U.rd;const w=W(o.id);const r=$('reader');const m=o.mode;r.style.background=rdBg();r.dataset.mode=m;
r.innerHTML=`<div class="stage2 ${isWeb(m)?'web':''}" id="stg"></div><div class="rnight" id="rnight" aria-hidden="true"></div><div class="rdim" id="rdim" aria-hidden="true"></div><div class="rpgn" id="rpgn"></div>
<div class="rmenu${U.menu?' on':''}" id="rmenu"><div class="rtop2"><button class="rbtn" data-act="rclose" aria-label="Voltar">←</button><div class="rtt"><b>${esc(w.t)}</b><span>${w.k!=='livro'?unit(w)+' '+o.v:''}${fmtName(w,o.v)?' · '+fmtName(w,o.v):''}</span></div>${readTools(o)}<button class="rbtn" data-act="dl" data-id="${w.id}" data-v="${o.v}" id="rdl"></button><button class="rbtn" data-act="fs" aria-label="Tela cheia">⛶</button></div>
<div class="rbot2"><div class="rthp" id="rthp"></div><div class="rnav rnav2"><button class="rbtn" data-act="rvol" data-v="${m==='rtl'?1:-1}" aria-label="${m==='rtl'?'Próximo':'Anterior'}">⏮</button><div class="rth" id="rth" style="direction:${m==='rtl'?'rtl':'ltr'}">${Array.from({length:o.total},(_,i)=>`<button class="th" data-th="${i+1}" aria-label="Página ${i+1}"><span>${i+1}</span></button>`).join('')}</div><button class="rbtn" data-act="rvol" data-v="${m==='rtl'?-1:1}" aria-label="${m==='rtl'?'Anterior':'Próximo'}">⏭</button></div><div class="rnav" style="display:none"><button class="rbtn" data-act="rvol" data-v="${m==='rtl'?1:-1}" aria-label="${m==='rtl'?'Próximo':'Anterior'}">⏮</button><span id="rl"></span><input id="rs" type="range" min="1" max="${o.total}" step="1" style="direction:${m==='rtl'?'rtl':'ltr'}" aria-label="Página"><span id="rr"></span><button class="rbtn" data-act="rvol" data-v="${m==='rtl'?-1:1}" aria-label="${m==='rtl'?'Anterior':'Próximo'}">⏭</button></div>
<div class="rtools"><select id="rmd" aria-label="Modo de leitura desta obra">${opt(MODES,m)}</select><select id="rsc" aria-label="Escala"${isWeb(m)?' hidden':''}>${opt(SCALES,L().escala)}</select><span class="rzoom"${isWeb(m)?' hidden':''}><button class="rbtn" data-act="rzoom" data-v="-1" aria-label="Diminuir zoom">−</button><button class="rbtn" data-act="rzoom" data-v="0" id="rzv" aria-label="Voltar ao zoom 100%">${Math.round((o.zoom||1)*100)}%</button><button class="rbtn" data-act="rzoom" data-v="1" aria-label="Aumentar zoom">+</button></span><button class="rbtn${L().cortar?' on':''}" data-act="rcrop">Cortar bordas</button><button class="rbtn" data-act="rsheet">Ajustes</button></div></div></div>
<div class="rsheet" id="rsheet"${U.sheet?'':' hidden'}><div class="rsh"><b>Ajustes de leitura</b><button class="rbtn" data-act="rsheet">Fechar</button></div>${leituraForm(true)}<p class="small" id="rinfo" style="margin-top:10px">Versão ${APPV}</p></div>`;
applyNight();$('rs').oninput=e=>{$('rpgn').textContent=`${e.target.value} / ${o.total}`};$('rs').onchange=e=>go(+e.target.value);
$('rmd').onchange=e=>{(S.ovr[w.id]=S.ovr[w.id]||{}).modo=e.target.value;o.mode=e.target.value;saveLocal();buildReader()};
$('rsc').onchange=e=>{L().escala=e.target.value;saveLocal();drawPages()};wireStage($('stg'));thumbsInit();drawPages()}
/* Miniaturas das páginas na barra de baixo (só desenha as que estão à vista, com o menu aberto) */
function thumbsInit(){const o=U.rd,box=$('rth');if(!o||!box)return;o.thc=o.thc||new Map();o.thq=[];
box.onclick=e=>{const b=e.target.closest('[data-th]');if(b){o.thUser=Date.now();o.thClick=+b.dataset.th;go(+b.dataset.th)}};const mark=()=>{o.thUser=Date.now()};['pointerdown','touchstart','wheel','scroll'].forEach(ev=>box.addEventListener(ev,()=>{if(ev!=='scroll'||!o.thAuto)mark()},{passive:true}));
o.thObs=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){const n=+en.target.dataset.th;if(!o.thc.has(n)&&!o.thq.includes(n))o.thq.push(n)}});thumbRun()},{root:box,rootMargin:'0px 400px'});
box.querySelectorAll('[data-th]').forEach(b=>{const n=+b.dataset.th;if(o.thc.has(n))thumbPut(b,o.thc.get(n));o.thObs.observe(b)})}
function thumbPut(b,url){if(b.querySelector('img'))return;const im=document.createElement('img');im.src=url;im.alt='';b.prepend(im);b.classList.add('ok')}
async function thumbRun(){const o=U.rd;if(!o||o.thBusy||!o.doc)return;o.thBusy=1;
try{while(U.rd===o&&U.menu&&o.thq.length){const cur=o.pg;o.thq.sort((a,b)=>Math.abs(a-cur)-Math.abs(b-cur));const n=o.thq.shift();if(o.thc.has(n))continue;if(o.doc.lazyThumbs&&Math.abs(n-cur)>6)continue;
 if(o.doc.lazyThumbs){try{const h=Math.round(80*Math.min(2,devicePixelRatio||1));const bm=await o.doc.thumb(n,h);const c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;c.getContext('2d').drawImage(bm,0,0);bm.close&&bm.close();const url=c.toDataURL('image/jpeg',.7);o.thc.set(n,url);const b=document.querySelector(`#rth [data-th="${n}"]`);if(b)thumbPut(b,url)}catch(e){o.thc.set(n,'')}await sleep(60);continue}
 try{const pg=await o.doc.getPage(n);const v1=pg.getViewport({scale:1});const sc=(80*Math.min(2,devicePixelRatio||1))/v1.height;const vp=pg.getViewport({scale:sc});const c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);
  await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;const url=c.toDataURL('image/jpeg',.7);o.thc.set(n,url);const b=document.querySelector(`#rth [data-th="${n}"]`);if(b)thumbPut(b,url)}catch(e){o.thc.set(n,'')}
 await sleep(16)}}finally{o.thBusy=0}}
function thumbSync(){const o=U.rd,box=$('rth');if(!o||!box)return;const a=o.pg,b2=o.shown>1?o.pg+1:o.pg;box.querySelectorAll('.th.on').forEach(x=>x.classList.remove('on'));
for(let n=a;n<=b2;n++){const el=box.querySelector(`[data-th="${n}"]`);if(el)el.classList.add('on')}
const p=$('rthp');if(p)p.textContent=o.endScreen?'Fim do '+unit(W(o.id)).replace('.','').toLowerCase():`${b2>a?'Páginas '+a+'–'+b2:'Página '+a} de ${o.total}`;
if(U.menu){const key=a+'|'+(U.menu?1:0);const busy=Date.now()-(o.thUser||0)<2500;
 if(o.thKey!==key){if(!busy){const el=box.querySelector(`[data-th="${a}"]`);if(el){const r=el.getBoundingClientRect(),R=box.getBoundingClientRect();const d=(r.left+r.width/2)-(R.left+R.width/2);if(Math.abs(d)>r.width){o.thAuto=1;box.scrollLeft+=d;setTimeout(()=>{o.thAuto=0},80)}}}o.thKey=key}thumbRun()}else o.thKey=null}
function updateBars(){const o=U.rd;if(!o||!o.doc)return;const w=W(o.id);const vk=vkey(w,o.v);const b=$('rdl');if(b)b.textContent=S.dl[vk]?'Offline ✓':U.loading[vk]!=null?`Baixando ${U.loading[vk]}%`:'Baixar';
const s=$('rs');if(s)s.value=o.pg;const m=o.mode;const l=$('rl'),rr=$('rr');if(l){l.textContent=m==='rtl'?o.total:o.pg;rr.textContent=m==='rtl'?o.pg:o.total}
const pn=$('rpgn');if(pn){pn.textContent=o.endScreen?'':`${o.pg}${o.shown>1?'-'+(o.pg+1):''} / ${o.total}`;pn.hidden=U.menu||!L().numero}thumbSync()}
function spreadOn(){const o=U.rd;if(isWeb(o.mode))return false;const d=L().dupla;if(d==='nunca')return false;if(d==='sempre')return true;const st=$('stg');return!!st&&st.clientWidth>st.clientHeight*1.15}
function spreadStart(p){if(!spreadOn())return p;if(L().capaSozinha){if(p<=1)return 1;return p%2===0?p:p-1}return p%2===1?p:p-1}
function crop(c){const x=c.getContext('2d',{willReadFrequently:true});const W0=c.width,H0=c.height;const d=x.getImageData(0,0,W0,H0).data;const at=(i,j)=>(j*W0+i)*4;const r0=at(3,3);const ref=[d[r0],d[r0+1],d[r0+2]];
const diff=(i,j)=>{const k=at(i,j);return Math.abs(d[k]-ref[0])+Math.abs(d[k+1]-ref[1])+Math.abs(d[k+2]-ref[2])>70};const st=Math.max(1,Math.floor(Math.min(W0,H0)/320));
const row=j=>{for(let i=0;i<W0;i+=st)if(diff(i,j))return true;return false};const col=i=>{for(let j=0;j<H0;j+=st)if(diff(i,j))return true;return false};
let t=0,b=H0-1,l=0,r=W0-1;while(t<b&&!row(t))t+=st;while(b>t&&!row(b))b-=st;while(l<r&&!col(l))l+=st;while(r>l&&!col(r))r-=st;
const pad=6*st;t=Math.max(0,t-pad);b=Math.min(H0-1,b+pad);l=Math.max(0,l-pad);r=Math.min(W0-1,r+pad);if(r-l<W0*.5||b-t<H0*.5)return c;
const o=document.createElement('canvas');o.width=r-l+1;o.height=b-t+1;o.getContext('2d').drawImage(c,l,t,o.width,o.height,0,0,o.width,o.height);return o}
const filt=()=>[L().cinza?'grayscale(1)':'',L().inverterCores?'invert(1)':'',L().brilho!=100?`brightness(${L().brilho/100})`:''].filter(Boolean).join(' ')||'none';
/* Desenha uma página (com cache e pré-desenho das próximas) */
/* Desenha uma página de PDF em canvas no tamanho (cw×ch) da tela, com resolução extra para o zoom z */
function renderPg(o,n,cw,ch,z){z=z||1;const k=[n,Math.round(cw),Math.round(ch),z,L().cortar?1:0].join('|');o.rc=o.rc||new Map();
if(o.rc.has(k)){const p=o.rc.get(k);o.rc.delete(k);o.rc.set(k,p);return p}
const p=(async()=>{const pg=await o.doc.getPage(n);const dpr=Math.min({alta:2,normal:1.5,leve:1}[L().qualidade]||1.5,devicePixelRatio||1);const v1=pg.getViewport({scale:1});const t0=performance.now();
let rs=cw/v1.width*z*dpr;const mx=4096/Math.max(v1.width,v1.height);if(rs>mx)rs=mx;const vp=pg.getViewport({scale:rs});let c=document.createElement('canvas');c.width=Math.floor(vp.width);c.height=Math.floor(vp.height);
await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;if(L().cortar)c=crop(c);
let w=cw,h=ch;if(L().cortar){const g=Math.min(cw/c.width,ch/c.height);w=c.width*g;h=c.height*g}c.style.width=w+'px';c.style.height=h+'px';o.ms=Math.round(performance.now()-t0);return c})();
o.rc.set(k,p);p.catch(()=>o.rc.delete(k));while(o.rc.size>6)o.rc.delete(o.rc.keys().next().value);return p}
function prefetchPgs(o){if(!o||!o.doc||isWeb(o.mode)||o.endScreen)return;const two=spreadOn();const ns=[];
const ahead=o.doc.warm?(two?8:5):(two?4:3);for(let i=1;i<=ahead;i++)ns.push(o.pg+(o.shown||1)-1+i);ns.push(o.pg-1);if(two)ns.push(o.pg-2);const ok=ns.filter(n=>n>=1&&n<=o.total);
if(o.doc.warm){ok.forEach(n=>o.doc.warm(n));return}/* imagens: só baixa e decodifica, em paralelo */
const st=$('stg');if(!st)return;const VW=st.clientWidth,VH=st.clientHeight;
setTimeout(()=>{ok.reduce((pr,n)=>pr.then(async()=>{if(U.rd!==o)return;const pg=await o.doc.getPage(n);const f=fitOf(pg.getViewport({scale:1}),VW/(two?2:1),VH,false);return renderPg(o,n,f.w,f.h,1)}).catch(()=>{}),Promise.resolve())},80)}
/* Tamanho da página na tela para cada ajuste */
function fitOf(v,BW,BH,isImg){const sc=L().escala;const dpr=devicePixelRatio||1;
const f=sc==='largura'?BW/v.width:sc==='altura'?BH/v.height:sc==='original'?(isImg?1/dpr:1):Math.min(BW/v.width,BH/v.height);return{w:v.width*f,h:v.height*f}}
/* Visualização: a página fica numa "caixa" que só se move e amplia (transform); nada é refeito ao dar zoom ou arrastar */
function applyView(o){const v=o&&o.view;if(!v||!v.box)return;const W=v.bw*v.z,H=v.bh*v.z;
v.tx=W<=v.VW?(v.VW-W)/2:Math.min(0,Math.max(v.VW-W,v.tx));v.ty=H<=v.VH?(v.VH-H)/2:Math.min(0,Math.max(v.VH-H,v.ty));
v.box.style.transform=`translate3d(${v.tx}px,${v.ty}px,0) scale(${v.z})`;setZoomLbl()}
const overflows=v=>v&&(v.bw*v.z>v.VW+1||v.bh*v.z>v.VH+1);
function zoomAt(o,z,px,py){const v=o.view;if(!v)return;z=Math.max(1,Math.min(5,z));const k=z/v.z;v.tx=px-(px-v.tx)*k;v.ty=py-(py-v.ty)*k;v.z=z;applyView(o);hiRes(o)}
let hiT=null;function hiRes(o){clearTimeout(hiT);hiT=setTimeout(async()=>{const v=o.view;if(!v||U.rd!==o||!v.box)return;const cs=[...v.box.querySelectorAll('canvas[data-n]')];if(!cs.length)return;const z=Math.min(3,v.z);const tk=o.tk;
 for(const c of cs){try{const n=+c.dataset.n;const nc=await renderPg(o,n,parseFloat(c.dataset.cw),parseFloat(c.dataset.ch),z);if(tk!==o.tk||!c.isConnected)return;nc.dataset.n=n;nc.dataset.cw=c.dataset.cw;nc.dataset.ch=c.dataset.ch;if(nc!==c)c.replaceWith(nc)}catch(e){}}},260)}
async function drawPages(anim){const o=U.rd;if(!o||!o.doc)return;const st=$('stg');if(!st)return;const m=o.mode;
if(isWeb(m)){updateBars();return webtoon2()}
if(o.endScreen){o.shown=1;o.view=null;st.innerHTML=transHtml();updateBars();return}
const pages=[o.pg];if(spreadOn()&&o.pg+1<=o.total&&!(L().capaSozinha&&o.pg===1))pages.push(o.pg+1);
const tk=o.tk=(o.tk||0)+1;o.shown=o.shown||1;updateBars();
/* se a página ainda não chegou, avisa sem travar: a anterior continua na tela e você pode seguir tocando */
const slow=setTimeout(()=>{if(tk!==o.tk)return;let l=st.querySelector('.pgload');if(!l){l=document.createElement('div');l.className='pgload';st.append(l)}l.textContent='Carregando página '+o.pg+'…';const b=st.querySelector('.pgs');if(b)b.classList.add('stale')},160);
let loaded;try{loaded=await Promise.all(pages.map(n=>o.doc.getPage(n)))}catch(e){clearTimeout(slow);if(tk===o.tk){const l=st.querySelector('.pgload');if(l)l.textContent='Não consegui carregar a página '+o.pg+'. Toque para tentar de novo.'}return}
if(tk!==o.tk)return;clearTimeout(slow);
if(loaded.length===2&&loaded.some(p=>{const v=p.getViewport({scale:1});return v.width>v.height})){loaded.length=1;pages.length=1}
o.shown=pages.length;updateBars();const VW=st.clientWidth,VH=st.clientHeight;const BW=(VW-(pages.length>1?2:0))/pages.length;
const els=await Promise.all(loaded.map(async(pg,i)=>{const v=pg.getViewport({scale:1});const isImg=!!pg.img&&!L().cortar;const f=fitOf(v,BW,VH,!!pg.img);
 if(isImg){const im=document.createElement('img');im.src=pg.img.url;im.alt='';im.draggable=false;im.style.width=f.w+'px';im.style.height=f.h+'px';return im}
 const c=await renderPg(o,pages[i],f.w,f.h,1);c.dataset.n=pages[i];c.dataset.cw=f.w;c.dataset.ch=f.h;return c}));
if(tk!==o.tk)return;if(m==='rtl')els.reverse();
const box=document.createElement('div');box.className='pgs';const inner=document.createElement('div');inner.className='pgi'+(anim&&L().anim?' an-'+anim:'');inner.style.filter=filt();els.forEach(e=>inner.append(e));box.append(inner);
st.innerHTML='';st.append(box);
const bw=els.reduce((a,e)=>a+parseFloat(e.style.width),0)+(els.length>1?2:0),bh=Math.max(...els.map(e=>parseFloat(e.style.height)));
o.view={box,bw,bh,VW,VH,z:1,tx:m==='rtl'?VW-bw:0,ty:0};applyView(o);prefetchPgs(o)}
function transHtml(){const o=U.rd;const w=W(o.id);const nx=(w.vols||[]).find(x=>x.v>o.v);
return`<div class="trans"><p>Você terminou</p><h2>${esc(w.t)}${w.k!=='livro'?' · '+unit(w)+' '+o.v:''}</h2>${nx?`<p style="margin-top:22px">A seguir</p><h3>${unit(w)} ${nx.v}</h3><button class="rbtn on" data-act="rvol" data-v="1">Abrir ${unit(w)} ${nx.v}</button>`:`<p style="margin-top:22px">${w.k==='livro'?'Fim do livro.':'Esse é o último volume que você tem no Drive.'}</p>`}<button class="rbtn" data-act="rclose" style="margin-top:12px">Voltar à estante</button></div>`}
function nextPage(){const o=U.rd;if(o.endScreen){openVol(1);return}if(o.pg+(o.shown||1)>o.total){if(L().pularFim){const w=W(o.id);const vs=w.vols||[];const i=vs.findIndex(x=>x.v===o.v);if(i>=0&&i<vs.length-1){record(o.total);toast('Próximo: '+unit(w)+' '+vs[i+1].v);openVol(1);return}}o.endScreen=true;record(o.total);drawPages('next');return}go(o.pg+(o.shown||1),'next')}
const isWide=async(o,n)=>{o.wide=o.wide||{};if(o.wide[n]==null){try{const v=(await o.doc.getPage(n)).getViewport({scale:1});o.wide[n]=v.width>v.height}catch(e){o.wide[n]=false}}return o.wide[n]};
async function prevPage(){const o=U.rd;if(o.endScreen){o.endScreen=false;drawPages('prev');return}if(o.pg<=1){openVol(-1);return}
if(!o.doc||isWeb(o.mode)||!spreadOn()){go(o.pg-1,'prev');return}const a=o.pg-1;if(a<=1||await isWide(o,a)||(L().capaSozinha&&a-1===1)||await isWide(o,a-1)){go(a,'prev');return}go(a-1,'prev')}
function openVol(dir){const o=U.rd;const w=W(o.id);const vs=w.vols||[];const i=vs.findIndex(x=>x.v===o.v);const t=vs[i+dir];if(!t){toast(dir>0?'Não há próximo volume.':'Esse é o primeiro volume.');return}
ensureTok();const mode=o.mode;U.rd={id:w.id,v:t.v,pg:1};const p=S.prog[w.id];if(dir>0&&p&&t.v>p.v){p.v=t.v;p.p=0;p.pg=0;save()}reader();U.rd.mode=mode}
function tapAct(x,y){const o=U.rd;const z=L().zonas;if(isWeb(o.mode))return z==='off'?'menu':y<1/3?'up':y>2/3?'down':'menu';let a='menu';
if(z==='lr')a=x<1/3?'left':x>2/3?'right':'menu';
else if(z==='l')a=((x<1/3&&y<2/3)||(y<1/3&&x<2/3))?'left':((x>2/3&&y>1/3)||(y>2/3&&x>1/3))?'right':'menu';
else if(z==='kindle')a=y<1/4?'menu':x<1/3?'prev':'next';
else if(z==='bordas')a=(x<.2||x>.8)?'next':y>2/3?'prev':'menu';
if(L().inverter&&(a==='left'||a==='right'))a=a==='left'?'right':'left';
if(a==='left')a=o.mode==='rtl'?'next':'prev';else if(a==='right')a=o.mode==='rtl'?'prev':'next';return a}
function doAct(a){const st=$('stg');if(a==='menu'){U.menu=!U.menu;$('rmenu').classList.toggle('on',U.menu);const sh=$('rsheet');if(sh&&!U.menu){sh.hidden=true;U.sheet=false}updateBars()}
else if(a==='next')nextPage();else if(a==='prev')prevPage();else if(a==='up')st.scrollBy({top:-st.clientHeight*.8,behavior:'smooth'});else if(a==='down')st.scrollBy({top:st.clientHeight*.8,behavior:'smooth'})}
const setZoomLbl=()=>{const b=$('rzv');if(b&&U.rd)b.textContent=Math.round(((U.rd.view&&U.rd.view.z)||1)*100)+'%'};
function wireStage(st){const P=new Map();let g=null,last=0,tm=null;
const rel=e=>{const rc=st.getBoundingClientRect();return{x:e.clientX-rc.left,y:e.clientY-rc.top,W:rc.width,H:rc.height}};
st.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,select,input'))return;P.set(e.pointerId,rel(e));const o=U.rd;const v=o&&o.view;
 if(P.size===2&&v&&!isWeb(o.mode)){const [a,b]=[...P.values()];g={pinch:1,d0:Math.hypot(a.x-b.x,a.y-b.y)||1,z0:v.z,tx0:v.tx,ty0:v.ty,mx0:(a.x+b.x)/2,my0:(a.y+b.y)/2};clearTimeout(tm);return}
 if(P.size===1){const p=P.get(e.pointerId);g={x0:p.x,y0:p.y,tx0:v?v.tx:0,ty0:v?v.ty:0,moved:0}}});
st.addEventListener('pointermove',e=>{if(!P.has(e.pointerId)||!g)return;const p=rel(e);P.set(e.pointerId,p);const o=U.rd;const v=o&&o.view;if(!v||isWeb(o.mode))return;
 if(g.pinch){if(P.size<2)return;const [a,b]=[...P.values()];const z=Math.max(1,Math.min(5,g.z0*Math.hypot(a.x-b.x,a.y-b.y)/g.d0));const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;v.z=z;v.tx=mx-(g.mx0-g.tx0)*(z/g.z0);v.ty=my-(g.my0-g.ty0)*(z/g.z0);applyView(o);return}
 const dx=p.x-g.x0,dy=p.y-g.y0;g.moved=Math.max(g.moved,Math.abs(dx),Math.abs(dy));if(overflows(v)){v.tx=g.tx0+dx;v.ty=g.ty0+dy;applyView(o)}});
const up=e=>{if(!P.has(e.pointerId))return;const p=P.get(e.pointerId);P.delete(e.pointerId);const o=U.rd;if(!o||!g)return;
 if(g.pinch){if(P.size===0){g=null;hiRes(o)}return}
 const G=g;g=null;if(e.type==='pointercancel')return;const v=o.view;const dx=p.x-G.x0,dy=p.y-G.y0;
 if(isWeb(o.mode)){if(G.moved<10){const a=tapAct(p.x/p.W,p.y/p.H);doAct(a)}return}
 if(G.moved>10){const ov=overflows(v);if(!ov&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2){(o.mode==='rtl'?dx>0:dx<0)?nextPage():prevPage()}return}
 if(Date.now()-(U.shClosed||0)<600)return;const a=tapAct(p.x/p.W,p.y/p.H);const now=Date.now();
 /* toques nas laterais viram a página na hora; no meio: um toque abre o menu, dois toques dão zoom */
 if(a==='menu'){if(now-last<320){clearTimeout(tm);last=0;if(v)zoomAt(o,v.z>1.05?1:2.5,p.x,p.y);return}last=now;clearTimeout(tm);tm=setTimeout(()=>doAct('menu'),250);return}
 if(v&&v.z>1.05)return;doAct(a)};
st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
st.addEventListener('wheel',e=>{const o=U.rd;const v=o&&o.view;if(!v||isWeb(o.mode))return;const p=rel(e);
 if(e.ctrlKey||e.metaKey){e.preventDefault();zoomAt(o,v.z*Math.exp(-e.deltaY*0.0025),p.x,p.y);return}
 if(overflows(v)){e.preventDefault();v.tx-=e.deltaX;v.ty-=e.deltaY;applyView(o)}},{passive:false})}
function pdfKey(e){const o=U.rd;const k=e.key;if(isWeb(o.mode)){if(k==='ArrowDown'||k===' '||k==='PageDown'){e.preventDefault();doAct('down')}else if(k==='ArrowUp'||k==='PageUp'){e.preventDefault();doAct('up')}return}
if(k==='ArrowLeft')o.mode==='rtl'?nextPage():prevPage();else if(k==='ArrowRight')o.mode==='rtl'?prevPage():nextPage();else if(k===' '||k==='PageDown'||k==='ArrowDown'){e.preventDefault();nextPage()}else if(k==='PageUp'||k==='ArrowUp'){e.preventDefault();prevPage()}}
async function webtoon2(){const o=U.rd;const st=$('stg');const pad=Math.round(st.clientWidth*(L().margem||0)/100);const w0=st.clientWidth-pad*2;const gap=o.mode==='webgap'?14:0;
const p1=await o.doc.getPage(1);const v1=p1.getViewport({scale:1});const ph=w0*v1.height/v1.width;
st.innerHTML=Array.from({length:o.total},(_,i)=>`<div class="wpg" data-pn="${i+1}" style="width:${w0}px;height:${ph}px;margin-bottom:${gap}px"></div>`).join('');st.style.filter=filt();
const dpr=Math.min(2,devicePixelRatio||1);const io=new IntersectionObserver(es=>es.forEach(async e=>{const d=e.target;if(!e.isIntersecting||d.dataset.done)return;d.dataset.done=1;const pg=await o.doc.getPage(+d.dataset.pn);const v=pg.getViewport({scale:1});const vp=pg.getViewport({scale:w0/v.width*dpr});
let c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;if(L().cortar)c=crop(c);c.style.width=w0+'px';c.style.height=(c.height/c.width*w0)+'px';d.append(c);d.style.height='auto'}),{root:st,rootMargin:'1500px 0px'});
st.querySelectorAll('.wpg').forEach(d=>io.observe(d));o.webReady=0;
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(o.webReady&&e.isIntersecting){const n=+e.target.dataset.pn;if(n!==o.pg){record(n);updateBars()}if(n===o.total&&!o.logged)record(o.total)}}),{root:st,threshold:[.35]});st.querySelectorAll('.wpg').forEach(d=>seen.observe(d));
const el=st.querySelector(`[data-pn="${o.pg}"]`);if(el)st.scrollTop=el.offsetTop-st.offsetTop;setTimeout(()=>{o.webReady=1},700)}
/* Capas tiradas dos próprios PDFs */
const DQ={n:0,q:[]};const dslot=hi=>new Promise(r=>{if(DQ.n<(hi?8:5)){DQ.n++;r()}else hi?DQ.q.unshift(r):DQ.q.push(r)});const dfree=()=>{const nx=DQ.q.shift();if(nx)nx();else DQ.n--};
U.net={req:0,bytes:0,err:0};
async function fetchRange(id,a,b,hi){await dslot(hi);try{return await fetchRange0(id,a,b)}catch(e){U.net.err++;throw e}finally{dfree()}}
async function fetchRange0(id,a,b){const ac=new AbortController();const r=await gd(`files/${id}?alt=media`,{headers:{Range:`bytes=${a}-${b}`},signal:ac.signal});if(r.status!==206){ac.abort();throw new Error('sem_range')}const u=new Uint8Array(await r.arrayBuffer());U.net.req++;U.net.bytes+=u.length;return u}
/* Leitura de PDF por pedaços, com "esqueleto" baixado em paralelo.
   O pdf.js percorre os objetos de todas as páginas um por um antes de mostrar a 1ª; num PDF de 100 MB
   isso vira centenas de idas e voltas ao Drive. Aqui lemos a tabela xref, achamos os objetos pequenos
   (páginas, árvore de páginas) e baixamos todos de uma vez, em paralelo. */
async function rangeDoc(vol,auto,big,noSkel){const len=vol.size;if(!len)throw new Error('sem_tamanho');const CH=32768;const cache=new Map();const inflight=new Map();
const fetchRun=(c0,c1)=>{const k=c0+'-'+c1;if(inflight.has(k))return inflight.get(k);const go=n=>fetchRange(vol.id,c0*CH,Math.min(len,(c1+1)*CH)-1).catch(e=>{if(n<6)return new Promise(r=>setTimeout(r,700*(n+1))).then(()=>go(n+1));throw e});
const p=go(0).then(d=>{for(let c=c0;c<=c1;c++)cache.set(c,d.subarray((c-c0)*CH,Math.min(d.length,(c-c0+1)*CH)));inflight.delete(k);return d});inflight.set(k,p);return p};
const ensure=async(c0,c1)=>{const runs=[];let a=null;for(let c=c0;c<=c1;c++){if(!cache.has(c)){if(a==null)a=c}else if(a!=null){runs.push([a,c-1]);a=null}}if(a!=null)runs.push([a,c1]);await Promise.all(runs.map(([x,y])=>fetchRun(x,y)))};
const read=async(a,b)=>{const c0=Math.floor(a/CH),c1=Math.floor((Math.min(len,b)-1)/CH);await ensure(c0,c1);const out=new Uint8Array(Math.min(len,b)-a);for(let c=c0;c<=c1;c++){const d=cache.get(c),s0=c*CH;const from=Math.max(a,s0),to=Math.min(b,s0+d.length);out.set(d.subarray(from-s0,to-s0),from-a)}return out};
const nCh=Math.ceil(len/CH);const skel=noSkel?null:pdfSkeleton(len,read,CH,nCh,ensure).catch(()=>{});
const first=await read(0,Math.min(len,CH));
const tr=new pdfjsLib.PDFDataRangeTransport(len,first);tr.requestDataRange=(b,e)=>{read(b,e).then(d=>tr.onDataRange(b,d)).catch(err=>{U.rdErr=err&&err.message||'erro';const l=$('rload');if(l)l.textContent='Não consegui ler esse arquivo do Drive ('+U.rdErr+'). Toque em Conectar ao Drive e tente de novo.'})};
const doc=await pdfjsLib.getDocument({...PDFX,range:tr,length:len,disableAutoFetch:!auto,disableStream:true,rangeChunkSize:CH}).promise;doc._skel=skel;return doc}
async function pdfSkeleton(len,read,CH,nCh,ensure){const td=new TextDecoder('latin1');const tail=td.decode(await read(Math.max(0,len-32768),len));
const mm=[...tail.matchAll(/startxref\s+(\d+)/g)].pop();if(!mm)return;let off=+mm[1];const offs=[];const seen=new Set();
for(let k=0;k<10&&off>0&&off<len&&!seen.has(off);k++){seen.add(off);let head=await read(off,Math.min(len,off+65536));let s=td.decode(head);
 if(/^\s*xref/.test(s)){let i=s.indexOf('xref')+4;const ws=()=>{while(i<s.length&&/\s/.test(s[i]))i++};
  for(let g=0;g<5000;g++){ws();if(s.startsWith('trailer',i))break;const m=/^(\d+)\s+(\d+)/.exec(s.slice(i,i+40));if(!m)break;i+=m[0].length;ws();const cnt=+m[2];
   if(i+cnt*20>s.length){head=await read(off,Math.min(len,off+i+cnt*20+4096));s=td.decode(head)}
   for(let e=0;e<cnt;e++){const ent=s.substr(i+e*20,20);if(ent[17]==='n')offs.push(+ent.slice(0,10))}i+=cnt*20}
  const tr=s.slice(i,i+4000);const pv=/\/Prev\s+(\d+)/.exec(tr);off=pv?+pv[1]:0}
 else{const d0=s.indexOf('<<'),st=s.indexOf('stream',d0);if(d0<0||st<0)break;const dict=s.slice(d0,st);
  const W=(/\/W\s*\[\s*(\d+)\s+(\d+)\s+(\d+)\s*\]/.exec(dict)||[]).slice(1).map(Number);const L=+((/\/Length\s+(\d+)(?!\s+\d+\s+R)/.exec(dict)||[])[1]||0);if(W.length<3||!L)break;
  const size=+((/\/Size\s+(\d+)/.exec(dict)||[])[1]||0);const idx=((/\/Index\s*\[([\d\s]+)\]/.exec(dict)||[])[1]||('0 '+size)).trim().split(/\s+/).map(Number);
  let ds=st+6;if(s[ds]==='\r')ds++;if(s[ds]==='\n')ds++;const raw=await read(off+ds,off+ds+L);let data=raw;
  if(/FlateDecode/.test(dict))data=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
  const pr=+((/\/Predictor\s+(\d+)/.exec(dict)||[])[1]||1),cols=+((/\/Columns\s+(\d+)/.exec(dict)||[])[1]||(W[0]+W[1]+W[2]));const rw=W[0]+W[1]+W[2];
  if(pr>=10){const out=new Uint8Array(Math.floor(data.length/(cols+1))*cols);let prev=new Uint8Array(cols);for(let r=0;r*(cols+1)<data.length&&(r+1)*cols<=out.length;r++){const f=data[r*(cols+1)];const row=data.subarray(r*(cols+1)+1,(r+1)*(cols+1));const cur=out.subarray(r*cols,(r+1)*cols);
   for(let x=0;x<cols;x++){const a=x>0?cur[x-1]:0,up=prev[x],c=x>0?prev[x-1]:0;let v=row[x];if(f===1)v+=a;else if(f===2)v+=up;else if(f===3)v+=(a+up)>>1;else if(f===4){const p=a+up-c,pa=Math.abs(p-a),pb=Math.abs(p-up),pc=Math.abs(p-c);v+=(pa<=pb&&pa<=pc)?a:(pb<=pc?up:c)}cur[x]=v&255}prev=cur}data=out}
  const num=(o,n)=>{let v=0;for(let q=0;q<n;q++)v=v*256+data[o+q];return v};let n=0;for(let p=0;p<idx.length;p+=2)n+=idx[p+1];
  for(let e=0;e<n&&(e+1)*rw<=data.length;e++){const t=W[0]?num(e*rw,W[0]):1;if(t===1)offs.push(num(e*rw+W[0],W[1]))}
  const pv=/\/Prev\s+(\d+)/.exec(dict);off=pv?+pv[1]:0}}
if(!offs.length)return;const so=[...new Set(offs)].filter(o=>o>0&&o<len).sort((a,b)=>a-b);const want=new Set();
for(let q=0;q<so.length;q++){const o=so[q],nx=q+1<so.length?so[q+1]:len;if(nx-o<=24576){const c0=Math.floor(o/CH),c1=Math.floor((nx-1)/CH);for(let c=c0;c<=c1;c++)want.add(c)}}
const list=[...want].sort((a,b)=>a-b).slice(0,600);const runs=[];list.forEach(c=>{const r=runs[runs.length-1];if(r&&c-r[1]<=2)r[1]=c;else runs.push([c,c])});
let qi=0;const worker=async()=>{while(qi<runs.length){const r=runs[qi++];await ensure(r[0],r[1]).catch(()=>{})}};await Promise.all(Array.from({length:4},worker))}
function domColor(c){const x=c.getContext('2d',{willReadFrequently:true});const d=x.getImageData(0,0,c.width,c.height).data;const b={};const st=Math.max(4,Math.floor(d.length/4/4000))*4;
for(let i=0;i<d.length;i+=st){const r=d[i],g=d[i+1],bl=d[i+2];const mx=Math.max(r,g,bl),mn=Math.min(r,g,bl);if(mx>235&&mn>215)continue;if(mx<25)continue;const sat=mx-mn;const k=(r>>5)+','+(g>>5)+','+(bl>>5);const e=b[k]||(b[k]={n:0,r:0,g:0,b:0});const wgt=1+sat/40;e.n+=wgt;e.r+=r*wgt;e.g+=g*wgt;e.b+=bl*wgt}
const top=Object.values(b).sort((a,c)=>c.n-a.n)[0];if(!top)return'#7D1023';let[r,g,bl]=[top.r/top.n,top.g/top.n,top.b/top.n];const lum=.3*r+.59*g+.11*bl;if(lum>150){const f=150/lum;r*=f;g*=f;bl*=f}
return'#'+[r,g,bl].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')}
/* HQs em .cbz/.cbr: as páginas são imagens dentro do arquivo */
const IMGX=/\.(jpe?g|png|webp|gif|bmp|avif)$/i;const RARZ='Esse .cbr está compactado no formato RAR, que o navegador não consegue abrir. Se puder, converta para .cbz ou PDF.';
const inflR=raw=>new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
const vint=(u,p)=>{let v=0,m=1;for(let i=p;i<u.length&&i<p+10;i++){const b=u[i];v+=(b&127)*m;m*=128;if(!(b&128))return[v,i+1-p]}return[NaN,1]};
const rarVer=u=>u[0]===0x52&&u[1]===0x61&&u[2]===0x72&&u[3]===0x21&&u[4]===0x1a&&u[5]===0x07?(u[6]===0?4:u[6]===1?5:0):0;
function rarParse(u,base,ver,start){const dv=new DataView(u.buffer,u.byteOffset,u.byteLength);const td=new TextDecoder('utf-8');const ents=[];let p=start-base;
for(let g=0;g<200000;g++){if(ver===4){if(p+7>u.length)return{ents,stop:base+p};const type=u[p+2],fl=dv.getUint16(p+3,true),hs=dv.getUint16(p+5,true);if(hs<7)return{ents,stop:null};if(p+hs>u.length)return{ents,stop:base+p};
 if(type===0x74){let pack=dv.getUint32(p+7,true);const method=u[p+25],ns=dv.getUint16(p+26,true);let no=p+32;if(fl&0x100){pack+=dv.getUint32(p+32,true)*4294967296;no+=8}let nb=u.subarray(no,no+ns);if(fl&0x200){const z=nb.indexOf(0);if(z>=0)nb=nb.subarray(0,z)}
  ents.push({hs0:base+p,name:td.decode(nb),stored:method===0x30,enc:!!(fl&4),dir:(fl&0xE0)===0xE0,start:base+p+hs,size:pack});p+=hs+pack}
 else if(type===0x7b)return{ents,stop:null};else p+=hs+((fl&0x8000)?dv.getUint32(p+7,true):0)}
else{if(p+12>u.length)return{ents,stop:base+p};let q=p+4;const[hs,l1]=vint(u,q);q+=l1;const hst=q;if(!(hs>0))return{ents,stop:null};if(hst+hs>u.length)return{ents,stop:base+p};
 const[type,l2]=vint(u,q);q+=l2;const[hf,l3]=vint(u,q);q+=l3;let ex=0,ds=0;if(hf&1){const r=vint(u,q);ex=r[0];q+=r[1]}if(hf&2){const r=vint(u,q);ds=r[0];q+=r[1]}
 if(type===2){const r1=vint(u,q);const ff=r1[0];q+=r1[1];q+=vint(u,q)[1];q+=vint(u,q)[1];if(ff&2)q+=4;if(ff&4)q+=4;const[ci,l4]=vint(u,q);q+=l4;q+=vint(u,q)[1];const[nl,l5]=vint(u,q);q+=l5;const name=td.decode(u.subarray(q,q+nl));
  let enc=false,e=hst+hs-ex;while(e<hst+hs){const[sz,a]=vint(u,e);if(!(sz>0))break;if(vint(u,e+a)[0]===1)enc=true;e+=a+sz}
  ents.push({hs0:base+p,name,stored:((ci>>7)&7)===0,enc,dir:!!(ff&1),start:base+hst+hs,size:ds})}
 else if(type===5)return{ents,stop:null};p=hst+hs+ds}}return{ents,stop:null}}
function zipEOCD(u){const dv=new DataView(u.buffer,u.byteOffset,u.byteLength);for(let i=u.length-22;i>=Math.max(0,u.length-65557);i--)if(dv.getUint32(i,true)===0x06054b50)return{size:dv.getUint32(i+12,true),off:dv.getUint32(i+16,true)};return null}
function zipParseCD(c){const v=new DataView(c.buffer,c.byteOffset,c.byteLength);const td=new TextDecoder('utf-8');const out=[];let p=0;
while(p+46<=c.length&&v.getUint32(p,true)===0x02014b50){const method=v.getUint16(p+10,true);let csize=v.getUint32(p+20,true);const us=v.getUint32(p+24,true);const nl=v.getUint16(p+28,true),xl=v.getUint16(p+30,true),cl=v.getUint16(p+32,true);let off=v.getUint32(p+42,true);const name=td.decode(c.subarray(p+46,p+46+nl));
let x=p+46+nl;const xe=x+xl;while(x+4<=xe){const id=v.getUint16(x,true),sz=v.getUint16(x+2,true);if(id===1){let q=x+4;if(us===0xFFFFFFFF)q+=8;if(csize===0xFFFFFFFF){csize=Number(v.getBigUint64(q,true));q+=8}if(off===0xFFFFFFFF)off=Number(v.getBigUint64(q,true))}x+=4+sz}
out.push({name,method,csize,off});p=xe+cl}return out}
const pageSort=l=>l.filter(e=>IMGX.test(e.name)&&!e.dir&&!/(^|\/)__MACOSX\//.test(e.name)&&!/(^|\/)\._/.test(e.name)).sort((a,b)=>natCmp(a.name,b.name));
function arcEntries(u){if(u[0]===0x25&&u[1]===0x50&&u[2]===0x44&&u[3]===0x46)return'pdf';let list;
if(u[0]===0x50&&u[1]===0x4b){const e=zipEOCD(u);if(!e)throw new Error('Arquivo .cbz incompleto ou corrompido.');const dv=new DataView(u.buffer,u.byteOffset,u.byteLength);
 list=pageSort(zipParseCD(u.subarray(e.off,e.off+e.size))).map(f=>({name:f.name,get:async()=>{const s=f.off+30+dv.getUint16(f.off+26,true)+dv.getUint16(f.off+28,true);const raw=u.subarray(s,s+f.csize);return f.method===8?new Uint8Array(await inflR(raw)):raw}}))}
else{const v=rarVer(u);if(!v)throw new Error('Não reconheci esse arquivo (não é PDF, .cbz nem .cbr).');const r=pageSort(rarParse(u,0,v,v===4?7:8).ents);if(r.some(e=>e.enc))throw new Error('Esse .cbr tem senha.');if(r.some(e=>!e.stored))return{rarz:1};
 list=r.map(f=>({name:f.name,get:async()=>u.subarray(f.start,f.start+f.size)}))}
if(!list.length)throw new Error('Não achei páginas (imagens) dentro desse arquivo.');return list}
function imgDoc(ents){const cache=new Map();
/* Páginas de imagem (.cbz/.cbr): guarda o arquivo da imagem (comprimido) e um <img> já decodificado; mostra como <img>, sem redesenhar em canvas */
const load=i=>{if(cache.has(i)){const v=cache.get(i);cache.delete(i);cache.set(i,v);return v}
 const p=ents[i].get().then(async d=>{const url=URL.createObjectURL(new Blob([d]));const im=new Image();im.decoding='async';im.src=url;try{await im.decode()}catch(e){await new Promise((r,j)=>{if(im.complete&&im.naturalWidth)return r();im.onload=r;im.onerror=()=>j(new Error('imagem'))})}return{url,im,w:im.naturalWidth||1,h:im.naturalHeight||1}});
 cache.set(i,p);p.catch(()=>cache.delete(i));
 while(cache.size>14){const k=cache.keys().next().value;const o=cache.get(k);cache.delete(k);setTimeout(()=>o.then(x=>URL.revokeObjectURL(x.url)).catch(()=>{}),15000)}return p};
return{numPages:ents.length,isImg:true,lazyThumbs:!!ents.lazy,warm(n){if(n>=1&&n<=ents.length)load(n-1).catch(()=>{})},
 async thumb(n,h){const x=await load(n-1);return createImageBitmap(x.im,{resizeHeight:h,resizeQuality:'medium'})},
 async getPage(n){const x=await load(n-1);return{img:x,getViewport:({scale})=>({width:x.w*scale,height:x.h*scale,scale}),cleanup(){},
  render:({canvasContext:c,viewport:vp})=>({promise:(async()=>{c.imageSmoothingQuality='high';c.fillStyle='#fff';c.fillRect(0,0,vp.width,vp.height);c.drawImage(x.im,0,0,vp.width,vp.height)})()})}},
 destroy(){cache.forEach(p=>p.then(x=>URL.revokeObjectURL(x.url)).catch(()=>{}));cache.clear()}}}
/* RAR comprimido: usa o UnRAR oficial compilado para o navegador (unrar.mjs + unrar.wasm, carregados só quando precisa) */
let unrP=null;const unrarLib=()=>unrP||(unrP=Promise.all([import('./unrar.mjs'),fetch('unrar.wasm').then(r=>{if(!r.ok)throw new Error('unrar');return r.arrayBuffer()})]).then(([m,w])=>({m,w})).catch(e=>{unrP=null;throw new Error('Não consegui carregar o leitor de .cbr. Abra o app com internet uma vez.')}));
async function unrarFiles(u,want){const{m,w}=await unrarLib();const ab=u.byteOffset===0&&u.byteLength===u.buffer.byteLength?u.buffer:u.slice().buffer;const ex=await m.createExtractorFromData({wasmBinary:w,data:ab});
const hs=[...ex.getFileList().fileHeaders].filter(h=>!h.flags.directory);const nz=x=>x.replace(/\\/g,'/').normalize('NFC').toLowerCase();let names;if(want==='all')names=hs.map(h=>h.name);else if(want==='last')names=hs.length?[hs[hs.length-1].name]:[];else if(want){const ws=want.map(nz);names=hs.filter(h=>ws.includes(nz(h.name))).map(h=>h.name);if(!names.length&&hs.length)names=[hs[hs.length-1].name]}else names=hs.filter(h=>IMGX.test(h.name)).map(h=>h.name);if(!names.length)return[];const{files}=ex.extract({files:names});const out=[];for(const f of files)if(f.extraction)out.push({name:f.fileHeader.name,data:f.extraction});return out}
/* Lista todos os arquivos de um .cbz/.cbr já baixado (inclusive RAR comprimido, via UnRAR) */
const ARCN=/\.(cbr|cbz|rar|zip)$/i;
async function arcList(u){if(u[0]===0x50&&u[1]===0x4b){const e=zipEOCD(u);if(!e)throw new Error('Arquivo .cbz incompleto ou corrompido.');const dv=new DataView(u.buffer,u.byteOffset,u.byteLength);
 return zipParseCD(u.subarray(e.off,e.off+e.size)).filter(f=>!/\/$/.test(f.name)).map(f=>({name:f.name,size:f.csize,get:async()=>{const s=f.off+30+dv.getUint16(f.off+26,true)+dv.getUint16(f.off+28,true);const raw=u.subarray(s,s+f.csize);return f.method===8?new Uint8Array(await inflR(raw)):raw}}))}
const v=rarVer(u);if(!v)throw new Error('Não reconheci esse arquivo (não é PDF, .cbz nem .cbr).');const r=rarParse(u,0,v,v===4?7:8).ents.filter(e=>!e.dir);if(r.some(e=>e.enc))throw new Error('Esse .cbr tem senha.');
if(r.every(e=>e.stored))return r.map(f=>({name:f.name,size:f.size,get:async()=>u.subarray(f.start,f.start+f.size)}));
const fs=await unrarFiles(u,'all');return fs.map(f=>({name:f.name,size:f.data.length,get:async()=>f.data}))}
/* Páginas de um arquivo; se for um "omnibus" (vários .cbr dentro de um), junta as páginas de todos */
async function arcPages(u,depth=0){const all=await arcList(u);let pages=pageSort(all);if(pages.length)return pages;
const nested=all.filter(e=>ARCN.test(e.name)).sort((a,b)=>natCmp(a.name,b.name));if(!nested.length||depth>0)throw new Error('Não achei páginas (imagens) dentro desse arquivo.');
for(const n of nested){const sub=await n.get();const ps=await arcPages(sub,1);pages=pages.concat(ps.map(p=>({...p,name:n.name+'/'+p.name})))}return pages}
/* Índice das páginas do .cbz: lido do fim do arquivo uma vez e guardado (até 80 volumes), para abrir de novo com um pedido só */
const ZCD=new Map();
function zcdGet(id){if(ZCD.has(id))return ZCD.get(id);try{const j=localStorage.getItem('zcd-'+id);if(j){const es=JSON.parse(j);ZCD.set(id,es);return es}}catch(e){}return null}
function zcdPut(id,es){ZCD.set(id,es);try{const ks=JSON.parse(localStorage.getItem('zcd-keys')||'[]').filter(k=>k!==id);ks.push(id);while(ks.length>80)localStorage.removeItem('zcd-'+ks.shift());localStorage.setItem('zcd-'+id,JSON.stringify(es));localStorage.setItem('zcd-keys',JSON.stringify(ks))}catch(e){}}
async function zipIndex(vol,hi=true){const c=zcdGet(vol.id);if(c&&c.length)return c;const len=vol.size;const rd=(a,b)=>fetchRange(vol.id,a,Math.min(len,b)-1,hi);const base=Math.max(0,len-65557);const tail=await rd(base,len);const e=zipEOCD(tail);if(!e||e.off===0xFFFFFFFF||e.size===0xFFFFFFFF)throw new Error('zip');
const cd=e.off>=base?tail.subarray(e.off-base,e.off-base+e.size):await rd(e.off,e.off+e.size);const es=pageSort(zipParseCD(cd)).map(f=>({name:f.name,off:f.off,csize:f.csize,method:f.method}));if(!es.length)throw new Error('sem imagens');zcdPut(vol.id,es);return es}
/* Depois de abrir um volume, já guarda o índice do próximo (um pedido pequeno), para ele abrir mais rápido */
function nextIdx(o){try{if(U.rd!==o)return;const w=W(o.id);if(!w||!w.vols)return;const vs=w.vols.filter(x=>x.v>o.v&&x.arc&&!x.zip).sort((a,b)=>a.v-b.v);const nv=vs[0];if(nv&&nv.size&&!zcdGet(nv.id))zipIndex(nv,false).catch(()=>{})}catch(e){}}
/* Cache das páginas de abertura neste aparelho: a 1ª página (e a página onde você parou) abre sem esperar a internet */
const PGC='estante-pg-v1';let pgcKs=null;const pgcK=(id,i)=>location.origin+'/__pg/'+encodeURIComponent(id)+'/'+i;
async function pgcGet(id,i){try{if(!('caches'in self))return null;const r=await (await caches.open(PGC)).match(pgcK(id,i));return r?new Uint8Array(await r.arrayBuffer()):null}catch(e){return null}}
async function pgcPut(id,i,d){try{if(!('caches'in self))return;const c=await caches.open(PGC);const k=pgcK(id,i);await c.put(k,new Response(d));if(!pgcKs)pgcKs=JSON.parse(localStorage.getItem('pgc-keys')||'[]');pgcKs=pgcKs.filter(x=>x!==k);pgcKs.push(k);while(pgcKs.length>360)await c.delete(pgcKs.shift());localStorage.setItem('pgc-keys',JSON.stringify(pgcKs))}catch(e){}}
/* Prepara em segundo plano o que você deve abrir: o volume que está lendo (na página onde parou) e o começo do próximo */
let warmBusy=false;async function warmReading(){if(warmBusy||!online()||U.rd)return;warmBusy=true;try{const ws=WORKS.filter(w=>w.src==='drive'&&w.vols&&S.prog[w.id]&&w.k!=='livro').sort((a,b)=>(S.prog[b.id].at||0)-(S.prog[a.id].at||0)).slice(0,6);
 for(const w of ws){if(U.rd)break;const p=S.prog[w.id];const vs=w.vols.filter(x=>x.arc&&!x.zip&&!/^(cbr|rar)$/.test(x.fx||'')).sort((a,b)=>a.v-b.v);const cur=vs.find(x=>x.v===p.v);const nx=vs.find(x=>x.v>p.v);
  for(const [vol,from] of [[cur,Math.max(1,p.pg||1)],[nx,1]]){if(!vol||!vol.size||U.rd)continue;try{const es=await zipIndex(vol,false);for(let n=from;n<from+3&&n<=es.length;n++){const i=n-1;if(await pgcGet(vol.id,i))continue;const f=es[i];let r=await fetchRange(vol.id,f.off,Math.min(vol.size,f.off+30+600+f.csize)-1,false);const dv=new DataView(r.buffer,r.byteOffset,r.byteLength);const st=30+dv.getUint16(26,true)+dv.getUint16(28,true);if(st+f.csize>r.length)r=await fetchRange(vol.id,f.off,f.off+st+f.csize-1,false);let d=r.subarray(st,st+f.csize);if(f.method===8)d=new Uint8Array(await inflR(d));await pgcPut(vol.id,i,d)}}catch(e){}}}}finally{warmBusy=false}}
async function lazyZipDoc(vol,p0){const len=vol.size;const rd=(a,b,hi=true)=>fetchRange(vol.id,a,Math.min(len,b)-1,hi);
/* primeira vez abrindo no começo: pede o índice (fim do arquivo) e o começo do arquivo ao mesmo tempo, para a capa não esperar o índice */
const spec=(!zcdGet(vol.id)&&(p0||1)===1)?rd(0,Math.min(len,1200000)).catch(()=>null):null;const es=await zipIndex(vol);
const keep=i=>i<3||(p0&&i>=p0-1&&i<=p0+2);
const getE=(f,i)=>async(hi=true)=>{const c=await pgcGet(vol.id,i);if(c)return c;const d0=await getRaw(f,hi);if(keep(i))pgcPut(vol.id,i,d0);return d0};
const getRaw=async(f,hi)=>{let r=null;if(spec){const sp=await spec;if(sp&&f.off+30+600+f.csize<=sp.length)r=sp.subarray(f.off,f.off+30+600+f.csize)}if(!r)r=await rd(f.off,f.off+30+600+f.csize,hi);const dv=new DataView(r.buffer,r.byteOffset,r.byteLength);const st=30+dv.getUint16(26,true)+dv.getUint16(28,true);if(st+f.csize>r.length)r=await rd(f.off,f.off+st+f.csize,hi);const d=r.subarray(st,st+f.csize);return f.method===8?new Uint8Array(await inflR(d)):d};
const ents=es.map((f,i)=>{const g=getE(f,i);return{name:f.name,size:f.csize,get:()=>g(true),getLow:()=>g(false)}});ents.lazy=1;return imgDoc(ents)}
function pagePreview(o,vol){pdfPageJpeg(vol,o.pg||1).then(jpg=>{if(U.rd!==o||o.doc)return;const url=URL.createObjectURL(new Blob([jpg],{type:'image/jpeg'}));o.prevUrl=url;setTimeout(()=>URL.revokeObjectURL(url),120000);
 const st=document.querySelector('#reader .stage2');if(!st)return;const im=document.createElement('img');im.className='rprev';im.alt='';im.src=url;st.prepend(im);const l=$('rload');if(l)l.classList.add('rload-sm')}).catch(()=>{})}
async function docFrom(vol,buf){const u=new Uint8Array(buf.slice?buf.slice(0):buf);if(vol.arc&&!(u[0]===0x25&&u[1]===0x50&&u[2]===0x44&&u[3]===0x46)){const ps=await arcPages(u);return imgDoc(ps)}await pdfReady();return pdfjsLib.getDocument({...PDFX,data:u}).promise}
/* RAR mínimo para tirar só a capa: cabeçalho principal limpo + do primeiro arquivo até a imagem da capa */
const crc32=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=t[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}})();
function rarMini(v,head,fh,body){let pre;if(v===5){let af=0;try{let q=12;q+=vint(head,q)[1];q+=vint(head,q)[1];const[hf,l]=vint(head,q);q+=l;if(hf&1)q+=vint(head,q)[1];if(hf&2)q+=vint(head,q)[1];af=vint(head,q)[0]&4}catch(e){}const hd=new Uint8Array([3,1,0,af]);const c=crc32(hd);pre=new Uint8Array(8+4+hd.length);pre.set([0x52,0x61,0x72,0x21,0x1a,0x07,0x01,0x00]);new DataView(pre.buffer).setUint32(8,c,true);pre.set(hd,12)}else pre=head.subarray(0,fh);
const out=new Uint8Array(pre.length+body.length);out.set(pre);out.set(body,pre.length);return out}
async function coverFromArcBytes(id,u){const ps=await arcPages(u);if(!ps.length)throw new Error('sem imagens');await coverFromImg(id,await ps[0].get())}
async function arcCover(vol){const buf=await idb.get('pdf',vol.id).catch(()=>null);if(buf){const d=await docFrom(vol,buf);try{await coverFromDoc(vol.id,d)}finally{d.destroy&&d.destroy()}return}
if(!online())throw new Error('offline');const len=vol.size;const rd=(a,b)=>fetchRange(vol.id,a,Math.min(len,b)-1);const head=await rd(0,65536);let img;
if(head[0]===0x25&&head[1]===0x50){vol.arc=0;return genCover(vol)}
if(head[0]===0x50&&head[1]===0x4b){const base=len<=65536?0:Math.max(0,len-65557);const tail=base===0?head:await rd(base,len);const e=zipEOCD(tail);if(!e)throw new Error('zip');
 const cd=e.off>=base?tail.subarray(e.off-base,e.off-base+e.size):await rd(e.off,e.off+e.size);const all=zipParseCD(cd);let es=pageSort(all);let nestedArc=false;
 if(!es.length){es=all.filter(x=>ARCN.test(x.name)&&x.csize<150e6).sort((a,b)=>natCmp(a.name,b.name));nestedArc=true}if(!es.length)throw new Error('sem imagens');const f=es[0];
 let r=await rd(f.off,f.off+30+1024+f.csize);let dv=new DataView(r.buffer,r.byteOffset,r.byteLength);const st=30+dv.getUint16(26,true)+dv.getUint16(28,true);if(st+f.csize>r.length)r=await rd(f.off,f.off+st+f.csize);
 img=r.subarray(st,st+f.csize);if(f.method===8)img=new Uint8Array(await inflR(img));if(nestedArc)return coverFromArcBytes(vol.id,img)}
else{const v=rarVer(head);if(!v)throw new Error('formato');let b2=head,base=0,st=v===4?7:8,found=null,first=null,nested=null;
 for(let hop=0;hop<40;hop++){const r=rarParse(b2,base,v,st);for(const e of r.ents){if(e.dir)continue;if(!first)first=e;if(IMGX.test(e.name)){found=e;break}if(!nested&&ARCN.test(e.name)&&e.size<150e6)nested=e}if(found||r.stop==null)break;if(nested&&hop>3)break;st=base=r.stop;b2=await rd(base,base+65536)}
 const tgt=found||nested;if(!tgt)throw new Error('sem imagens');if(tgt.enc)throw new Error('senha');
 let data;if(tgt.stored)data=await rd(tgt.start,tgt.start+tgt.size);
 else{const fh=first.hs0;if(tgt.start+tgt.size-fh>200e6)throw new Error('grande demais para tirar a capa');const body=await rd(fh,tgt.start+tgt.size);let out;try{out=await unrarFiles(rarMini(v,head,fh,body),'last')}catch(e){throw new Error('rar: '+(e&&e.message||e))}if(!out.length)throw new Error('rar: nada extraído');data=out[0].data}
 if(!found)return coverFromArcBytes(vol.id,data);img=data}
await coverFromImg(vol.id,img)}
async function coverFromImg(id,data){const b=await createImageBitmap(new Blob([data]));const c=document.createElement('canvas');c.width=360;c.height=Math.round(b.height*360/b.width);c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close&&b.close();
const rec={img:c.toDataURL('image/jpeg',.8),color:domColor(c)};await idb.put('cov',id,rec);U.cov[id]=rec;return rec}
async function coverFromDoc(id,doc){const pg=await doc.getPage(1);const v=pg.getViewport({scale:1});const sc=360/v.width;const vp=pg.getViewport({scale:sc});const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;const rec={img:c.toDataURL('image/jpeg',.8),color:domColor(c)};await idb.put('cov',id,rec);U.cov[id]=rec;return rec}
/* Capa rápida: lê só o índice do PDF e a imagem da 1ª página (uns 6 pedidos), sem baixar o volume */
const inflateZ=async u=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
function pngUnpred(data,cols){const out=new Uint8Array(Math.floor(data.length/(cols+1))*cols);let prev=new Uint8Array(cols);for(let r=0;(r+1)*(cols+1)<=data.length;r++){const f=data[r*(cols+1)];const row=data.subarray(r*(cols+1)+1,(r+1)*(cols+1));const cur=out.subarray(r*cols,(r+1)*cols);
for(let x=0;x<cols;x++){const a=x>0?cur[x-1]:0,up=prev[x],c=x>0?prev[x-1]:0;let v=row[x];if(f===1)v+=a;else if(f===2)v+=up;else if(f===3)v+=(a+up)>>1;else if(f===4){const p=a+up-c,pa=Math.abs(p-a),pb=Math.abs(p-up),pc=Math.abs(p-c);v+=(pa<=pb&&pa<=pc)?a:(pb<=pc?up:c)}cur[x]=v&255}prev=cur}return out}
const dictOf=(s,key)=>{const m=new RegExp('/'+key+'\\s*(<<|(\\d+)\\s+\\d+\\s+R)').exec(s);if(!m)return null;if(m[2])return{ref:+m[2]};let i=m.index+m[0].length,d=1;const st=i;while(i<s.length&&d>0){if(s.startsWith('<<',i)){d++;i+=2}else if(s.startsWith('>>',i)){d--;i+=2}else i++}return{dict:s.slice(st,i-2)}};
const refOf=(s,key)=>{const m=new RegExp('/'+key+'\\s+(\\d+)\\s+\\d+\\s+R').exec(s);return m?+m[1]:null};
async function pdfObjects(vol){const len=vol.size;const td=new TextDecoder('latin1');const rd=(a,b)=>fetchRange(vol.id,a,Math.min(len,b)-1);
const tA=Math.max(0,len-65536);const tB=await rd(tA,len);const tail=td.decode(tB);const at=(a,n)=>a>=tA&&a+n<=len?Promise.resolve(tB.subarray(a-tA,a-tA+n)):rd(a,a+n);
const mm=[...tail.matchAll(/startxref\s+(\d+)/g)].pop();if(!mm)throw new Error('sem xref');const off={},cmp={};let root=null,x=+mm[1];const seen=new Set();
for(let k=0;k<8&&x>0&&x<len&&!seen.has(x);k++){seen.add(x);let b=await at(x,Math.min(65536,len-x));let s=td.decode(b);let trl='';
 if(/^\s*xref/.test(s)){let i=s.indexOf('xref')+4;const ws=()=>{while(i<s.length&&/\s/.test(s[i]))i++};
  for(let g=0;g<5000;g++){ws();if(s.startsWith('trailer',i))break;const m=/^(\d+)\s+(\d+)/.exec(s.slice(i,i+40));if(!m)break;i+=m[0].length;ws();const st=+m[1],cnt=+m[2];
   if(i+cnt*20>s.length){b=await at(x,Math.min(len-x,i+cnt*20+4096));s=td.decode(b)}for(let e=0;e<cnt;e++){const en=s.substr(i+e*20,20);if(en[17]==='n'&&off[st+e]==null&&cmp[st+e]==null)off[st+e]=+en.slice(0,10)}i+=cnt*20}trl=s.slice(i,i+4000)}
 else{const d0=s.indexOf('<<'),sp=s.indexOf('stream',d0);if(d0<0||sp<0)break;const dict=s.slice(d0,sp);trl=dict;const W=(/\/W\s*\[\s*(\d+)\s+(\d+)\s+(\d+)\s*\]/.exec(dict)||[]).slice(1).map(Number);const L=+((/\/Length\s+(\d+)(?!\s+\d+\s+R)/.exec(dict)||[])[1]||0);if(W.length<3||!L)break;
  const size=+((/\/Size\s+(\d+)/.exec(dict)||[])[1]||0);const idx=((/\/Index\s*\[([\d\s]+)\]/.exec(dict)||[])[1]||('0 '+size)).trim().split(/\s+/).map(Number);let ds=sp+6;if(s[ds]==='\r')ds++;if(s[ds]==='\n')ds++;
  let data=await at(x+ds,L);if(/FlateDecode/.test(dict))data=await inflateZ(data);const pr=+((/\/Predictor\s+(\d+)/.exec(dict)||[])[1]||1);const rw=W[0]+W[1]+W[2];if(pr>=10)data=pngUnpred(data,+((/\/Columns\s+(\d+)/.exec(dict)||[])[1]||rw));
  const num=(o,n)=>{let v=0;for(let q=0;q<n;q++)v=v*256+data[o+q];return v};let e=0;for(let p=0;p<idx.length;p+=2){for(let q=0;q<idx[p+1]&&(e+1)*rw<=data.length;q++,e++){const on=idx[p]+q;const t=W[0]?num(e*rw,W[0]):1;if(off[on]!=null||cmp[on]!=null)continue;if(t===1)off[on]=num(e*rw+W[0],W[1]);else if(t===2)cmp[on]=[num(e*rw+W[0],W[1]),num(e*rw+W[0]+W[1],W[2])]}}}
 if(!root){const r=/\/Root\s+(\d+)\s+\d+\s+R/.exec(trl);if(r)root=+r[1]}const pv=/\/Prev\s+(\d+)/.exec(trl);x=pv?+pv[1]:0}
const stm={};async function obj(n){if(off[n]!=null){const a=off[n];const b=await at(a,Math.min(16384,len-a));const s=td.decode(b);const i=s.indexOf('obj');const e1=s.indexOf('endobj');const st=s.indexOf('stream',i);const isS=st>0&&(e1<0||st<e1);let sa=null;if(isS){let d=st+6;if(s[d]==='\r')d++;if(s[d]==='\n')d++;sa=a+d}return{body:s.slice(i+3,isS?st:(e1>0?e1:s.length)),sa}}
 if(cmp[n]){const[sn]=cmp[n];if(!stm[sn]){const o=await obj(sn);const L=await lenOf(o.body);const txt=td.decode(await inflateZ(await rd(o.sa,o.sa+L)));const N=+/\/N\s+(\d+)/.exec(o.body)[1],F=+/\/First\s+(\d+)/.exec(o.body)[1];const ns=txt.slice(0,F).trim().split(/\s+/).map(Number);const objs={};for(let q=0;q<N;q++){objs[ns[2*q]]=txt.slice(F+ns[2*q+1],q+1<N?F+ns[2*q+3]:txt.length)}stm[sn]=objs}return{body:stm[sn][n]||'',sa:null}}
 throw new Error('objeto '+n)}
async function lenOf(body){const m=/\/Length\s+(\d+)(\s+\d+\s+R)?/.exec(body);if(!m)return 0;if(m[2]){const o=await obj(+m[1]);return +o.body.trim().split(/\s+/)[0]}return +m[1]}
return{root,obj,lenOf,rd}}
async function pdfPageJpeg(vol,n,P){P=P||await pdfObjects(vol);if(!P.root)throw new Error('sem raiz');const cat=(await P.obj(P.root)).body;let node=(await P.obj(refOf(cat,'Pages'))).body;let res=null;n=Math.max(1,n||1);
for(let d=0;d<40;d++){const r=dictOf(node,'Resources');if(r)res=r;if(/\/Type\s*\/Page(?![a-z])/.test(node))break;const km=/\/Kids\s*\[([^\]]*)\]/.exec(node);if(!km)throw new Error('sem páginas');const kids=[...km[1].matchAll(/(\d+)\s+\d+\s+R/g)].map(m=>+m[1]);let next=null;
 for(const k of kids){const kb=(await P.obj(k)).body;if(/\/Type\s*\/Pages/.test(kb)){const c=+((/\/Count\s+(\d+)/.exec(kb)||[])[1]||0);if(n<=c){next=kb;break}n-=c}else{if(n===1){next=kb;break}n--}}if(!next)throw new Error('página fora');node=next}
const own=dictOf(node,'Resources');if(own)res=own;
if(!res)throw new Error('sem recursos');let rs=res.ref?(await P.obj(res.ref)).body:res.dict;let xo=dictOf(rs,'XObject');if(!xo)throw new Error('sem imagem');let xs=xo.ref?(await P.obj(xo.ref)).body:xo.dict;
let refs=[...xs.matchAll(/\/[^\s/<>\[\]()]+\s+(\d+)\s+\d+\s+R/g)].map(m=>+m[1]).slice(0,8);let best=null;
for(let pass=0;pass<2&&!best;pass++){for(const r of refs){const o=await P.obj(r);if(/\/Subtype\s*\/Form/.test(o.body)&&pass===0){const fr=dictOf(o.body,'Resources');if(fr){const fb=fr.ref?(await P.obj(fr.ref)).body:fr.dict;const fx=dictOf(fb,'XObject');if(fx){const fxs=fx.ref?(await P.obj(fx.ref)).body:fx.dict;refs=refs.concat([...fxs.matchAll(/\/[^\s/<>\[\]()]+\s+(\d+)\s+\d+\s+R/g)].map(m=>+m[1]))}}continue}
 if(!/\/Subtype\s*\/Image/.test(o.body))continue;const Wd=+((/\/Width\s+(\d+)/.exec(o.body)||[])[1]||0),Hd=+((/\/Height\s+(\d+)/.exec(o.body)||[])[1]||0);if(!best||Wd*Hd>best.a)best={o,a:Wd*Hd}}}
if(!best)throw new Error('sem imagem');const fl=(/\/Filter\s*(\[[^\]]*\]|\/\w+)/.exec(best.o.body)||[])[1]||'';if(!/DCTDecode/.test(fl)||/Flate|LZW|JPX|JBIG/.test(fl))throw new Error('formato '+fl);
const L=await P.lenOf(best.o.body);return P.rd(best.o.sa,best.o.sa+L)}
async function fastCover(vol){const jpg=await pdfPageJpeg(vol,1);const bmp=await createImageBitmap(new Blob([jpg],{type:'image/jpeg'}));
const sc=360/bmp.width;const c=document.createElement('canvas');c.width=360;c.height=Math.round(bmp.height*sc);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);bmp.close&&bmp.close();
const rec={img:c.toDataURL('image/jpeg',.8),color:domColor(c)};await idb.put('cov',vol.id,rec);U.cov[vol.id]=rec;return rec}
async function genCover(vol){if(U.cov[vol.id])return;if(vol.arc)return arcCover(vol);
if(!vol.zip&&vol.size>12e6&&online()){const has=await idb.get('pdf',vol.id).catch(()=>null);if(!has){try{await fastCover(vol);return}catch(e){}}}
await pdfReady();if(!window.pdfjsLib)return;
const buf=await idb.get('pdf',vol.id).catch(()=>null);let doc;if(buf)doc=await pdfjsLib.getDocument({...PDFX,data:new Uint8Array(buf.slice(0))}).promise;else{if(!online())throw new Error('offline');doc=vol.zip?await pdfjsLib.getDocument({...PDFX,data:new Uint8Array(await zipEntry(vol))}).promise:vol.size&&vol.size<=12e6?await pdfjsLib.getDocument({...PDFX,data:new Uint8Array(await volBytes(vol))}).promise:await rangeDoc(vol,false,false,true)}
try{await Promise.race([coverFromDoc(vol.id,doc),new Promise((_,j)=>setTimeout(()=>j(new Error('demorou')),45000))])}finally{doc.destroy&&doc.destroy()}}
/* Capas compartilhadas: a capa gerada num aparelho vai para o Drive (capas.json) e os outros só baixam */
U.pack=null;let packId=null,packMod='',packDirty=0,packT=null;
const smallCov=src=>new Promise(res=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=210;c.height=Math.round(im.height*210/im.width)||300;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.72))};im.onerror=()=>res(null);im.src=src});
async function packAdd(id){const r=U.cov[id];if(!r||!U.pack||U.pack[id])return;const sm=await smallCov(r.img);if(!sm)return;U.pack[id]=[sm,r.color];packDirty++;clearTimeout(packT);packT=setTimeout(packPush,packDirty>40?5000:45000)}
const libVolIds=()=>{const ids=new Set();(S.lib||[]).forEach(w=>(w.vols||[]).forEach(v=>ids.add(v.id)));return ids};
async function packPull(){try{const fs=await listQ("name='capas.json' and trashed=false",'&spaces=appDataFolder');const pk=U.pack||{};
if(fs.length){packId=fs[0].id;packMod=fs[0].modifiedTime||'';const j=await(await gd(`files/${packId}?alt=media`)).json();const c=j.c||{};let n=0;
 for(const[id,v]of Object.entries(c)){pk[id]=v;if(!U.cov[id]){const rec={img:v[0],color:v[1]};U.cov[id]=rec;idb.put('cov',id,rec).catch(()=>{});n++}}if(n)render()}
U.pack=pk;const ids=libVolIds();for(const id of Object.keys(U.cov))if(ids.has(id)&&!pk[id])await packAdd(id)}catch(e){console.warn('capas',e);U.pack=U.pack||{}}}
async function packPush(){if(!packDirty||!online()||!U.pack)return;const ids=libVolIds();
try{if(packId){const m=await(await gd(`files/${packId}?fields=modifiedTime`)).json();if(m.modifiedTime&&m.modifiedTime!==packMod){const j=await(await gd(`files/${packId}?alt=media`)).json();Object.entries(j.c||{}).forEach(([k,v])=>{if(!U.pack[k])U.pack[k]=v;if(!U.cov[k]){U.cov[k]={img:v[0],color:v[1]};idb.put('cov',k,U.cov[k]).catch(()=>{})}})}}
 const c={};Object.entries(U.pack).forEach(([k,v])=>{if(ids.has(k))c[k]=v});const body=JSON.stringify({v:1,c});packDirty=0;
 if(packId){const r=await gd(`https://www.googleapis.com/upload/drive/v3/files/${packId}?uploadType=media&fields=modifiedTime`,{method:'PATCH',headers:{'Content-Type':'application/json'},body});packMod=(await r.json()).modifiedTime||''}
 else{const bd='estc'+Date.now();const mp=`--${bd}\r\nContent-Type: application/json\r\n\r\n${JSON.stringify({name:'capas.json',parents:['appDataFolder']})}\r\n--${bd}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${bd}--`;
  const r=await gd('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,modifiedTime',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+bd},body:mp});const j=await r.json();packId=j.id;packMod=j.modifiedTime||''}}catch(e){console.warn('capas push',e);packDirty++}}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&packDirty)packPush()});
const covQ=[];let covRun=false;U.covErr={};
function queueCovers(vols,front){(front?vols.slice().reverse():vols).forEach(v=>{if(!U.cov[v.id]&&!covQ.includes(v)){front?covQ.unshift(v):covQ.push(v)}});runCovers()}
async function runCovers(){if(covRun)return;covRun=true;let n=0;
const wk=async()=>{while(covQ.length&&online()){while(U.rd)await sleep(1500);if(!tok||Date.now()>tokExp-60000)break;const v=covQ.shift();if(!v||(U.covFail[v.id]||0)>=2)continue;try{await genCover(v);n++;packAdd(v.id);if(n%3===0)render()}catch(e){U.covFail[v.id]=(U.covFail[v.id]||0)+1;U.covErr[v.id]=e&&e.message||'erro'}}};
await Promise.all([wk(),wk(),wk()]);covRun=false;if(n)render()}
function wantFileCovers(){if(!online())return;const ws=S.lib.filter(w=>w.vols&&w.vols.length);const ok=w=>x=>x&&(capPref(w)==='arquivo'||!mdCov(w,x.v));
const firsts=w=>w.cap?volGroups(w).map(g=>w.vols.find(x=>x.v===g.chs[0])).filter(Boolean):w.vols;
queueCovers(ws.map(w=>w.vols[0]).filter((x,i)=>ok(ws[i])(x)));ws.forEach(w=>queueCovers(firsts(w).filter(ok(w))));mdAll()}
const capaSrc=w=>S.covers[w.id]?'personalizada':((S.ovr[w.id]||{}).capa||S.set.capaPadrao);
const volCover=(w,v)=>{if(S.covers[w.id])return S.covers[w.id];const src=capaSrc(w);const fv=w.vols&&(w.vols.find(x=>x.v===v)||w.vols[0]);const f=fv&&U.cov[fv.id]&&U.cov[fv.id].img;const md=fv?mdCov(w,fv.v):null;const site=w.cover&&/^https:\/\//.test(w.cover)?w.cover:null;const ex=(S.ovr[w.id]||{}).capa||S.set.capaPadrao||'site';if(ex==='arquivo')return f||null;if(fv&&((S.ovr[w.id]||{}).vpdf||[]).includes(fv.v))return f||md||site;return md||f||site};
const serColor=w=>{const f=w.vols&&w.vols[0]&&U.cov[w.vols[0].id];return capaSrc(w)!=='site'&&f?f.color:w.c};
/* Estante em módulos agrupados */
const grpOf=()=>{const g=U.group||'tipo';return g==='tipo'&&U.ltab!=='all'?'alfa':g};
const stOf=e=>{if(e.coll){const ss=e.ws.map(stOf);return ss.includes('Lendo')?'Lendo':ss.every(x=>x==='Concluídos')?'Concluídos':'Não iniciados'}const p=S.prog[e.id];const done=p&&(e.k==='livro'?p.pg>=e.pp:p.read>=e.n);return done?'Concluídos':p?'Lendo':'Não iniciados'};
function groupsOf(list){const g=grpOf();const map=new Map();const add=(k,w)=>{if(!map.has(k))map.set(k,[]);map.get(k).push(w)};
list.forEach(w=>{if(g==='tipo')add({manga:'Mangás',hq:'HQs',livro:'Livros'}[w.k],w);else if(g==='alfa')add('A–Z',w);else if(g==='genero')add(w.g||'Sem gênero',w);
else if(g==='status')add(stOf(w),w);
else{const r=w.coll?Math.max(0,...w.ws.map(x=>S.rate[x.id]||0)):S.rate[w.id];add(r?'★'.repeat(r):'Sem nota',w)}});
map.forEach(l=>l.sort((a,b)=>natCmp(a.t,b.t)));const TO=['Mangás','HQs','Livros'],SO=['Lendo','Não iniciados','Concluídos'];
return[...map.entries()].sort((a,b)=>g==='tipo'?TO.indexOf(a[0])-TO.indexOf(b[0]):g==='nota'?b[0].localeCompare(a[0]):g==='status'?SO.indexOf(a[0])-SO.indexOf(b[0]):g==='genero'?natCmp(a[0],b[0]):0)}
function modules(list){const mainW=($('main').clientWidth||900)-(innerWidth<600?40:110);const cols=U.face==='box'?1:(mainW>=1080?2:1);const mw=Math.floor((mainW-18*(cols-1))/cols)-(innerWidth<600?50:70);
const lbl={tipo:'Tipo',alfa:'Ordem alfabética',genero:'Gênero',status:'Status',nota:'Nota'}[grpOf()];
return`<div class="mods" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${groupsOf(list).map(([n,ws])=>`<section class="mod"><div class="mhd"><span class="pill">${grpOf()==='alfa'?lbl:lbl+' · '+esc(n)}</span><span class="small">${ws.length} ${ws.length===1?'item':'itens'}</span></div>${bookcase(ws,mw)}</section>`).join('')}</div>`}
/* Voz (Web Speech API do navegador) */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null;
if(SR)dict={start(){return new Promise((res,rej)=>{try{rec=new SR();rec.lang='pt-BR';rec.interimResults=true;rec.continuous=false;
rec.onresult=e=>{let fin='',part='';for(const r of e.results){if(r.isFinal)fin+=r[0].transcript;else part+=r[0].transcript}const k=$('kv');if(!k)return;if(part)k.placeholder=part;if(fin){k.value=(k.value+' '+fin).trim();parseSpeech(k.value)}};
rec.onstart=()=>{listening=true;micUi()};rec.onend=()=>{listening=false;micUi()};rec.onerror=e=>{listening=false;micUi();if(e.error==='not-allowed'){const s=$('ks');if(s)s.textContent='Microfone não autorizado. Pode digitar.'}};rec.start();res()}catch(e){rej(e)}})},stop(){rec&&rec.stop();return Promise.resolve()}};
function micUi(){const b=$('mic');if(b){b.style.background=listening?'var(--wine)':'';b.style.color=listening?'#fff':''}const st=$('ks');if(st&&listening)st.textContent='Ouvindo… fale a obra e a página.'}
/* Configurações: aparência, leitura, capas por obra */
const DEF_SET={tema:'auto',capaPadrao:'site',leitura:{modoManga:'rtl',modoHq:'ltr',modoLivro:'web',modoWebtoon:'web',escala:'tela',fundo:'preto',zonas:'lr',inverter:false,dupla:'nunca',capaSozinha:true,cortar:false,numero:false,telaCheia:true,noturna:false,nlInt:60,nlDim:0,telaLigada:true,baixarProximo:true,qualidade:'normal',cinza:false,inverterCores:false,brilho:100,margem:0,anim:true,pularFim:false}};
S.set=Object.assign({},DEF_SET,S.set||{});S.set.leitura=Object.assign({},DEF_SET.leitura,(S.set&&S.set.leitura)||{});if(!S.numV){S.set.leitura.numero=false;S.numV=1}S.ovr=S.ovr||{};S.fav=S.fav||{};if(S.set.leitura.fundo==='cinza')S.set.leitura.fundo='preto';if(S.duplaV!==1){S.set.leitura.dupla='nunca';S.duplaV=1;setTimeout(()=>{try{saveLocal()}catch(e){}},1500)}if(S.capV!==2){S.set.capaPadrao='site';Object.values(S.ovr).forEach(o=>{if(o&&o.capa)delete o.capa});S.capV=2;setTimeout(()=>{try{save()}catch(e){}},2500)}
function applyTheme(){const t=S.set.tema;if(t==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t==='escuro'?'dark':'light'}
applyTheme();
const getP=p=>p.split('.').reduce((o,k)=>o&&o[k],S.set);
function setP(p,v){const ks=p.split('.');let o=S.set;ks.slice(0,-1).forEach(k=>o=o[k]);o[ks[ks.length-1]]=v;saveLocal();if(p==='tema')applyTheme();
if(U.rd&&U.rd.doc){if(/fundo/.test(p))$('reader').style.background=rdBg();if(/zonas|inverter/.test(p))return;drawPages()}}
const sel=(p,arr)=>`<select data-set="${p}">${opt(arr,String(getP(p)))}</select>`;
const chk=(p,l)=>`<label class="sw"><input type="checkbox" data-set="${p}"${getP(p)?' checked':''}><span>${l}</span></label>`;
const rng=(p,a,b,s,u)=>`<label class="rg"><input type="range" data-set="${p}" min="${a}" max="${b}" step="${s}" value="${getP(p)}"><b>${getP(p)}${u}</b></label>`;
const ZONAS=[['lr','Direita e esquerda'],['l','Em L'],['kindle','Estilo Kindle'],['bordas','Bordas'],['off','Desligado (só deslizar)']];
/* Luz noturna: uma camada de cor MULTIPLICADA sobre a página (o branco do papel fica creme quente, o preto continua preto,
   nenhum pixel do arquivo é alterado). A cor segue a luz de uma lâmpada: 6500K (neutro) → 2400K (bem quente). Padrão 60 ≈ 4000K. */
function kelvinRGB(k){const t=k/100;let r,g,b;if(t<=66){r=255;g=99.4708025861*Math.log(t)-161.1195681661;b=t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307}else{r=329.698727446*Math.pow(t-60,-0.1332047592);g=288.1221695283*Math.pow(t-60,-0.0755148492);b=255}
 const c=x=>Math.max(0,Math.min(255,Math.round(x)));return[c(r),c(g),c(b)]}
const nlK=i=>Math.round(6500-(Math.max(0,Math.min(100,i))/100)*4100);
const nlColor=i=>{const[r,g,b]=kelvinRGB(nlK(i));return`rgb(${r},${g},${b})`};
function applyNight(){const n=$('rnight'),d=$('rdim');const on=!!L().noturna;if(n){n.style.background=nlColor(L().nlInt??60);n.classList.toggle('on',on)}if(d){d.style.opacity=on?(L().nlDim||0)/100:0}
 document.querySelectorAll('.nlbtn').forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);const s=b.querySelector('small');if(s)s.textContent=on?'Ligada':'Desligada'});
 document.querySelectorAll('.nlprev i').forEach(x=>{x.style.background=nlColor(L().nlInt??60);x.style.opacity=1});document.querySelectorAll('.nlprev u').forEach(x=>x.style.opacity=(L().nlDim||0)/100)}
const nightCtl=()=>`<div class="nlwrap"><button type="button" class="nlbtn${L().noturna?' on':''}" aria-pressed="${!!L().noturna}" title="Toque para ligar ou desligar. Segure para personalizar."><span class="nlic" aria-hidden="true">☾</span><span><b>Luz noturna</b><small>${L().noturna?'Ligada':'Desligada'}</small></span><em>segure para ajustar</em></button>
<div class="nlcfg" hidden><div class="nlprev" aria-hidden="true"><span><i></i><u></u></span><p>Prévia</p></div>
<div class="nlrow">Calor da cor ${rng('leitura.nlInt',10,100,5,'')}</div><div class="nlrow">Escurecer ${rng('leitura.nlDim',0,60,5,'%')}</div>
<button type="button" class="rbtn nlreset">Voltar ao padrão</button></div></div>`;
(()=>{let t=0,long=false;const cfg=b=>b.closest('.nlwrap').querySelector('.nlcfg');
 document.addEventListener('pointerdown',e=>{const b=e.target.closest('.nlbtn');if(!b)return;long=false;clearTimeout(t);t=setTimeout(()=>{long=true;const c=cfg(b);c.hidden=!c.hidden;if(navigator.vibrate)navigator.vibrate(15);applyNight()},500)});
 ['pointerup','pointercancel','pointerleave'].forEach(ev=>document.addEventListener(ev,()=>clearTimeout(t)));
 document.addEventListener('contextmenu',e=>{if(e.target.closest('.nlbtn'))e.preventDefault()});
 document.addEventListener('click',e=>{const b=e.target.closest('.nlbtn');if(b){e.preventDefault();e.stopPropagation();if(long){long=false;return}setP('leitura.noturna',!L().noturna);applyNight();return}
  const r=e.target.closest('.nlreset');if(r){setP('leitura.nlInt',60);setP('leitura.nlDim',0);r.closest('.nlcfg').querySelectorAll('input[type=range]').forEach(x=>{x.value=x.dataset.set==='leitura.nlInt'?60:0;const o=x.parentNode.querySelector('b');if(o)o.textContent=x.value+(x.dataset.set==='leitura.nlDim'?'%':'')});applyNight()}},true);
 document.addEventListener('input',e=>{if(/^leitura\.nl/.test(e.target.dataset.set||'')){setP(e.target.dataset.set,+e.target.value);applyNight()}});})();
function leituraForm(compact){const M=MODES;return`${nightCtl()}<div class="fgrid">
${compact?'':`<label>Mangá ${sel('leitura.modoManga',M)}</label><label>HQ ${sel('leitura.modoHq',M)}</label><label>Webtoon ${sel('leitura.modoWebtoon',M)}</label><label>Livro em PDF ${sel('leitura.modoLivro',M)}</label>`}
<label>Escala da página ${sel('leitura.escala',SCALES)}</label><label>Qualidade da imagem ${sel('leitura.qualidade',[['normal','Normal (recomendado)'],['alta','Alta (mais nítida, mais lenta)'],['leve','Leve (mais rápida)']])}</label><label>Cor de fundo ${sel('leitura.fundo',[['preto','Preto'],['branco','Branco']])}</label>
<label>Zonas de toque ${sel('leitura.zonas',ZONAS)}</label><label>Página dupla ${sel('leitura.dupla',[['auto','Automática (tablet deitado)'],['sempre','Sempre'],['nunca','Nunca']])}</label>
<label>Brilho ${rng('leitura.brilho',40,120,5,'%')}</label><label>Margem lateral (webtoon) ${rng('leitura.margem',0,25,1,'%')}</label></div>
<div class="sws">${chk('leitura.inverter','Inverter zonas de toque')}${chk('leitura.capaSozinha','Capa sozinha na página dupla')}${chk('leitura.cortar','Cortar bordas brancas')}${chk('leitura.numero','Mostrar número da página durante a leitura')}${chk('leitura.telaCheia','Tela cheia ao ler (esconde a barra do sistema)')}${chk('leitura.pularFim','Pular direto para o próximo capítulo/volume (sem a tela de fim)')}${chk('leitura.telaLigada','Manter a tela ligada')}${chk('leitura.baixarProximo','Leitura online: guardar o atual e o próximo volume (apaga os anteriores)')}${chk('leitura.anim','Animação ao virar a página')}${chk('leitura.cinza','Escala de cinza')}${chk('leitura.inverterCores','Inverter cores (leitura noturna)')}</div>`}
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.set){const v=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;setP(t.dataset.set,v);if(t.dataset.set==='capaPadrao'){wantFileCovers();render()}}
if(t.dataset.ovrg){const[k,f]=t.dataset.ovrg.split('|');if(t.value==='__mix')return;const ids=(U.og||{})[k]||[];ids.forEach(id=>{const o=S.ovr[id]=S.ovr[id]||{};if(t.value)o[f]=t.value;else delete o[f]});rebuildWorks();save();if(f==='capa'&&t.value==='arquivo')ids.forEach(id=>{const w=W(id);if(w&&w.vols)queueCovers(w.vols.slice(0,1),1)});render()}
if(t.dataset.ovr){const[id,f]=t.dataset.ovr.split('|');const o=S.ovr[id]=S.ovr[id]||{};if(t.value)o[f]=t.value;else delete o[f];rebuildWorks();save();if(f==='capa'&&t.value==='arquivo'){const w=W(id);if(w&&w.vols)queueCovers(w.vols.slice(0,1),1)}render()}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.set&&t.type==='range'){const b=t.parentNode.querySelector('b');if(b)b.textContent=t.value+(/brilho|margem|nlDim/.test(t.dataset.set)?'%':'')}});
function ensureTok(){if(S.cfg.ok&&S.cfg.clientId&&!online()&&window.google&&google.accounts&&google.accounts.oauth2)token().catch(()=>{})}
const covStatus=()=>{const all=[];(S.lib||[]).forEach(w=>{if(!w.vols)return;const fs=w.cap?volGroups(w).map(g=>w.vols.find(x=>x.v===g.chs[0])).filter(Boolean):w.vols;fs.forEach(v=>{if(capPref(w)==='arquivo'||!mdCov(w,v.v))all.push(v.id)})});const ok=all.filter(id=>U.cov[id]).length;const f=Object.keys(U.covFail).length;return`<p class="small" style="margin-top:8px"><b>Capas dos arquivos: ${ok} de ${all.length} prontas</b>${covQ.length?` · ${covQ.length} na fila (continua enquanto o app está aberto e conectado)`:''}${f?` · ${f} com erro`:''}. Cada capa é feita uma vez só e fica salva no seu Drive para os outros aparelhos${U.pack?` (${Object.keys(U.pack).length} já salvas lá)`:''}.</p>`};
const covErrList=()=>{const ids=Object.keys(U.covErr||{});if(!ids.length)return'';const byId={};(S.lib||[]).forEach(w=>(w.vols||[]).forEach(v=>{byId[v.id]=[w,v]}));
return`<section class="card"><details${U.odet&&U.odet.err?' open':''} data-det="err"><summary class="small" style="cursor:pointer;font-weight:600">Capas que deram erro (${ids.length})</summary><ul class="small" style="margin:8px 0 0;padding-left:18px;max-height:40vh;overflow:auto">${ids.map(id=>{const x=byId[id];return`<li>${x?esc(x[0].t)+' · '+esc(x[1].name)+' ('+Math.round((x[1].size||0)/1e6)+' MB'+(x[1].arc?', cbr/cbz':'')+')':esc(id)}: <i>${esc(U.covErr[id])}</i></li>`}).join('')}</ul></details></section>`};
function obrasCfg(ws){if(!ws.length)return`<section class="card"><h2 class="cap">Capas e obras</h2><p class="small">Conecte o Drive e escolha a pasta para listar suas obras aqui.</p></section>`;
U.og={};let gi=0;const reg=ids=>{const k='g'+(gi++);U.og[k]=ids;return k};const KL={manga:'Mangá',hq:'HQ',livro:'Livro'};
const com=(ids,f)=>{const vs=new Set(ids.map(id=>(S.ovr[id]||{})[f]||''));return vs.size===1?[...vs][0]:'__mix'};
const sels=(ids,kd)=>{const k=reg(ids);const mix=f=>com(ids,f)==='__mix'?[['__mix','Misto (cada uma de um jeito)']]:[];
 return`<td data-l="Tipo"><select data-ovrg="${k}|k">${opt([...mix('k'),['','Pela pasta ('+kd+')'],['manga','Mangá'],['hq','HQ'],['webtoon','Webtoon'],['livro','Livro']],com(ids,'k'))}</select></td>
<td data-l="Modo"><select data-ovrg="${k}|modo">${opt([...mix('modo'),['','Padrão do tipo'],...MODES],com(ids,'modo'))}</select></td>
<td data-l="Capa"><select data-ovrg="${k}|capa">${opt([...mix('capa'),['','Padrão (capa original)'],['site','Capa original (internet)'],['arquivo','Primeira página do arquivo']],com(ids,'capa'))}</select></td>`};
const sec=(k,title,allL)=>{const list=ws.filter(w=>(w.k0||w.k)===k);if(!list.length)return'';const es=k==='hq'?entriesOf(list):list.slice().sort((x,y)=>natCmp(x.t,y.t));
 const rows=es.map(e=>{const ids=e.coll?e.ws.map(w=>w.id):[e.id];const n=e.coll?e.n:e.n;return`<tr><td data-l="${e.coll?'Coleção':'Obra'}"><b style="font-weight:600">${esc(e.t)}</b><div class="small">${e.coll?e.ws.length+' títulos · ':''}${n} ${n===1?'arquivo':'arquivos'}</div></td>${sels(ids,KL[k])}</tr>`}).join('');
 return`<section class="card"><div class="hd"><h2 class="cap">${title}</h2><span class="small">${list.length} ${list.length===1?'obra':'obras'}${k==='hq'?' em '+es.length+' '+(es.length===1?'coleção':'coleções'):''}</span></div>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Tipo</th><th>Modo de leitura</th><th>Capa</th></tr></thead><tbody><tr><td data-l=""><b style="font-weight:600">${allL}</b><div class="small">muda todas de uma vez</div></td>${sels(list.map(w=>w.id),KL[k])}</tr></tbody></table></div>
${es.length>1?`<details data-det="${k}"${(U.odet||{})[k]?' open':''} style="margin-top:12px"><summary class="small" style="cursor:pointer;font-weight:600">Ajustar ${k==='hq'?'por coleção':'obra por obra'} (${es.length})</summary><div class="scroll" style="margin-top:8px"><table class="stack"><tbody>${rows}</tbody></table></div></details>`:''}</section>`};
return`<section class="card"><h2 class="cap">Capas e obras</h2><p class="small">Ajuste cada tipo de uma vez. Se precisar, abra o detalhe para mudar só uma coleção ou uma obra. “Misto” quer dizer que as obras do grupo estão com escolhas diferentes.${U.noRange?' <b>Seu navegador não deixou ler só o começo dos arquivos; as capas do arquivo aparecem conforme você abre ou baixa cada volume.</b>':''}</p>
${covStatus()}<div class="acts" style="margin-top:10px"><button data-act="gencov">Gerar capas dos arquivos agora</button>${Object.keys(U.covFail).length?`<button data-act="covretry">Tentar de novo as que falharam (${Object.keys(U.covFail).length})</button>`:''}<button data-act="metaall">Buscar dados nos sites de novo</button></div></section>
${covErrList()}${sec('manga','Mangás','Todos os mangás')}${sec('hq','HQs','Todas as HQs')}${sec('livro','Livros','Todos os livros')}`}
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.det){U.odet=U.odet||{};U.odet[d.dataset.det]=d.open}},true);
/* Redefinir leituras escolhendo quais */
function resetModal(){const m=$('modal');const items=Object.keys(S.prog).map(W).filter(Boolean).sort((a,b)=>natCmp(a.t,b.t));
const grp=new Map();items.forEach(w=>{const g=w.k==='hq'&&w.src==='drive'?'HQs · '+topOf(w):({manga:'Mangás',hq:'HQs',livro:'Livros'}[w.k]||'Outros');if(!grp.has(g))grp.set(g,[]);grp.get(g).push(w)});
const pos=w=>{const p=S.prog[w.id];return w.k==='livro'?'pág. '+(p.pg||0):unit(w)+' '+(p.v||1)};
m.innerHTML=`<div class="mbox"><h2 id="mt">Redefinir leituras</h2>${items.length?`<p class="small" style="margin:0 0 10px">Marque o que quer voltar para o começo, como se você nunca tivesse aberto. ${items.length} ${items.length===1?'obra tem':'obras têm'} leitura.</p>
<label class="sw"><input type="checkbox" id="rsall"><span><b>Selecionar todas</b></span></label>
<div style="max-height:44vh;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:4px 12px;margin-top:6px">${[...grp].map(([g,l])=>`<p class="small" style="margin:10px 0 2px;font-weight:600">${esc(g)}</p>${l.map(w=>`<label class="sw"><input type="checkbox" class="rsck" value="${esc(w.id)}"><span>${esc(w.t)} <span class="small">· ${pos(w)} · ${pct(w)}%</span></span></label>`).join('')}`).join('')}</div>
<label class="sw" style="margin-top:8px"><input type="checkbox" id="rslog" checked><span>Tirar também do histórico e do Recap</span></label>
<div class="acts" style="justify-content:space-between;margin-top:14px"><button data-act="mclose">Cancelar</button><button class="pri" id="rsgo" disabled>Redefinir selecionadas</button></div>`:`<p class="small">Nenhuma obra com leitura registrada.</p><div class="acts"><button data-act="mclose">Fechar</button></div>`}</div>`;
m.classList.add('show');const cks=[...m.querySelectorAll('.rsck')];const go=$('rsgo');
const upd=()=>{const n=cks.filter(c=>c.checked).length;if(go){go.disabled=!n;go.textContent=n?`Redefinir ${n} ${n===1?'obra':'obras'}`:'Redefinir selecionadas'}};cks.forEach(c=>c.onchange=upd);
const all=$('rsall');if(all)all.onchange=()=>{cks.forEach(c=>c.checked=all.checked);upd()};
if(go)go.onclick=()=>{const sel=cks.filter(c=>c.checked).map(c=>c.value);const lg=$('rslog').checked;sel.forEach(id=>{const w=W(id);delete S.prog[id];if(lg&&w)S.log=(S.log||[]).filter(l=>!String(l.t).startsWith(w.t))});save();m.classList.remove('show');render();toast(`${sel.length} ${sel.length===1?'leitura redefinida':'leituras redefinidas'}.`)}}
/* Limpar dados de teste/exemplo */
function cleanModal(){const m=$('modal');const libIds=new Set((S.lib||[]).map(w=>w.id));const libT=(S.lib||[]).map(w=>w.t);const mine=l=>libT.some(t=>String(l.t).startsWith(t));
const exLog=(S.log||[]).filter(l=>!mine(l));const exProg=Object.keys(S.prog).filter(id=>!libIds.has(id));const exRate=[...Object.keys(S.rate||{}),...Object.keys(S.notes||{})].filter(id=>!libIds.has(id));
const ops=[['ex','Obras e leituras de exemplo',`${exLog.length} registros no histórico (Duna, 1984, Naruto…), ${exProg.length} leituras e ${(S.extra||[]).length} livros que não são do seu Drive`,1],
['tbr','Lista “Para ler”',`${S.tbr.length} ${S.tbr.length===1?'título':'títulos'}`,1],
['hist','Todo o histórico de leituras (Recap e “registradas fora do app”)',`${(S.log||[]).length} registros`,0],
['notas','Notas e estrelas',`${new Set([...Object.keys(S.rate||{}),...Object.keys(S.notes||{})]).size} obras`,0],
['prog','Todo o progresso de leitura',`${Object.keys(S.prog).length} obras`,0],['fav','Favoritos',`${Object.keys(S.fav||{}).length} obras`,0]];
m.innerHTML=`<div class="mbox"><h2 id="mt">Limpar dados</h2><p class="small" style="margin:0 0 10px">Escolha o que apagar. Seus arquivos no Drive não são tocados.</p>
<label class="sw" style="margin-top:4px;padding:8px 10px;border:1px solid var(--line);border-radius:10px"><input type="checkbox" id="clall"><span><b>Zerar tudo (fase de testes)</b><br><span class="small">Histórico, Recap, notas, progresso, “Para ler” e favoritos voltam a zero. A biblioteca do Drive e as capas continuam.</span></span></label>${ops.map(([k,l,d,on])=>`<label class="sw" style="align-items:flex-start;margin-top:6px"><input type="checkbox" class="clck" value="${k}"${on?' checked':''}><span><b style="font-weight:600">${l}</b><br><span class="small">${d}</span></span></label>`).join('')}
<div class="acts" style="justify-content:space-between;margin-top:16px"><button data-act="mclose">Cancelar</button><button class="pri" id="clgo">Apagar selecionados</button></div></div>`;m.classList.add('show');
$('clall').onchange=e=>m.querySelectorAll('.clck').forEach(c=>c.checked=e.target.checked);$('clgo').onclick=()=>{const sel=new Set([...m.querySelectorAll('.clck')].filter(c=>c.checked).map(c=>c.value));if(!sel.size)return;
if(sel.has('ex')){S.log=(S.log||[]).filter(mine);exProg.forEach(id=>delete S.prog[id]);exRate.forEach(id=>{delete S.rate[id];delete S.notes[id]});S.extra=[];S.demoGone=1}
if(sel.has('tbr'))S.tbr=[];if(sel.has('hist'))S.log=[];if(sel.has('notas')){S.rate={};S.notes={}}if(sel.has('prog'))S.prog={};if(sel.has('fav'))S.fav={};
rebuildWorks();save();m.classList.remove('show');render();toast('Pronto, dados apagados.')}}
function config(){const n=S.lib.length;const kb=Object.values(S.dl).reduce((a,b)=>a+(+b||0),0);const ws=S.lib.length?S.lib:[];
$('main').innerHTML=`<div class="hd" style="margin-bottom:16px"><h1 style="font-size:clamp(34px,4.6vw,48px)">Configurações</h1><span class="small">${online()?'● Conectado ao Google Drive':'Desconectado do Drive'}</span></div>
<div class="tabs2">${[['geral','Geral'],['leitura','Leitura'],['obras','Capas e obras'],['drive','Drive e dados']].map(([k,l])=>`<button data-act="ctab" data-v="${k}" class="${(U.ctab||'geral')===k?'on':''}">${l}</button>`).join('')}</div><div class="cfg">
${(U.ctab||'geral')==='geral'?`<section class="card"><h2 class="cap">Aparência</h2><div class="fgrid"><label>Tema ${sel('tema',[['auto','Automático (segue o aparelho)'],['claro','Claro'],['escuro','Escuro']])}</label><label>Capa padrão ${sel('capaPadrao',[['site','Capa original (internet)'],['arquivo','Primeira página do PDF']])}</label></div></section>
<section class="card"><h2 class="cap">Começo rápido</h2><p class="small">Versão do app: ${APPV}. ${S.cfg.clientId?'Client ID salvo.':'Falta colar o Client ID na aba “Drive e dados”.'} ${S.cfg.rootName?'Pasta: '+esc(S.cfg.rootName)+' · '+n+' obras.':'Falta escolher a pasta da biblioteca.'}</p></section>`:''}
${U.ctab==='leitura'?`<section class="card"><h2 class="cap">Leitura</h2><p class="small">Modo padrão por tipo de obra. Dentro do leitor, toque no centro da tela para abrir o menu e trocar o modo só daquela obra.</p>${leituraForm(false)}</section><section class="card"><h2 class="cap">Redefinir leituras</h2><p class="small">Escolha quais obras voltam para o começo, como se você nunca tivesse aberto. Bom para quando está testando.</p><div class="acts"><button data-act="resetm">Escolher e redefinir…</button></div></section>`:''}
${U.ctab==='obras'?obrasCfg(ws):''}
${U.ctab==='drive'?`<section class="card"><h2 class="cap">1. Conexão com o Google</h2><p class="small">Cole o <b>Client ID</b> criado no Google Cloud (passo a passo no LEIA-ME).</p>
<form id="cf" class="acts"><input id="cid" style="flex:1;min-width:220px" placeholder="123456-abc.apps.googleusercontent.com" value="${esc(S.cfg.clientId||'')}" aria-label="Client ID"><button class="pri">Salvar e conectar</button></form></section>
<section class="card"><h2 class="cap">2. Pasta da biblioteca</h2><p class="small">${S.cfg.rootName?`Pasta atual: <b>${esc(S.cfg.rootName)}</b> · ${n} obras${S.cfg.scanned?' · lida em '+new Date(S.cfg.scanned).toLocaleString('pt-BR'):''}`:'Nenhuma pasta escolhida.'}</p>
<div class="acts"><button data-act="pickroot">Escolher pasta</button>${S.cfg.rootId&&S.cfg.clientId?'<button data-act="invite" title="Para outra pessoa ler a sua biblioteca com a conta dela">Copiar link de convite</button>':''}<button data-act="scan"${S.cfg.rootId?'':' disabled'}>Ler o Drive de novo</button></div>${U.scan?`<p class="small" style="color:var(--wine)">${esc(U.scan)}</p>`:''}
<details style="margin-top:10px"><summary class="small">Como organizar as pastas</summary><pre class="small" style="white-space:pre-wrap">Biblioteca/
  Mangás/     One Piece/ Vol 01.pdf, Vol 02.pdf…
  HQs/        Watchmen/ #01.pdf…
  Webtoons/   Solo Leveling/ Cap 001.pdf…
  Livros/     Duna.pdf
O tipo vem do nome da pasta, e dá para trocar obra por obra em “Capas e obras”.</pre></details></section>
<section class="card"><h2 class="cap">Leitura offline</h2><p class="small">${Object.keys(S.dl).length} volumes salvos · ${(kb/1048576).toFixed(0)} MB${U.quota?' · espaço livre ~'+U.quota:''}</p><div class="acts"><button data-act="dlclear"${Object.keys(S.dl).length?'':' disabled'}>Remover todos os downloads</button></div></section>
<section class="card"><h2 class="cap">Dados</h2><p class="small">Backup de progresso, notas, lista, histórico e configurações.</p><div class="acts"><button data-act="export">Exportar backup</button><button data-act="import">Importar backup</button><button data-act="cleanm">Limpar dados…</button></div></section>`:''}
</div>`;
const cf=$('cf');if(cf)cf.onsubmit=async e=>{e.preventDefault();const v=$('cid').value.trim();if(!/apps\.googleusercontent\.com$/.test(v)){toast('Esse não parece um Client ID do Google.');return}S.cfg.clientId=v;saveLocal();try{await token();toast('Conectado ao Drive.');render()}catch(err){toast(err.message)}};
if(navigator.storage&&navigator.storage.estimate&&!U.quota)navigator.storage.estimate().then(q=>{U.quota=((q.quota-q.usage)/1073741824).toFixed(1).replace('.',',')+' GB'})}
document.addEventListener('click',async e=>{const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act;
try{if(a==='invite'){const u=location.origin+location.pathname+'?cid='+encodeURIComponent(S.cfg.clientId)+'&root='+encodeURIComponent(S.cfg.rootId)+'&rn='+encodeURIComponent(S.cfg.rootName||'Biblioteca');try{await navigator.clipboard.writeText(u);toast('Link copiado. Antes, compartilhe a pasta no Drive com o e-mail da pessoa (como Leitor).')}catch(_){prompt('Copie o link:',u)}return}
if(a==='pickroot'){await token();folderPicker('root',[{id:'root',n:'Meu Drive'}])}
else if(a==='scan'){await token();scan()}else if(a==='metaall')metaAll(true)
else if(a==='conn'){await token();toast('Conectado ao Drive.');render()}
else if(a==='metaone'){const w=W(t.dataset.id);t.textContent='Buscando…';await meta(w,true);rebuildWorks();save();render()}
else if(a==='rvol'){openVol(+t.dataset.v)}
else if(a==='rcrop'){L().cortar=!L().cortar;saveLocal();t.classList.toggle('on',L().cortar);drawPages()}
else if(a==='rsheet'){const sh=$('rsheet');sh.hidden=!sh.hidden;U.sheet=!sh.hidden;const i=$('rinfo');if(i&&U.rd)i.textContent=`Versão ${APPV} · última página desenhada em ${U.rd.ms||'—'} ms`}
else if(a==='ctab'){U.ctab=t.dataset.v;render()}
else if(a==='gencov'){await token();S.lib.forEach(w=>{if(w.vols)queueCovers(w.vols.slice(0,12))});toast('Gerando capas a partir dos PDFs…')}
else if(a==='fs'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}
else if(a==='group'){U.group=t.dataset.v;S.group=U.group;saveLocal();render()}
else if(a==='dlclear'){await idb.clear('pdf');S.dl={};saveLocal();render();toast('Downloads removidos.')}
else if(a==='export'){const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});const u=URL.createObjectURL(b);const l=document.createElement('a');l.href=u;l.download='estante-backup-'+today()+'.json';l.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}
else if(a==='import'){const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{try{const d=JSON.parse(await f.files[0].text());SYNC.forEach(k=>{if(d[k]!==undefined)S[k]=d[k]});rebuildWorks();save();render();toast('Backup importado.')}catch(err){toast('Arquivo inválido.')}};f.click()}
else if(a==='nodemo'){if(t.dataset.sure){S.log=[];S.prog={};S.rate={};S.notes={};S.tbr=[];S.extra=[];S.demoGone=1;rebuildWorks();save();render();toast('Dados de exemplo apagados.')}else{t.dataset.sure=1;t.textContent='Toque de novo para confirmar'}}}
catch(err){toast(err.message)}});
addEventListener('resize',()=>{clearTimeout(U.rz);U.rz=setTimeout(()=>{if(U.rd&&U.rd.doc)drawPages();else if(!U.rd&&location.hash==='#biblioteca')render()},250)});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
addEventListener('online',()=>offl());addEventListener('offline',()=>offl());

/* Link de convite: já vem com o Client ID e a pasta da biblioteca de quem convidou (o progresso de cada um continua separado) */
try{const q=new URLSearchParams(location.search);if(q.get('cid')||q.get('root')){if(q.get('cid')&&!S.cfg.clientId)S.cfg.clientId=q.get('cid');if(q.get('root')&&!S.cfg.rootId){S.cfg.rootId=q.get('root');S.cfg.rootName=q.get('rn')||'Biblioteca compartilhada';S.cfg.scanned=0}save();history.replaceState(null,'',location.pathname+'#config');U.ctab='drive';setTimeout(()=>toast('Convite aplicado. Toque em “Salvar e conectar” e entre com a sua conta Google.'),800)}}catch(e){}
if(S.cfg.ok&&tokLoad())setTimeout(afterLogin,300);
if(location.hostname==='localhost'){window.__est={tok:(t,e)=>{tok=t;tokExp=e},S,U};/* ganchos para testes automáticos */window.__app={get U(){return U},L:()=>L(),drawPages:(...a)=>drawPages(...a),reader:()=>reader(),scan:()=>scan(),set rd(v){U.rd=v}}}
const rstep=()=>(U.rmode==='rtl'||U.rmode==='manga')?2:1;
render();
setTimeout(contLast,350);
}