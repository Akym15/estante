/* Conversor PDF → CBZ sem perda (Minha estante)
   Tira as fotos JPEG de dentro de cada página do PDF exatamente como estão (sem recomprimir)
   e monta um .cbz (ZIP sem compressão). Páginas que não são uma foto simples (texto por cima,
   várias imagens, rotação, formatos especiais) são redesenhadas pelo pdf.js e salvas em PNG. */
const $=id=>document.getElementById(id);
const td=new TextDecoder('latin1');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mb=b=>(b/1e6).toLocaleString('pt-BR',{maximumFractionDigits:b<1e7?1:0})+' MB';
const gbf=b=>(b/1e9).toLocaleString('pt-BR',{maximumFractionDigits:2})+' GB';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* pausa curta que o Chrome não desacelera quando a janela fica escondida */
const yieldNow=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>{c.port1.close();r()};c.port2.postMessage(0)});

/* ---------- Leitura de PDF ---------- */
const WS=new Set([0,9,10,12,13,32]),DL=new Set([40,41,60,62,91,93,123,125,47,37]);
function skip(u,p){for(;;){while(p<u.length&&WS.has(u[p]))p++;if(u[p]===37){while(p<u.length&&u[p]!==10&&u[p]!==13)p++;continue}return p}}
function isNum(c){return c>=48&&c<=57}
function val(u,p){p=skip(u,p);const c=u[p];
 if(c===60&&u[p+1]===60){p+=2;const d={};for(let g=0;g<100000;g++){p=skip(u,p);if(u[p]===62&&u[p+1]===62)return[d,p+2];if(p>=u.length)throw new Error('dicionário quebrado');let k;[k,p]=val(u,p);let v;[v,p]=val(u,p);if(k&&k.n!=null)d[k.n]=v}throw new Error('dicionário')}
 if(c===91){p++;const a=[];for(let g=0;g<1000000;g++){p=skip(u,p);if(u[p]===93)return[a,p+1];if(p>=u.length)throw new Error('lista quebrada');let v;[v,p]=val(u,p);a.push(v)}throw new Error('lista')}
 if(c===47){let q=p+1;while(q<u.length&&!WS.has(u[q])&&!DL.has(u[q]))q++;return[{n:td.decode(u.subarray(p+1,q))},q]}
 if(c===40){let d=1,q=p+1;const out=[];while(q<u.length){const ch=u[q];if(ch===92){const n=u[q+1];if(n>=48&&n<=55){let v=0,k=0;while(k<3&&u[q+1+k]>=48&&u[q+1+k]<=55){v=v*8+(u[q+1+k]-48);k++}out.push(v&255);q+=1+k;continue}q+=2;if(n===110)out.push(10);else if(n===114)out.push(13);else if(n===116)out.push(9);else if(n===98)out.push(8);else if(n===102)out.push(12);else if(n===13){if(u[q]===10)q++}else if(n===10){}else out.push(n);continue}
   if(ch===40)d++;else if(ch===41){d--;if(!d){q++;break}}out.push(ch);q++}return[{s:1,b:new Uint8Array(out)},q]}
 if(c===60){const q=u.indexOf(62,p);return[{s:1,b:ahx(u.subarray(p+1,q))},q+1]}
 let q=p;while(q<u.length&&!WS.has(u[q])&&!DL.has(u[q]))q++;if(q===p)return[{k:String.fromCharCode(c)},p+1];const t=td.decode(u.subarray(p,q));
 if(/^[+-]?(\d+\.?\d*|\.\d+)$/.test(t)){if(/^\d+$/.test(t)){const p2=skip(u,q);let q2=p2;while(q2<u.length&&isNum(u[q2]))q2++;if(q2>p2){const p3=skip(u,q2);if(u[p3]===82&&(p3+1>=u.length||WS.has(u[p3+1])||DL.has(u[p3+1])))return[{r:+t},p3+1]}}return[+t,q]}
 if(t==='true')return[true,q];if(t==='false')return[false,q];if(t==='null')return[null,q];return[{k:t},q]}
async function inflate(b){const ds=new DecompressionStream('deflate');const w=ds.writable.getWriter();w.write(b).catch(()=>{});w.close().catch(()=>{});
 const r=ds.readable.getReader();const parts=[];let n=0;try{for(;;){const{done,value}=await r.read();if(done)break;parts.push(value);n+=value.length}}catch(e){if(!n)throw e}
 const out=new Uint8Array(n);let o=0;for(const x of parts){out.set(x,o);o+=x.length}return out}
function unpred(d,cols,colors=1,bpc=8){const bpp=Math.max(1,Math.ceil(colors*bpc/8)),row=Math.ceil(cols*colors*bpc/8);const rows=Math.floor(d.length/(row+1));const out=new Uint8Array(rows*row);let prev=new Uint8Array(row);
 for(let r=0;r<rows;r++){const f=d[r*(row+1)],src=d.subarray(r*(row+1)+1,(r+1)*(row+1)),cur=out.subarray(r*row,(r+1)*row);
  for(let i=0;i<row;i++){const a=i>=bpp?cur[i-bpp]:0,b=prev[i],c=i>=bpp?prev[i-bpp]:0;let x=src[i];
   if(f===1)x+=a;else if(f===2)x+=b;else if(f===3)x+=(a+b)>>1;else if(f===4){const pp=a+b-c,pa=Math.abs(pp-a),pb=Math.abs(pp-b),pc=Math.abs(pp-c);x+=pa<=pb&&pa<=pc?a:pb<=pc?b:c}cur[i]=x&255}prev=cur}return out}
