/* Conversor da Biblioteca — ponte entre o robô do GitHub e o Drive do Levi.
   Só aceita pedidos assinados pelo próprio GitHub para o repositório Akym15/estante (OIDC),
   e só lê/escreve dentro da pasta Biblioteca (e guarda originais em "Biblioteca - PDFs originais"). */
const LIB = '1nMJVQa99VHeMKfUk96l_45AzggkK942J';   // pasta Biblioteca
const ARQ = 'Biblioteca - PDFs originais';
const REPO = 'Akym15/estante';
const AUD = 'estante-gas';

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents);
    verifyJwt(q.jwt);
    let r;
    if (q.a === 'list') r = listPdfs(q.root || LIB);
    else if (q.a === 'chunk') r = chunk(q.id, +q.start, +q.len);
    else if (q.a === 'upstart') r = upStart(q.name, q.parent, +q.size);
    else if (q.a === 'move') r = moveOriginal(q.id, q.parent, q.path || []);
    else if (q.a === 'prog') { PropertiesService.getScriptProperties().setProperty('prog', JSON.stringify(q.p || {}).slice(0, 8000)); r = {}; }
    else if (q.a === 'mark') { assertInLib(q.id, true); PropertiesService.getScriptProperties().setProperty('m_' + q.id, String(q.note || '').slice(0, 200)); r = {}; }
    else throw new Error('ação desconhecida');
    return out(Object.assign({ ok: true }, r));
  } catch (err) {
    return out({ ok: false, err: String(err && err.message || err) });
  }
}
function doGet() {
  let p = null; try { p = JSON.parse(PropertiesService.getScriptProperties().getProperty('prog') || 'null'); } catch (e) {}
  return out({ ok: true, info: 'Conversor da Biblioteca', prog: p });
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------- Assinatura do GitHub (OIDC, RS256) ---------- */
function bytes(sb) { const u = new Array(sb.length); for (let i = 0; i < sb.length; i++) u[i] = sb[i] & 255; return u; }
function b64u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return bytes(Utilities.base64Decode(s)); }
function big(arr) { let h = '0x'; for (const b of arr) h += (b < 16 ? '0' : '') + b.toString(16); return BigInt(h); }
function modPow(b, e, m) { let r = BigInt(1); b %= m; while (e > BigInt(0)) { if (e & BigInt(1)) r = r * b % m; e >>= BigInt(1); b = b * b % m; } return r; }
function jwks() {
  const c = CacheService.getScriptCache(); const k = c.get('jwks');
  if (k) return JSON.parse(k);
  const j = UrlFetchApp.fetch('https://token.actions.githubusercontent.com/.well-known/jwks').getContentText();
  c.put('jwks', j, 3600); return JSON.parse(j);
}
function verifyJwt(jwt) {
  if (!jwt) throw new Error('sem assinatura');
  const p = String(jwt).split('.'); if (p.length !== 3) throw new Error('assinatura inválida');
  const head = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(pad(p[0]))).getDataAsString());
  const body = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(pad(p[1]))).getDataAsString());
  if (head.alg !== 'RS256') throw new Error('algoritmo não aceito');
  let key = (jwks().keys || []).find(k => k.kid === head.kid);
  if (!key) { CacheService.getScriptCache().remove('jwks'); key = (jwks().keys || []).find(k => k.kid === head.kid); }
  if (!key) throw new Error('chave do GitHub não encontrada');
  const n = b64u(key.n), e = big(b64u(key.e)), N = big(n), s = big(b64u(p[2]));
  const m = modPow(s, e, N); let hex = m.toString(16); while (hex.length < n.length * 2) hex = '0' + hex;
  const h = bytes(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, p[0] + '.' + p[1], Utilities.Charset.US_ASCII));
  const di = '3031300d060960864801650304020105000420' + h.map(b => (b < 16 ? '0' : '') + b.toString(16)).join('');
  const want = '0001' + 'ff'.repeat(n.length - 3 - di.length / 2) + '00' + di;
  if (hex !== want) throw new Error('assinatura não confere');
  const now = Date.now() / 1000;
  if (body.iss !== 'https://token.actions.githubusercontent.com') throw new Error('emissor inválido');
  if (body.aud !== AUD) throw new Error('público inválido');
  if (body.repository !== REPO || body.ref !== 'refs/heads/main') throw new Error('repositório não autorizado');
  if (['schedule', 'workflow_dispatch'].indexOf(body.event_name) < 0) throw new Error('evento não autorizado');
  if (!(body.exp > now) || (body.nbf && body.nbf > now + 60)) throw new Error('assinatura vencida');
  return body;
}
function pad(s) { while (s.length % 4) s += '='; return s; }