class PDF{
 constructor(u){this.u=u;this.x=new Map();this.c=new Map();this.os=new Map()}
 async init(){const u=this.u;const tail=td.decode(u.subarray(Math.max(0,u.length-2048)));const m=[...tail.matchAll(/startxref\s+(\d+)/g)].pop();
  let off=m?+m[1]:-1;const seen=new Set();let ok=false;
  try{for(let k=0;k<50&&off>=0&&off<u.length&&!seen.has(off);k++){seen.add(off);const tr=await this.section(off);if(!tr)break;ok=true;if(!this.trailer)this.trailer=tr;if(tr.XRefStm!=null)await this.section(tr.XRefStm).catch(()=>{});off=tr.Prev!=null?tr.Prev:-1}}catch(e){}
  if(!ok||!this.trailer||!this.trailer.Root)await this.rebuild()}
 async section(off){const u=this.u;let p=skip(u,off);
  if(td.decode(u.subarray(p,p+4))==='xref'){p+=4;for(let g=0;g<100000;g++){p=skip(u,p);if(td.decode(u.subarray(p,p+7))==='trailer'){const[tr]=val(u,p+7);return tr}let st,cnt;[st,p]=val(u,p);[cnt,p]=val(u,p);if(typeof st!=='number'||typeof cnt!=='number')return null;
    for(let e=0;e<cnt;e++){let o,gn,kw;[o,p]=val(u,p);[gn,p]=val(u,p);[kw,p]=val(u,p);if(kw&&kw.k==='n'&&!this.x.has(st+e))this.x.set(st+e,{t:1,o})}}return null}
  const ob=this.parseAt(off);if(!ob||!ob.d||!ob.d.W)return null;const d=ob.d;const L0=d.Length;ob.len=typeof L0==='number'?L0:this.findEnd(ob.sa)-ob.sa;const data=await this.decode(ob);const W=d.W,rw=W[0]+W[1]+W[2];const idx=d.Index||[0,d.Size];
  const num=(o,n)=>{let v=0;for(let q=0;q<n;q++)v=v*256+data[o+q];return v};let e=0;
  for(let i=0;i<idx.length;i+=2)for(let q=0;q<idx[i+1]&&(e+1)*rw<=data.length;q++,e++){const on=idx[i]+q;if(this.x.has(on))continue;const t=W[0]?num(e*rw,W[0]):1;if(t===1)this.x.set(on,{t:1,o:num(e*rw+W[0],W[1])});else if(t===2)this.x.set(on,{t:2,s:num(e*rw+W[0],W[1]),i:num(e*rw+W[0]+W[1],W[2])})}
  return d}
 async rebuild(){const u=this.u;const s=td.decode(u);const re=/(\d+)\s+(\d+)\s+obj\b/g;let m;this.x.clear();
  while((m=re.exec(s)))this.x.set(+m[1],{t:1,o:m.index});const tm=[...s.matchAll(/trailer\s*<</g)].pop();if(tm){const[tr]=val(u,tm.index+7);this.trailer=tr}
  if(!this.trailer||!this.trailer.Root){for(const[n,e]of this.x){try{const o=this.parseAt(e.o);if(o&&o.d&&o.d.Type&&o.d.Type.n==='XRef'){this.trailer=o.d}else if(o&&o.d&&o.d.Type&&o.d.Type.n==='Catalog'){this.trailer={Root:{r:n}}}}catch(e){}}}
  if(!this.trailer||!this.trailer.Root)throw new Error('Não achei a estrutura do PDF.')}
 parseAt(off){const u=this.u;let p=off;let a,b,k;[a,p]=val(u,p);[b,p]=val(u,p);[k,p]=val(u,p);if(!k||k.k!=='obj')return null;let v;[v,p]=val(u,p);p=skip(u,p);
  if(td.decode(u.subarray(p,p+6))==='stream'&&v&&typeof v==='object'){p+=6;if(u[p]===13)p++;if(u[p]===10)p++;return{d:v,sa:p}}return{v}}
 async get(r){if(r&&r.r!=null)return this.obj(r.r);return r}
 async obj(n){if(this.c.has(n))return this.c.get(n);const e=this.x.get(n);if(!e)return null;let res=null;
  if(e.t===1){const o=this.parseAt(e.o);if(o){if(o.d){const L=await this.get(o.d.Length);res={...o.d,__s:{sa:o.sa,len:typeof L==='number'?L:this.findEnd(o.sa)-o.sa,d:o.d}}}else res=o.v}}
  else{const st=await this.objStm(e.s);if(st){const off=st.first+st.offs.get(n);if(st.offs.has(n)){[res]=val(st.data,off)}}}
  this.c.set(n,res);return res}
 findEnd(sa){const s=td.decode(this.u.subarray(sa,Math.min(this.u.length,sa+2e8)));const i=s.indexOf('endstream');return i<0?this.u.length:sa+i}
 async objStm(n){if(this.os.has(n))return this.os.get(n);const o=await this.obj(n);if(!o||!o.__s)return null;const data=await this.decode(o.__s);const N=o.N,first=o.First;const offs=new Map();let p=0;
  for(let i=0;i<N;i++){let a,b;[a,p]=val(data,p);[b,p]=val(data,p);offs.set(a,b)}const r={data,first,offs};this.os.set(n,r);return r}
 raw(s){return this.u.subarray(s.sa,s.sa+s.len)}
 async decode(s){const d=s.d||s;let f=await this.get(d.Filter);let pa=await this.get(d.DecodeParms);if(!Array.isArray(f))f=f?[f]:[];if(!Array.isArray(pa))pa=[pa];let b=this.raw(s.sa!=null?s:s);
  for(let i=0;i<f.length;i++){const nm=f[i].n;const pr=await this.get(pa[i]);if(nm==='FlateDecode'||nm==='Fl'){b=await inflate(b);if(pr&&pr.Predictor>=10)b=unpred(b,pr.Columns||1,pr.Colors||1,pr.BitsPerComponent||8)}else if(nm==='ASCII85Decode'||nm==='A85')b=a85(b);else if(nm==='ASCIIHexDecode'||nm==='AHx')b=ahx(b);else throw new Error('filtro '+nm)}return b}
 async pages(){const cat=await this.get(this.trailer.Root);const out=[];const seen=new Set();
  const walk=async(ref,inh,depth)=>{if(depth>60)return;const key=ref&&ref.r;if(key!=null){if(seen.has(key))return;seen.add(key)}const n=await this.get(ref);if(!n)return;const h={res:n.Resources!==undefined?n.Resources:inh.res,rot:n.Rotate!==undefined?n.Rotate:inh.rot,box:n.MediaBox||inh.box,crop:n.CropBox||inh.crop};
   const kids=await this.get(n.Kids);if(Array.isArray(kids)&&(!n.Type||n.Type.n!=='Page')){for(const k of kids)await walk(k,h,depth+1)}else out.push({n,...h})};
  await walk(cat.Pages,{res:null,rot:0,box:null,crop:null},0);return out}
}
function showProg(d,t,el,n,N){const b=$('prog');if(!b)return;b.hidden=false;const p=t?d/t:0;b.querySelector('i').style.width=(p*100).toFixed(1)+'%';let eta='';if(d>0&&el>20){const r=(t-d)*el/d/60;eta=r<1?'menos de 1 min':r<60?`~${Math.round(r)} min`:`~${Math.floor(r/60)} h ${Math.round(r%60)} min`}b.querySelector('span').textContent=`${(p*100).toFixed(1).replace('.',',')}% · ${n} de ${N} arquivos · ${gbf(d)} de ${gbf(t)}${eta?' · faltam '+eta:''}`}
async function pageContent(pdf,pg){let c=await pdf.get(pg.n.Contents);if(c==null)return'';if(!Array.isArray(c)||c.__s)c=[pg.n.Contents];let s='';
 for(const r of c){const o=await pdf.get(r);if(!o||!o.__s)continue;s+=td.decode(await pdf.decode(o.__s))+'\n'}return s}
/* Devolve os bytes JPEG originais da página, ou null se a página precisa ser redesenhada */
async function pageJpeg(pdf,pg){const rot=(((await pdf.get(pg.rot))||0)%360+360)%360;let cs;try{cs=await pageContent(pdf,pg)}catch(e){return null}
 let swap=false;if(rot!==0){/* página girada pelo PDF e desenho girado de volta (fica em pé, igual à foto) */const bx0=(await pdf.get(pg.crop))||(await pdf.get(pg.box));if(!Array.isArray(bx0))return null;const W0=Math.abs(bx0[2]-bx0[0]),H0=Math.abs(bx0[3]-bx0[1]);const m=cs.match(/^\s*(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+cm/);if(!m)return null;const v=m.slice(1,7).map(Number);const near=(x,y)=>Math.abs(x-y)<0.5;
  if(rot===90&&v[0]===0&&v[1]===1&&v[2]===-1&&v[3]===0&&near(v[4],W0)&&v[5]===0)swap=true;else if(rot===270&&v[0]===0&&v[1]===-1&&v[2]===1&&v[3]===0&&v[4]===0&&near(v[5],H0))swap=true;else return null;cs=cs.slice(m[0].length)}
 const hasText=/(\)|>|\])\s*(Tj|TJ|'|")/.test(cs)&&!( /\b3\s+Tr\b/.test(cs)&&!/\b[0-2]\s+Tr\b/.test(cs));if(hasText)return null;
 const dos=[...cs.matchAll(/\/([^\s\/\[\]<>()]+)\s*Do\b/g)];let allc=cs;if(dos.length!==1)return null;if(/\b(re|l|c)\s+[fFbBS*]?\s*(f|F|S|B|b)\b/.test(cs.replace(/\/[^\s]+\s*Do/g,''))&&/\brg\b|\bk\b|\bg\b/.test(cs))return null;
 let res=await pdf.get(pg.res);if(!res)return null;let xo=await pdf.get(res.XObject);if(!xo)return null;let im=await pdf.get(xo[dos[0][1]]);if(!im||!im.__s)return null;
 for(let depth=0;depth<3&&im.Subtype&&im.Subtype.n==='Form';depth++){let fc;try{fc=td.decode(await pdf.decode(im.__s))}catch(e){return null}if(/(\)|>|\])\s*(Tj|TJ|'|")/.test(fc))return null;allc+='\n'+fc;const fd=[...fc.matchAll(/\/([^\s\/\[\]<>()]+)\s*Do\b/g)];if(fd.length!==1)return null;
  const fr=(await pdf.get(im.Resources))||res;const fx=await pdf.get(fr.XObject);if(!fx)return null;im=await pdf.get(fx[fd[0][1]]);if(!im||!im.__s)return null}
 if(!im.Subtype||im.Subtype.n!=='Image'||im.Decode||im.ImageMask)return null;if(im.Mask){const mk=await pdf.get(im.Mask);if(!Array.isArray(mk)||mk.length!==2||mk[0]!==mk[1])return null}let f=await pdf.get(im.Filter);if(!Array.isArray(f))f=f?[f]:[];const fn=f.map(x=>x&&x.n);const last=fn[fn.length-1];const isFlate=fn.length===1&&(last==='FlateDecode'||last==='Fl');if(im.SMask&&!isFlate){/* foto JPEG com máscara: só aceita se a máscara for opaca, ou só tiver sobras da compressão na beirada (até 8 px) */const sm=await pdf.get(im.SMask);if(!sm||!sm.__s||sm.Matte||(sm.BitsPerComponent||8)!==8)return null;if(sm.Decode){const dd=await pdf.get(sm.Decode);if(!Array.isArray(dd)||dd[0]!==0||dd[1]!==1)return null}const mw=sm.Width,mh=sm.Height;let mb=null;let sf=await pdf.get(sm.Filter);if(!Array.isArray(sf))sf=sf?[sf]:[];const sn=sf.map(x=>x&&x.n);
  if(sn.length&&(sn[sn.length-1]==='DCTDecode'||sn[sn.length-1]==='DCT')){let rb=pdf.raw(sm.__s);for(const n of sn.slice(0,-1)){if(n==='FlateDecode'||n==='Fl')rb=await inflate(rb);else return null}try{const bmp=await createImageBitmap(new Blob([rb],{type:'image/jpeg'}));if(bmp.width!==mw||bmp.height!==mh)return null;const oc=new OffscreenCanvas(mw,mh);const g=oc.getContext('2d');g.drawImage(bmp,0,0);const d=g.getImageData(0,0,mw,mh).data;mb=new Uint8Array(mw*mh);for(let i=0;i<mw*mh;i++)mb[i]=d[i*4]}catch(e){return null}}
  else{try{mb=await pdf.decode(sm.__s)}catch(e){return null}}
  if(!mb||mb.length<mw*mh)return null;const E=8;for(let y=0;y<mh;y++){const inner=y>=E&&y<mh-E;for(let x=0;x<mw;x++){if(mb[y*mw+x]!==255&&inner&&x>=E&&x<mw-E)return null}}}if(last!=='DCTDecode'&&last!=='DCT'&&!isFlate)return null;if(!isFlate&&fn.slice(0,-1).some(n=>!['ASCII85Decode','A85','ASCIIHexDecode','AHx','FlateDecode','Fl'].includes(n)))return null;if(!isFlate&&fn.length>1&&im.DecodeParms){let dp=await pdf.get(im.DecodeParms);if(!Array.isArray(dp))dp=[dp];for(const x of dp){const p=await pdf.get(x);if(p&&p.Predictor>1)return null}}
 const box=(await pdf.get(pg.crop))||(await pdf.get(pg.box));if(Array.isArray(box)&&box.length===4){let bw=Math.abs(box[2]-box[0]),bh=Math.abs(box[3]-box[1]);if(swap)[bw,bh]=[bh,bw];const ri=im.Width/im.Height,rb=bw/bh;if(Math.abs(ri-rb)/rb>0.06){/* imagem menor que a página (ex.: página dupla deitada com faixas brancas): aceita se não estiver distorcida */const cms=[...allc.matchAll(/(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+cm/g)].map(m=>m.slice(1,7).map(Number));const sc=cms.filter(m=>m[1]===0&&m[2]===0&&Math.abs(m[0])>1&&Math.abs(m[3])>1);if(sc.length!==1)return null;const rd=Math.abs(sc[0][0]/sc[0][3]);if(Math.abs(rd-ri)/ri>0.01)return null}}
 if(isFlate){const png=await flatePng(pdf,im);return png?{b:png,w:im.Width,h:im.Height,ext:'png'}:null}
 let b=pdf.raw(im.__s);for(const n of fn.slice(0,-1))b=(n==='ASCII85Decode'||n==='A85')?a85(b):(n==='FlateDecode'||n==='Fl')?await inflate(b):ahx(b);if(b[0]!==0xFF||b[1]!==0xD8)return null;return{b,w:im.Width,h:im.Height,ext:'jpg'}}
/* Imagem sem perda (Flate) → PNG com exatamente os mesmos pixels */
async function deflate(b){const cs=new CompressionStream('deflate');const w=cs.writable.getWriter();w.write(b);w.close();const parts=[];let n=0;const r=cs.readable.getReader();for(;;){const{done,value}=await r.read();if(done)break;parts.push(value);n+=value.length}const o=new Uint8Array(n);let k=0;for(const x of parts){o.set(x,k);k+=x.length}return o}
function chunk(type,data){const t=new TextEncoder().encode(type);const out=new Uint8Array(12+data.length);const dv=new DataView(out.buffer);dv.setUint32(0,data.length);out.set(t,4);out.set(data,8);const c=new Uint8Array(4+data.length);c.set(t,0);c.set(data,4);dv.setUint32(8+data.length,crc32(c));return out}
async function flatePng(pdf,im){const W=im.Width,H=im.Height,bpc=im.BitsPerComponent||8;let cs=await pdf.get(im.ColorSpace);let ct=null,nc=1,plte=null;
 const csName=c=>c&&c.n?c.n:null;
 if(Array.isArray(cs)&&cs[0]&&cs[0].n==='ICCBased'){const st=await pdf.get(cs[1]);const N=st&&st.N;cs=N===1?{n:'DeviceGray'}:N===3?{n:'DeviceRGB'}:null}
 if(csName(cs)==='DeviceGray'||csName(cs)==='CalGray'){ct=0;nc=1}else if(csName(cs)==='DeviceRGB'||csName(cs)==='CalRGB'){ct=2;nc=3;if(bpc!==8&&bpc!==16)return null}
 else if(Array.isArray(cs)&&cs[0]&&(cs[0].n==='Indexed'||cs[0].n==='I')){let base=await pdf.get(cs[1]);if(Array.isArray(base)&&base[0]&&base[0].n==='ICCBased'){const st=await pdf.get(base[1]);base=st&&st.N===3?{n:'DeviceRGB'}:null}if(Array.isArray(base)&&base[0]&&base[0].n==='CalRGB')base={n:'DeviceRGB'};if(!base||(base.n!=='DeviceRGB'&&base.n!=='CalRGB'))return null;const hival=cs[2];const lk=await pdf.get(cs[3]);if(!lk)return null;const L=lk.__s?await pdf.decode(lk.__s):lk.b;if(!L)return null;if(L.length<(hival+1)*3)return null;plte=L.subarray(0,(hival+1)*3);ct=3;nc=1;if(im.Mask){/* cor marcada como transparente: no PDF ela mostra o branco da folha */const mk=await pdf.get(im.Mask);const k=mk[0];if(k<0||k>hival)return null;plte=plte.slice();plte[k*3]=plte[k*3+1]=plte[k*3+2]=255}}
 else return null;
 if(im.Mask&&ct!==3)return null;if(![1,2,4,8,16].includes(bpc))return null;const pr=await pdf.get(im.DecodeParms);const row=Math.ceil(W*nc*bpc/8);let idat;
 if(im.SMask){if(bpc!==8||ct===3)return null;const sm=await pdf.get(im.SMask);if(!sm||!sm.__s||sm.Width!==W||sm.Height!==H||(sm.BitsPerComponent||8)!==8||sm.Decode||sm.Matte)return null;let sf=await pdf.get(sm.Filter);if(Array.isArray(sf))sf=sf.length===1?sf[0]:null;const sDct=sf&&(sf.n==='DCTDecode'||sf.n==='DCT');if(!sf||(sf.n!=='FlateDecode'&&sf.n!=='Fl'&&!sDct))return null;const sp=await pdf.get(sm.DecodeParms);if(!sDct&&sp&&sp.Predictor>1)return null;if(pr&&pr.Predictor>1)return null;
  const col=await inflate(pdf.raw(im.__s));let al;if(sDct){/* máscara salva em JPEG: aplica sobre o branco, como o leitor de PDF faz, e guarda em PNG sem perda */const bmp=await createImageBitmap(new Blob([pdf.raw(sm.__s)],{type:'image/jpeg'}));if(bmp.width!==W||bmp.height!==H)return null;const oc=new OffscreenCanvas(W,H);const g=oc.getContext('2d');g.drawImage(bmp,0,0);const md=g.getImageData(0,0,W,H).data;al=new Uint8Array(W*H);for(let i=0;i<W*H;i++)al[i]=md[i*4]}else al=await inflate(pdf.raw(sm.__s));if(col.length<H*row||al.length<H*W)return null;
  if(sDct){const fl=new Uint8Array(H*(row+1));for(let y=0;y<H;y++){const o=y*(row+1);for(let x=0;x<W;x++){const a=al[y*W+x];for(let c=0;c<nc;c++){const v=col[y*row+x*nc+c];fl[o+1+x*nc+c]=a===255?v:Math.round((a*v+(255-a)*255)/255)}}}idat=await deflate(fl)}else{const np=nc+1,r2=W*np;const fl=new Uint8Array(H*(r2+1));
  for(let y=0;y<H;y++){const o=y*(r2+1);fl[o]=0;for(let x=0;x<W;x++){const d=o+1+x*np,sI=y*row+x*nc;for(let c=0;c<nc;c++)fl[d+c]=col[sI+c];fl[d+nc]=al[y*W+x]}}
  idat=await deflate(fl);ct=ct===0?4:6}}
 else 
 if(idat){}else if(pr&&pr.Predictor>=10){if((pr.Columns||1)!==W||(pr.Colors||1)!==nc||(pr.BitsPerComponent||8)!==bpc)return null;const raw=await inflate(pdf.raw(im.__s));if(raw.length<H*(row+1))return null;idat=pdf.raw(im.__s)}
 else if(pr&&pr.Predictor>1)return null;
 else{const raw=await inflate(pdf.raw(im.__s));if(raw.length<H*row)return null;const fl=new Uint8Array(H*(row+1));for(let y=0;y<H;y++){fl[y*(row+1)]=0;fl.set(raw.subarray(y*row,(y+1)*row),y*(row+1)+1)}idat=await deflate(fl)}
 const ih=new Uint8Array(13);const dv=new DataView(ih.buffer);dv.setUint32(0,W);dv.setUint32(4,H);ih[8]=bpc;ih[9]=ct;ih[10]=0;ih[11]=0;ih[12]=0;
 const parts=[new Uint8Array([137,80,78,71,13,10,26,10]),chunk('IHDR',ih)];if(plte)parts.push(chunk('PLTE',plte));parts.push(chunk('IDAT',idat),chunk('IEND',new Uint8Array(0)));const n=parts.reduce((a,x)=>a+x.length,0);const out=new Uint8Array(n);let k=0;for(const x of parts){out.set(x,k);k+=x.length}return out}

function a85(b){const out=[];let t=0,n=0;let i=0;if(b[0]===60&&b[1]===126)i=2;for(;i<b.length;i++){const c=b[i];if(c===126)break;if(WS.has(c))continue;if(c===122&&n===0){out.push(0,0,0,0);continue}t=t*85+(c-33);n++;if(n===5){out.push(t>>>24&255,t>>>16&255,t>>>8&255,t&255);t=0;n=0}}
 if(n>1){for(let k=n;k<5;k++)t=t*85+84;const bytes=[t>>>24&255,t>>>16&255,t>>>8&255,t&255];out.push(...bytes.slice(0,n-1))}return new Uint8Array(out)}
function ahx(b){const out=[];let h=-1;for(const c of b){if(c===62)break;const v=c>=48&&c<=57?c-48:c>=65&&c<=70?c-55:c>=97&&c<=102?c-87:-1;if(v<0)continue;if(h<0)h=v;else{out.push(h*16+v);h=-1}}if(h>=0)out.push(h*16);return new Uint8Array(out)}
/* ---------- Prévia: como fica uma página redesenhada (texto em vetor carimbado na imagem). Só mostra na tela, não envia nada. ---------- */
async function showPreview(id,pages){setStatus('Baixando o arquivo para a prévia…');let meta=await gd(`files/${id}?fields=name,size&supportsAllDrives=true`);if(meta&&typeof meta.json==="function")meta=await meta.json();const dl=await download(id,+meta.size,g=>setStatus(`Baixando ${(g/1e6).toFixed(1)} de ${(meta.size/1e6).toFixed(1)} MB…`));
 const pdf=new PDF(dl.u);await pdf.init();const ps=await pdf.pages();const lib=await pdfjs();const doc=await lib.getDocument({data:dl.u.slice(0),isEvalSupported:false,wasmUrl:new URL('./',location.href).href}).promise;
 const box=document.createElement('div');box.id='previa';box.style.cssText='margin:20px 0';document.querySelector('main,body').prepend(box);
 const imgW=async pg=>{let best=0;const walk=async(res,d)=>{if(!res||d>3)return;const xo=await pdf.get(res.XObject);if(!xo)return;for(const k of Object.keys(xo)){const v=await pdf.get(xo[k]);if(!v)continue;if(v.Subtype&&v.Subtype.n==='Image')best=Math.max(best,v.Width||0);else if(v.Subtype&&v.Subtype.n==='Form')await walk(await pdf.get(v.Resources),d+1)}};await walk(await pdf.get(pg.res),0);return best};
 const rend=async(p,sc)=>{const pg=await doc.getPage(p);const vp=pg.getViewport({scale:sc});const c=document.createElement('canvas');c.width=Math.round(vp.width);c.height=Math.round(vp.height);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:g,viewport:vp}).promise;return c};
 for(const p of pages){setStatus(`Desenhando a página ${p}…`);const pg1=await doc.getPage(p);const w0=pg1.getViewport({scale:1}).width;const iw=(await imgW(ps[p-1]))||w0;const s1=iw/w0;
  const c1=await rend(p,s1),c2=await rend(p,s1*2),c4=await rend(p,s1*4);
  const W=c1.width,H=c1.height;const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');sg.imageSmoothingEnabled=false;sg.drawImage(c4,0,0,W,H);
  const A=c1.getContext('2d').getImageData(0,0,W,H).data,B=sg.getImageData(0,0,W,H).data;const win=Math.max(120,Math.round(W/7)),step=Math.max(10,Math.round(win/6));
  const D=new Int32Array((W+1)*(H+1));for(let y=0;y<H;y++){let row=0;for(let x=0;x<W;x++){const i=(y*W+x)*4;row+=Math.abs(A[i]-B[i])>40?1:0;D[(y+1)*(W+1)+x+1]=D[y*(W+1)+x+1]+row}}
  let best=-1,bx=0,by=0;for(let y=0;y+win<H;y+=step)for(let x=0;x+win<W;x+=step){const v=D[(y+win)*(W+1)+x+win]-D[y*(W+1)+x+win]-D[(y+win)*(W+1)+x]+D[y*(W+1)+x];if(v>best){best=v;bx=x;by=y}}
  const Z=380;const crop=(c,k)=>{const o=document.createElement('canvas');o.width=o.height=Z;const g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,bx*k,by*k,win*k,win*k,0,0,Z,Z);return o};
  const sz=c=>new Promise(r=>c.toBlob(b=>r(b.size),'image/png'));const [b1,b2]=await Promise.all([sz(c1),sz(c2)]);
  const full=document.createElement('canvas');const FH=620;full.height=FH;full.width=Math.round(W*FH/H);const fg=full.getContext('2d');fg.imageSmoothingQuality='high';fg.drawImage(c1,0,0,full.width,FH);fg.strokeStyle='#e5534b';fg.lineWidth=3;fg.strokeRect(bx*FH/H,by*FH/H,win*FH/H,win*FH/H);
  const sec=document.createElement('section');sec.className='card';sec.style.cssText='margin:0 0 20px;padding:18px;overflow:auto';sec.innerHTML=`<h2 style="margin:0 0 12px">${esc(meta.name.replace(/\.pdf$/i,''))} · página ${p}</h2><div style="display:flex;gap:20px;align-items:flex-start;flex-wrap:wrap"><div><div class="small"><b>Página inteira</b> (igual nas versões)</div><div class="pv-full"></div></div><div><div style="display:flex;gap:16px;flex-wrap:wrap"><div><div class="small"><b>No PDF</b> (texto em vetor)</div><div class="pv-a"></div></div><div><div class="small"><b>Redesenhada · mesma resolução</b></div><div class="pv-b"></div></div><div><div class="small"><b>Redesenhada · 2× resolução</b></div><div class="pv-c"></div></div></div><p class="small" style="max-width:1180px">Zoom no trecho marcado em vermelho, igual nas três. Na tela normal ficam iguais; a diferença aparece com zoom, porque no PDF o texto é redesenhado nítido em qualquer tamanho.<br>Mesma resolução: desenho praticamente igual ao original, texto vira pixels nessa resolução (~${(b1/1e6).toFixed(1)} MB esta página). 2× resolução: texto bem mais nítido no zoom; o desenho só é ampliado (~${(b2/1e6).toFixed(1)} MB esta página). Nos dois casos a página fica em PNG, sem nova compressão com perda.</p></div></div>`;
  box.append(sec);sec.querySelector('.pv-full').append(full);sec.querySelector('.pv-a').append(crop(c4,4));sec.querySelector('.pv-b').append(crop(c1,1));sec.querySelector('.pv-c').append(crop(c2,2))}
 setStatus('Prévia pronta (nada foi enviado nem mudado no Drive).');box.scrollIntoView()}