/* ---------- Só dentro da Biblioteca ---------- */
function folderInLib(fid) {
  const c = CacheService.getScriptCache();
  if (fid === LIB || c.get('in_' + fid)) return true;
  let cur = [fid];
  for (let d = 0; d < 15 && cur.length; d++) {
    const next = [];
    for (const id of cur) {
      if (id === LIB) { c.put('in_' + fid, '1', 21600); return true; }
      const it = DriveApp.getFolderById(id).getParents();
      while (it.hasNext()) next.push(it.next().getId());
    }
    cur = next;
  }
  return false;
}
function assertInLib(id, isFile) {
  const it = isFile ? DriveApp.getFileById(id).getParents() : null;
  if (!isFile) { if (!folderInLib(id)) throw new Error('fora da Biblioteca'); return; }
  while (it.hasNext()) if (folderInLib(it.next().getId())) return;
  throw new Error('fora da Biblioteca');
}

/* ---------- Ações ---------- */
function listPdfs(root) {
  if (!folderInLib(root)) throw new Error('fora da Biblioteca');
  const props = PropertiesService.getScriptProperties().getProperties();
  const libPath = pathFromLib(root);
  const files = [];
  const walk = (folder, path) => {
    const names = {}, pdfs = [];
    const fi = folder.getFiles();
    while (fi.hasNext()) { const f = fi.next(); const nm = f.getName(); names[nm.toLowerCase()] = 1; if (/\.pdf$/i.test(nm)) pdfs.push(f); }
    for (const f of pdfs) {
      const base = f.getName().replace(/(\.pdf)+$/i, '');
      files.push({ id: f.getId(), name: f.getName(), size: f.getSize(), parent: folder.getId(), path: path, hasCbz: !!names[(base + '.cbz').toLowerCase()], kept: props['m_' + f.getId()] || '' });
    }
    const sub = folder.getFolders();
    const subs = []; while (sub.hasNext()) subs.push(sub.next());
    subs.sort((a, b) => a.getName().localeCompare(b.getName(), 'pt', { numeric: true }));
    for (const s of subs) walk(s, path.concat([s.getName()]));
  };
  walk(DriveApp.getFolderById(root), libPath);
  return { files: files };
}
function pathFromLib(fid) {
  const p = []; let id = fid;
  for (let d = 0; d < 15 && id !== LIB; d++) { const f = DriveApp.getFolderById(id); p.unshift(f.getName()); const it = f.getParents(); if (!it.hasNext()) break; id = it.next().getId(); }
  return p;
}
function chunk(id, start, len) {
  assertInLib(id, true);
  len = Math.min(len, 20 * 1024 * 1024);
  const r = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + id + '?alt=media', { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), Range: 'bytes=' + start + '-' + (start + len - 1) }, muteHttpExceptions: true });
  if (r.getResponseCode() >= 300) throw new Error('Drive ' + r.getResponseCode());
  return { b64: Utilities.base64Encode(r.getContent()) };
}
function upStart(name, parent, size) {
  if (!folderInLib(parent)) throw new Error('fora da Biblioteca');
  if (!/\.cbz$/i.test(name)) throw new Error('só .cbz');
  const r = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id', {
    method: 'post', contentType: 'application/json; charset=UTF-8',
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Upload-Content-Type': 'application/vnd.comicbook+zip', 'X-Upload-Content-Length': String(size) },
    payload: JSON.stringify({ name: name, parents: [parent], mimeType: 'application/vnd.comicbook+zip' }), muteHttpExceptions: true
  });
  const loc = r.getHeaders()['Location'] || r.getHeaders()['location'];
  if (!loc) throw new Error('Drive não abriu o envio (' + r.getResponseCode() + ')');
  return { url: loc };
}
function ensure(parent, name) {
  const it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}
function moveOriginal(id, parent, path) {
  assertInLib(id, true);
  let dest = ensure(DriveApp.getRootFolder(), ARQ);
  for (const p of path) dest = ensure(dest, p);
  DriveApp.getFileById(id).moveTo(dest);
  return {};
}
/* Para conferir no editor que a autorização funcionou */
function testar() { Logger.log(DriveApp.getFolderById(LIB).getName()); Logger.log(UrlFetchApp.fetch('https://token.actions.githubusercontent.com/.well-known/jwks').getResponseCode()); }