/* ---------- pdf.js para as páginas especiais ---------- */
let pdfjsP=null;const pdfjs=()=>pdfjsP||(pdfjsP=import('./pdf.min.mjs').then(m=>{m.GlobalWorkerOptions.workerSrc='./pdf.worker.min.mjs';return m}));
async function renderPng(doc,i,wantW){const page=await doc.getPage(i);const v1=page.getViewport({scale:1});const scale=Math.min(3,Math.max(1,(wantW||1600)/v1.width));const vp=page.getViewport({scale});
 const c=document.createElement('canvas');c.width=Math.round(vp.width);c.height=Math.round(vp.height);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);await page.render({canvasContext:x,viewport:vp}).promise;page.cleanup();
 const bl=await new Promise(r=>c.toBlob(r,'image/png'));c.width=c.height=0;return new Uint8Array(await bl.arrayBuffer())}

/* ---------- ZIP (sem compressão) ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function zipBlob(files){const parts=[],cd=[];let off=0;const enc=new TextEncoder();
 for(const f of files){const nm=enc.encode(f.name);const crc=crc32(f.data);const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(8,0,true);h.setUint32(14,crc,true);h.setUint32(18,f.data.length,true);h.setUint32(22,f.data.length,true);h.setUint16(26,nm.length,true);
  parts.push(new Uint8Array(h.buffer),nm,f.data);const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint32(16,crc,true);c.setUint32(20,f.data.length,true);c.setUint32(24,f.data.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);cd.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+f.data.length}
 if(off>0xFFFFFFF0)throw new Error('Arquivo grande demais (mais de 4 GB).');const cdLen=cd.reduce((s,x)=>s+x.length,0);const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cdLen,true);e.setUint32(16,off,true);
 const all=[...parts,...cd,new Uint8Array(e.buffer)];const tot=all.reduce((a,x)=>a+x.length,0);const u=new Uint8Array(tot);let k=0;for(const x of all){u.set(x,k);k+=x.length}return u}

/* ---------- Verificação: quais páginas saem 100% idênticas ---------- */
async function analyzePdf(u){const pdf=new PDF(u);await pdf.init();const pages=await pdf.pages();const bad=[];let png=0;for(let i=0;i<pages.length;i++){let r=null;try{r=await pageJpeg(pdf,pages[i])}catch(e){}if(!r)bad.push(i+1);else if(r.ext==='png')png++;if(i%16===15)await yieldNow()}return{pages:pages.length,ok:pages.length-bad.length,bad,png}}
/* ---------- Conversão de um PDF ---------- */
async function convertPdf(u,onp,strict){const pdf=new PDF(u);await pdf.init();const pages=await pdf.pages();if(!pages.length)throw new Error('PDF sem páginas.');
 const files=[];let jpg=0,png=0,pngL=0,doc=null,maxW=0;const pad=String(pages.length).length<4?4:String(pages.length).length;
 for(let i=0;i<pages.length;i++){let r=null;try{r=await pageJpeg(pdf,pages[i])}catch(e){r=null}
  if(r){files.push({name:`p${String(i+1).padStart(pad,'0')}.${r.ext||'jpg'}`,data:r.b});if(r.ext==='png')pngL++;else jpg++;maxW=Math.max(maxW,r.w)}
  else{if(strict&&!(strict==='capa'&&i===0)){const e=new Error('strict');e.strict=1;e.page=i+1;e.pages=pages.length;throw e}if(!doc){const lib=await pdfjs();doc=await lib.getDocument({data:u.slice(0),isEvalSupported:false,wasmUrl:new URL('./',location.href).href}).promise}
   files.push({name:`p${String(i+1).padStart(pad,'0')}.png`,data:await renderPng(doc,i+1,maxW||1600)});png++}
  onp&&onp(i+1,pages.length);if(i%8===7)await yieldNow()}
 if(doc){try{(doc.destroy||doc.loadingTask.destroy).call(doc.destroy?doc:doc.loadingTask)}catch(e){}}const bytes=zipBlob(files);const blob={size:bytes.length,bytes,toBlob:()=>new Blob([bytes],{type:'application/vnd.comicbook+zip'})};return{blob,pages:pages.length,jpg:jpg+pngL,jpgO:jpg,pngL,png,first:files[0].data.length}}

/* ---------- Google Drive ---------- */
const SCOPE='https://www.googleapis.com/auth/drive';let tok=null,tokExp=0;
function cfg(){let S={};try{S=JSON.parse(localStorage.getItem('estante-v1')||'{}')}catch(e){}const c=S.cfg||{};return{clientId:localStorage.getItem('conv-cid')||c.clientId||'',rootId:localStorage.getItem('conv-root')||c.rootId||'',rootName:localStorage.getItem('conv-rootname')||c.rootName||''}}
function gis(){return new Promise((res,rej)=>{if(window.google&&google.accounts)return res();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=res;s.onerror=()=>rej(new Error('Não carregou o login do Google.'));document.head.appendChild(s)})}
async function token(){if(tok&&Date.now()<tokExp-60000)return tok;const cid=cfg().clientId;if(!cid)throw new Error('Falta o Client ID.');await gis();
 return new Promise((res,rej)=>{google.accounts.oauth2.initTokenClient({client_id:cid,scope:SCOPE,callback:r=>{if(r.error)return rej(new Error(r.error));tok=r.access_token;tokExp=Date.now()+(+r.expires_in||3600)*1000;res(tok)},error_callback:e=>rej(new Error(e&&e.type==='popup_closed'?'Login cancelado.':'Não foi possível entrar no Google.'))}).requestAccessToken({prompt:''})})}
async function gd(path,opt={}){for(let n=0;;n++){const t=await token();let r;try{r=await fetch(path.startsWith('http')?path:'https://www.googleapis.com/drive/v3/'+path,{...opt,headers:{...(opt.headers||{}),Authorization:'Bearer '+t},signal:AbortSignal.timeout(opt.body&&opt.body.length>1e6?180000:40000)})}catch(e){if(n<5){await sleep(1000*(n+1));continue}throw e}
 if((r.status===429||r.status>=500)&&n<5){await sleep(1000*(n+1)*(n+1));continue}if(r.status===401&&n<1){tok=null;continue}if(!r.ok&&r.status!==308){let m='';try{m=(await r.json()).error.message}catch(e){}throw new Error(`Drive ${r.status} ${m}`)}return r}}
async function list(q,fields='files(id,name,mimeType,size,parents)'){let out=[],pt='';do{const r=await gd(`files?q=${encodeURIComponent(q)}&fields=nextPageToken,${fields}&pageSize=1000&supportsAllDrives=true&includeItemsFromAllDrives=true${pt?'&pageToken='+pt:''}`);const j=await r.json();out=out.concat(j.files||[]);pt=j.nextPageToken}while(pt);return out}
const FOLDER='application/vnd.google-apps.folder';
async function walkPdfs(id,path,acc,onp){const items=await list(`'${id}' in parents and trashed=false`);const names=new Set(items.map(x=>x.name.toLowerCase()));
 for(const f of items){if(f.mimeType===FOLDER){await walkPdfs(f.id,[...path,f.name],acc,onp)}else if(/\.pdf$/i.test(f.name)){acc.push({...f,size:+f.size||0,path,parent:id,hasCbz:names.has(f.name.replace(/(\.pdf)+$/i,'').toLowerCase()+'.cbz')})}}
 onp&&onp(acc.length);return acc}
async function download(id,size,onp){const t0=performance.now();let ttfb=0,u=new Uint8Array(size||1<<20),got=0;
 for(let att=0;att<8;att++){const ac=new AbortController();let last=Date.now();const wd=setInterval(()=>{if(Date.now()-last>45000)ac.abort()},5000);
  try{const t=await token();const r=await fetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media`,{headers:{Authorization:'Bearer '+t,...(got?{Range:`bytes=${got}-`}:{})},signal:AbortSignal.any([ac.signal,AbortSignal.timeout(60000+Math.round((size||5e7)/150))])});
   if(r.status===401){tok=null;continue}if(!r.ok&&r.status!==206)throw new Error('Drive '+r.status);if(!ttfb)ttfb=performance.now()-t0;
   const rd=r.body.getReader();for(;;){const{done,value}=await rd.read();if(done)break;last=Date.now();if(got+value.length>u.length){const n=new Uint8Array(Math.max(u.length*2,got+value.length));n.set(u.subarray(0,got));u=n}u.set(value,got);got+=value.length;onp&&onp(got)}
   clearInterval(wd);if(!size||got>=size)return{u:u.subarray(0,got),ttfb,ms:performance.now()-t0}}
  catch(e){clearInterval(wd);if(att===7)throw e;await sleep(2000*(att+1))}}
 throw new Error('download incompleto')}
async function upload(blob,name,parent,onp){const r=await gd('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&supportsAllDrives=true&fields=id',{method:'POST',headers:{'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':'application/vnd.comicbook+zip','X-Upload-Content-Length':String(blob.size)},body:JSON.stringify({name,parents:[parent],mimeType:'application/vnd.comicbook+zip'})});
 const loc=r.headers.get('Location');if(!loc)throw new Error('O Drive não aceitou o envio.');const CH=16*1024*1024;let off=0;
 while(off<blob.size){let end=Math.min(blob.size,off+CH);let rr;for(let n=0;;n++){const ac=new AbortController();const to=setTimeout(()=>ac.abort(),45000);try{rr=await fetch(loc,{method:'PUT',headers:{'Content-Range':`bytes ${off}-${end-1}/${blob.size}`},body:blob.bytes?blob.bytes.slice(off,end):blob.slice(off,end),signal:ac.signal});clearTimeout(to);if(rr.status>=500&&n<7){await sleep(1500*(n+1));continue}break}catch(e){clearTimeout(to);if(n<7){await sleep(1500*(n+1));try{const q=await fetch(loc,{method:'PUT',headers:{'Content-Range':`bytes */${blob.size}`}});if(q.status===200||q.status===201){onp&&onp(blob.size);return(await q.json()).id}if(q.status===308){const g=q.headers.get('Range');off=g?+g.split('-')[1]+1:0;end=Math.min(blob.size,off+CH)}}catch(e2){}continue}throw e}}
  if(rr.status===200||rr.status===201){onp&&onp(blob.size);return(await rr.json()).id}if(rr.status!==308)throw new Error('Falha no envio ('+rr.status+')');const rg=rr.headers.get('Range');off=rg?+rg.split('-')[1]+1:end;onp&&onp(off)}
 throw new Error('Envio incompleto')}
const folderCache=new Map(),folderP=new Map();
async function ensureFolder(parent,name){const k=parent+'/'+name;if(folderCache.has(k))return folderCache.get(k);if(folderP.has(k))return folderP.get(k);const pr=ensureFolder0(parent,name,k);folderP.set(k,pr);try{return await pr}finally{folderP.delete(k)}}
async function ensureFolder0(parent,name,k){const q=`'${parent}' in parents and name='${name.replace(/\\/g,'\\\\').replace(/'/g,"\\'")}' and mimeType='${FOLDER}' and trashed=false`;let f=(await list(q,'files(id)'))[0];
 if(!f){const r=await gd('files?fields=id&supportsAllDrives=true',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,mimeType:FOLDER,parents:[parent]})});f=await r.json()}folderCache.set(k,f.id);return f.id}
async function archiveFolder(path){let id=await ensureFolder('root',ARQ);for(const p of path)id=await ensureFolder(id,p);return id}
const ARQ='Biblioteca - PDFs originais';

/* ---------- Interface ---------- */
const st={stack:[],pdfs:[],run:false,stop:false};const DONE='conv-done';
const done=()=>{try{return JSON.parse(localStorage.getItem(DONE)||'{}')}catch(e){return{}}};const markDone=(id,info)=>{const d=done();d[id]=info;localStorage.setItem(DONE,JSON.stringify(d))};
function log(html,cls){const li=document.createElement('li');li.className=cls||'';li.innerHTML=html;$('log').prepend(li);return li}
function setStatus(t){$('status').textContent=t}
async function connect(){try{if(!cfg().clientId){$('cidbox').hidden=false;setStatus('Cole o Client ID do Google para conectar.');return}setStatus('Conectando…');await token();$('cidbox').hidden=true;$('who').textContent='● Conectado ao Google Drive';
 const pv=new URLSearchParams(location.search).get('previa');if(pv){await showPreview(pv,(new URLSearchParams(location.search).get('p')||'3').split(',').map(Number));return}
 const c=cfg();st.stack=[{id:c.rootId||'root',name:c.rootName||'Meu Drive'}];$('drive').hidden=false;await browse()}catch(e){setStatus(e.message+(/scope|access_denied/i.test(e.message)?' — confira se a permissão de editar o Drive está liberada no projeto do Google Cloud.':''))}}
async function browse(){const cur=st.stack[st.stack.length-1];$('crumb').innerHTML=st.stack.map((f,i)=>`<button class="lk" data-crumb="${i}">${esc(f.name)}</button>`).join(' / ');$('sub').innerHTML='<li class="small">Carregando…</li>';$('scan').hidden=true;st.pdfs=[];
 const items=await list(`'${cur.id}' in parents and trashed=false`);const fs=items.filter(x=>x.mimeType===FOLDER).sort((a,b)=>a.name.localeCompare(b.name,'pt',{numeric:true}));const np=items.filter(x=>/\.pdf$/i.test(x.name)).length;
 $('sub').innerHTML=fs.map(f=>`<li><button class="fold" data-fold="${f.id}" data-name="${esc(f.name)}">📁 ${esc(f.name)}</button></li>`).join('')+(np?`<li class="small">${np} PDF${np>1?'s':''} soltos nesta pasta</li>`:'')||'<li class="small">Pasta vazia</li>';
 $('here').textContent=cur.name;$('analyze').disabled=false;setStatus('Escolha a pasta e toque em “Analisar esta pasta”.')}
async function analyze(){const cur=st.stack[st.stack.length-1];$('analyze').disabled=true;setStatus('Procurando PDFs…');const acc=await walkPdfs(cur.id,[],[],n=>setStatus(`Procurando PDFs… ${n} achados`));
 const base=st.stack.slice(1).map(f=>f.name);acc.forEach(f=>f.full=[...base,...f.path]);st.pdfs=acc;const d=done();const pend=acc.filter(f=>!f.hasCbz&&!d[f.id]);const tot=acc.reduce((s,f)=>s+f.size,0),tp=pend.reduce((s,f)=>s+f.size,0);
 $('scan').hidden=false;$('sum').innerHTML=`<b>${acc.length}</b> PDFs (${gbf(tot)}) · <b>${pend.length}</b> para converter (${gbf(tp)})${acc.length-pend.length?` · ${acc.length-pend.length} já convertidos`:''}`;$('analyze').disabled=false;$('go').disabled=!pend.length;setStatus(pend.length?'Pronto para converter.':'Nada para converter aqui.')}
async function runAll(){if(st.run)return;const test=$('test').checked,move=$('move').checked,strict=$('ident').checked?($('capa').checked?'capa':true):false,verify=$('verify').checked;const d=done();let list2=st.pdfs.filter(f=>verify||(!f.hasCbz&&!d[f.id]));if(test&&!verify)list2=list2.slice(0,1);if(!list2.length)return;const rep=[];
 st.run=true;st.stop=false;$('go').disabled=true;$('pause').hidden=false;let saved=0,okN=0,i=0;const T0=performance.now();
 const one=async(f,i)=>{const li=log(`<b>${esc(f.name)}</b> <span class="small">${esc(f.full.join(' / '))}</span><div class="bar"><i></i></div><span class="msg small">baixando…</span>`);const bar=li.querySelector('i'),msg=li.querySelector('.msg');
  const setp=(p,t)=>{bar.style.width=Math.round(p*100)+'%';if(t)msg.textContent=t};
  try{if(f.size>1.6e9)throw new Error('grande demais para converter neste aparelho');
   const VK='conv-ver2';let vc={};try{vc=JSON.parse(localStorage.getItem(VK)||'{}')}catch(e){}
   if(verify&&vc[f.id]&&vc[f.id].size===f.size&&!vc[f.id].bad.length){const an=vc[f.id];rep.push({n:f.name,...an});setp(1,'');msg.innerHTML=(an.bad.length?`${an.ok} de ${an.pages} páginas idênticas · <b>${an.bad.length} precisariam ser redesenhadas</b> (pág. ${an.bad.slice(0,12).join(', ')})`:`<b>Todas as ${an.pages} páginas saem 100% idênticas</b>`)+' <span class="small">(já verificado antes)</span>';li.className=an.bad.length?'warn':'ok';return}
   const dl=await download(f.id,f.size,g=>setp(g/f.size*.45,`baixando ${mb(g)} de ${mb(f.size)}`));
   if(verify){setp(.7,'conferindo as páginas…');const an=await analyzePdf(dl.u);rep.push({n:f.name,...an});try{const v2=JSON.parse(localStorage.getItem('conv-ver2')||'{}');v2[f.id]={...an,size:f.size};localStorage.setItem('conv-ver2',JSON.stringify(v2))}catch(e){}setStatus(`Verificando ${i} de ${list2.length}…`);setp(1,'');msg.innerHTML=an.bad.length?`${an.ok} de ${an.pages} páginas idênticas · <b>${an.bad.length} precisariam ser redesenhadas</b> (pág. ${an.bad.slice(0,12).join(', ')}${an.bad.length>12?'…':''}) → no modo 100% idêntico, este fica como PDF`:`<b>Todas as ${an.pages} páginas saem 100% idênticas</b>${an.png?` (${an.png} delas como PNG com os mesmos pixels)`:''}`;li.className=an.bad.length?'warn':'ok';return}
   let r;try{r=await convertPdf(dl.u,(a,b)=>setp(.45+a/b*.2,`convertendo página ${a} de ${b}`),strict)}catch(e){if(e.strict){setp(1,'');msg.innerHTML=`A página ${e.page} de ${e.pages} não é uma foto simples. Modo 100% idêntico: mantive o PDF, nada foi mudado.`;li.className='warn';return}throw e}const out=r.blob.size;
   const speed=f.size/(dl.ms/1000);const lat=dl.ttfb;const pdfOpen=dl.ms;const cbzOpen=lat*2+r.first/speed*1000+150;
   const info=`${r.pages} páginas · ${r.jpg} idênticas ao original${r.png?` · ${r.png===1?'capa redesenhada em PNG':r.png+' redesenhadas em PNG'}`:''} · ${mb(f.size)} → ${mb(out)} (${out<=f.size?'-':'+'}${Math.abs(Math.round((1-out/f.size)*100))}%)`;
   const tinfo=`Abrir no app hoje: ~${(pdfOpen/1000).toFixed(1)} s (baixa o PDF inteiro) · em .cbz: ~${(cbzOpen/1000).toFixed(1)} s até a 1ª página (sua conexão: ${(speed/1e6).toFixed(1)} MB/s, resposta do Drive ${Math.round(lat)} ms)`;
   if(out>f.size*1.4){setp(1,'');msg.innerHTML=`${info}<br>Não compensa: o .cbz ficaria bem maior. Mantive o PDF.`;li.className='warn';markDone(f.id,{skip:1});return}
   if(test){setp(1,'');msg.innerHTML=`${info}<br>${tinfo}<br>Modo teste: nada foi enviado nem movido.`;li.className='ok';const a=document.createElement('a');a.href=URL.createObjectURL(r.blob.toBlob?r.blob.toBlob():r.blob);a.download=f.name.replace(/(\.pdf)+$/i,'')+'.cbz';a.textContent='Baixar o .cbz para conferir';a.className='lk';li.append(a);return}
   const name=f.name.replace(/(\.pdf)+$/i,'')+'.cbz';await upload(r.blob,name,f.parent,g=>setp(.65+g/out*.3,`enviando ${mb(g)} de ${mb(out)}`));
   if(move){setp(.97,'guardando o PDF original…');const dest=await archiveFolder(f.full);await gd(`files/${f.id}?addParents=${dest}&removeParents=${f.parent}&supportsAllDrives=true&fields=id`,{method:'PATCH'})}
   markDone(f.id,{cbz:name,at:Date.now()});saved+=f.size-out;okN++;setp(1,'');msg.innerHTML=`${info}${move?'<br>PDF original guardado em “'+ARQ+'”.':''}`;li.className='ok'}
  catch(e){msg.textContent='Erro: '+e.message;li.className='err'}
  doneB+=f.size;const el=(performance.now()-T0)/1000;setStatus(`${i} de ${list2.length} · ${okN} convertidos · ${Math.round(el/60)} min`);showProg(doneB,totB,el,i,list2.length);await yieldNow()};
 let doneB=0;const totB=list2.reduce((a,x)=>a+(+x.size||0),0);showProg(0,totB,0,0,list2.length);let nx=0;const W=verify?2:3;const worker=async()=>{while(!st.stop&&nx<list2.length){const k=nx++;i++;await one(list2[k],k+1)}};await Promise.all(Array.from({length:Math.min(W,list2.length)},worker));
 if(verify&&rep.length){const tot=rep.length,full=rep.filter(x=>!x.bad.length).length,pg=rep.reduce((a,x)=>a+x.pages,0);$('vsum').innerHTML=`<b>${full} de ${tot}</b> arquivos podem ser convertidos 100% idênticos (${pg.toLocaleString('pt-BR')} páginas conferidas).${tot-full?` ${tot-full} ficariam como PDF.`:''}`;st.run=false;$('pause').hidden=true;$('go').disabled=false;setStatus('Verificação terminada. Nada foi enviado nem movido.');return}
 st.run=false;$('pause').hidden=true;$('go').disabled=false;setStatus(st.stop?'Pausado. Toque em Converter para continuar de onde parou.':`Terminado: ${okN} de ${list2.length}${saved?` · ${saved>0?'economizou':'aumentou'} ${mb(Math.abs(saved))}`:''}. Na estante, toque em “Ler o Drive de novo”.`);if(!test&&!st.stop)analyze().catch(()=>{})}
async function localFiles(fl){for(const file of fl){const li=log(`<b>${esc(file.name)}</b><div class="bar"><i></i></div><span class="msg small">lendo…</span>`);const bar=li.querySelector('i'),msg=li.querySelector('.msg');
 try{const u=new Uint8Array(await file.arrayBuffer());const r=await convertPdf(u,(a,b)=>{bar.style.width=Math.round(a/b*100)+'%';msg.textContent=`convertendo página ${a} de ${b}`});
  msg.innerHTML=`${r.pages} páginas · ${r.jpg} fotos originais${r.png?` · ${r.png} redesenhadas`:''} · ${mb(file.size)} → ${mb(r.blob.size)}`;const a=document.createElement('a');a.href=URL.createObjectURL(r.blob.toBlob?r.blob.toBlob():r.blob);a.download=file.name.replace(/(\.pdf)+$/i,'')+'.cbz';a.textContent='Baixar .cbz';a.className='lk';li.append(' ',a);li.className='ok'}
 catch(e){msg.textContent='Erro: '+e.message;li.className='err'}}}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.id==='conn')connect();else if(t.id==='savecid'){const v=$('cid').value.trim();if(v){localStorage.setItem('conv-cid',v);connect()}}
 else if(t.dataset.fold){st.stack.push({id:t.dataset.fold,name:t.dataset.name});browse()}else if(t.dataset.crumb!=null){st.stack=st.stack.slice(0,+t.dataset.crumb+1);browse()}
 else if(t.id==='analyze')analyze().catch(er=>setStatus(er.message));else if(t.id==='go')runAll();else if(t.id==='pause'){st.stop=true;setStatus('Pausando depois deste arquivo…')}});
$('lf').onchange=e=>localFiles([...e.target.files]);
window.__conv={convertPdf,PDF,pageJpeg,pageContent,a85,analyzePdf};
window.__conv.dbg=async(id,size)=>{const dl=await download(id,size);const pdf=new PDF(dl.u);await pdf.init();const ps=await pdf.pages();const out=[];for(let i=0;i<ps.length;i++){let r=null;try{r=await pageJpeg(pdf,ps[i])}catch(e){}if(r)continue;const p=ps[i];let info={page:i+1,rot:await pdf.get(p.rot),box:await pdf.get(p.box),crop:await pdf.get(p.crop)};try{info.cs=(await pageContent(pdf,p)).slice(0,300);const res=await pdf.get(p.res);const xo=await pdf.get(res&&res.XObject);if(xo){info.x={};for(const k of Object.keys(xo)){const im=await pdf.get(xo[k]);const d={};for(const kk of Object.keys(im||{})){if(kk==='__s')continue;d[kk]=JSON.stringify(im[kk]).slice(0,120)}if(im&&im.SMask){const sm=await pdf.get(im.SMask);d.sm={};for(const kk of Object.keys(sm||{}))if(kk!=='__s')d.sm[kk]=JSON.stringify(sm[kk]).slice(0,120);try{const mb=await pdf.decode(sm.__s);d.smLen=mb.length;let mn=255;for(const v of mb)if(v<mn)mn=v;d.smMin=mn}catch(e){d.smErr=e.message}}if(im&&im.Subtype&&im.Subtype.n==='Image'){try{const r=await flatePng(pdf,im);d.png=r?r.b.length:null}catch(e){d.pngErr=e.message}}info.x[k]=d}}}catch(e){info.err=e.message}out.push(info)}return out};
if(cfg().clientId)$('who').textContent='Client ID encontrado: toque em Conectar.';
