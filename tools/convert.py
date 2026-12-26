"""Conversor PDF -> CBZ sem perda, para rodar no GitHub Actions (sem o PC ligado).

Regras (iguais às do conversor.html):
- Página que é uma foto JPEG simples: a foto vai para o .cbz exatamente como está (mesmos bytes).
- Página que é uma imagem sem perda (Flate): vira PNG com exatamente os mesmos pixels.
- Se só a capa (página 1) não puder sair idêntica, ela é redesenhada em PNG em alta resolução.
- Qualquer outra página diferente: o PDF fica como está (nada é enviado nem movido).
O acesso ao Drive passa pelo script "Conversor da Biblioteca" na conta Google do Levi,
que confere a assinatura do GitHub (OIDC) e só mexe dentro da pasta Biblioteca.
"""
import io, zlib, os, sys, time, json, zipfile, base64
import requests, pikepdf
from PIL import Image

GAS_URL = os.environ.get("GAS_URL", "")
ROOT = os.environ.get("ROOT_ID", "")
BUDGET = float(os.environ.get("BUDGET_MIN", "320")) * 60
ALLOW_COVER = os.environ.get("ALLOW_COVER", "1") == "1"
DRY_RUN = os.environ.get("DRY_RUN", "") == "1"      # só testa: baixa e converte, não envia nem move nada
MAX_FILES = int(os.environ.get("MAX_FILES", "0") or 0)
# arquivos que o Levi autorizou redesenhar (texto dos balões em vetor): só as páginas que não saem idênticas, com o dobro da resolução da imagem
AUTO_REDRAW_MAX = int(os.environ.get("AUTO_REDRAW_MAX", "5") or 0)
REDRAW_IDS = set(x.strip() for x in os.environ.get("REDRAW_IDS", "").split(",") if x.strip())
T0 = time.time()


class Strict(Exception):
    pass


# ---------------- PDF -> lista de imagens ----------------
TEXT_OPS = {"Tj", "TJ", "'", '"'}
PAINT_OPS = {"re", "f", "F", "f*", "S", "s", "B", "B*", "b", "b*", "sh", "BI", "EI", "ID", "m", "l", "c", "v", "y", "h"}
OK_CS = {"/DeviceGray", "/DeviceRGB", "/CalGray", "/CalRGB"}


def inherited(page_obj, key):
    o = page_obj
    for _ in range(40):
        if o is None:
            return None
        if key in o:
            return o[key]
        o = o.get("/Parent")
    return None


def single_draw(stream_owner, resources):
    """Devolve o XObject desenhado se o conteúdo for só 'desenhe esta imagem'; senão None."""
    ops = pikepdf.parse_content_stream(stream_owner)
    names = []
    tr_modes = set()
    for operands, op in ops:
        o = str(op)
        if o == "Do":
            names.append(str(operands[0]))
        elif o == "Tr":
            tr_modes.add(int(operands[0]))
        elif o in TEXT_OPS:
            if not (tr_modes and tr_modes <= {3}):
                return None
        elif o in PAINT_OPS:
            return None
    if len(names) != 1 or resources is None or "/XObject" not in resources:
        return None
    xo = resources.XObject.get(names[0])
    return xo


def color_ok(im):
    cs = im.get("/ColorSpace")
    if cs is None:
        return False
    if isinstance(cs, pikepdf.Name):
        return str(cs) in OK_CS
    if isinstance(cs, pikepdf.Array) and len(cs) >= 1:
        k = str(cs[0])
        if k == "/ICCBased":
            return int(cs[1].get("/N", 0)) in (1, 3)
        if k in ("/Indexed", "/I"):
            base = cs[1]
            if isinstance(base, pikepdf.Array) and str(base[0]) == "/ICCBased":
                return int(base[1].get("/N", 0)) == 3
            if isinstance(base, pikepdf.Array) and str(base[0]) == "/CalRGB":
                return True
            return str(base) in ("/DeviceRGB", "/CalRGB")
    return False


def a85(b):
    b = bytes(x for x in b if x not in b" \t\r\n\x0c\x00")
    if b.startswith(b"<~"):
        b = b[2:]
    i = b.find(b"~>")
    if i >= 0:
        b = b[:i]
    return base64.a85decode(b)


def ahx(b):
    h = bytes(x for x in b if chr(x) in "0123456789abcdefABCDEF" or x == 62)
    h = h.split(b">")[0]
    if len(h) % 2:
        h += b"0"
    return bytes.fromhex(h.decode())


def page_image(page):
    """(bytes, ext, largura) idênticos ao original, ou None."""
    po = page.obj
    rot = int(inherited(po, "/Rotate") or 0) % 360
    swap = False
    if rot:
        # página girada pelo PDF com o desenho girado de volta: fica em pé, igual à foto
        b0 = inherited(po, "/CropBox") or inherited(po, "/MediaBox")
        ops = pikepdf.parse_content_stream(page)
        if not ops or str(ops[0][1]) != "cm" or b0 is None:
            return None
        v = [float(x) for x in ops[0][0]]
        W0, H0 = abs(float(b0[2]) - float(b0[0])), abs(float(b0[3]) - float(b0[1]))
        if rot == 90 and v[:4] == [0, 1, -1, 0] and abs(v[4] - W0) < 0.5 and v[5] == 0:
            swap = True
        elif rot == 270 and v[:4] == [0, -1, 1, 0] and v[4] == 0 and abs(v[5] - H0) < 0.5:
            swap = True
        else:
            return None
    res = inherited(po, "/Resources")
    try:
        xo = single_draw(page, res)
    except Exception:
        return None
    owners = [page]
    for _ in range(3):
        if xo is None:
            return None
        if xo.get("/Subtype") == "/Form":
            owners.append(xo)
            try:
                xo = single_draw(xo, xo.get("/Resources") or res)
            except Exception:
                return None
            continue
        break
    im = xo
    if im is None or im.get("/Subtype") != "/Image":
        return None
    if "/Decode" in im or bool(im.get("/ImageMask", False)):
        return None
    if "/Mask" in im:
        mk = im.Mask
        cs0 = im.get("/ColorSpace")
        f0 = im.get("/Filter")
        fl0 = [str(x) for x in f0] if isinstance(f0, pikepdf.Array) else [str(f0)]
        if not (isinstance(mk, pikepdf.Array) and len(mk) == 2 and int(mk[0]) == int(mk[1])
                and isinstance(cs0, pikepdf.Array) and str(cs0[0]) in ("/Indexed", "/I")
                and fl0 in (["/FlateDecode"], ["/Fl"])):
            return None
    filt = im.get("/Filter")
    fl = [str(x) for x in filt] if isinstance(filt, pikepdf.Array) else ([str(filt)] if filt is not None else [])
    W, H = int(im.Width), int(im.Height)
    box = inherited(po, "/CropBox") or inherited(po, "/MediaBox")
    if box is not None and len(box) == 4:
        bw, bh = abs(float(box[2]) - float(box[0])), abs(float(box[3]) - float(box[1]))
        if swap:
            bw, bh = bh, bw
        if bh and abs(W / H - bw / bh) / (bw / bh) > 0.06:
            # imagem menor que a página (ex.: página dupla deitada com faixas brancas): aceita se não estiver distorcida
            cms = [[float(x) for x in o_] for ow in owners for o_, op in pikepdf.parse_content_stream(ow) if str(op) == "cm"]
            sc = [m for m in cms if m[1] == 0 and m[2] == 0 and abs(m[0]) > 1 and abs(m[3]) > 1]
            if len(sc) != 1 or abs(abs(sc[0][0] / sc[0][3]) - W / H) / (W / H) > 0.01:
                return None
    if fl and fl[-1] in ("/DCTDecode", "/DCT") and all(f in ("/ASCII85Decode", "/A85", "/ASCIIHexDecode", "/AHx", "/FlateDecode", "/Fl") for f in fl[:-1]):
        if "/SMask" in im:
            # foto JPEG com máscara: só aceita se a máscara for opaca, ou só tiver sobras da compressão na beirada (até 8 px)
            sm = im.SMask
            if "/Matte" in sm or int(sm.get("/BitsPerComponent", 8)) != 8:
                return None
            if "/Decode" in sm and [float(x) for x in sm.Decode] != [0.0, 1.0]:
                return None
            mw, mh = int(sm.Width), int(sm.Height)
            sf = sm.get("/Filter")
            sfl = [str(x) for x in sf] if isinstance(sf, pikepdf.Array) else ([str(sf)] if sf is not None else [])
            try:
                if sfl and sfl[-1] in ("/DCTDecode", "/DCT"):
                    rb = sm.read_raw_bytes()
                    for f in sfl[:-1]:
                        if f not in ("/FlateDecode", "/Fl"):
                            return None
                        rb = zlib.decompress(rb)
                    import numpy as np
                    m = np.asarray(Image.open(io.BytesIO(rb)).convert("L"))
                else:
                    import numpy as np
                    m = np.frombuffer(sm.read_bytes()[:mw * mh], np.uint8).reshape(mh, mw)
            except Exception:
                return None
            if m.shape != (mh, mw):
                return None
            E = 8
            if (m[E:mh - E, E:mw - E] != 255).any():
                return None
        data = im.read_raw_bytes()
        for f in fl[:-1]:
            data = a85(data) if f in ("/ASCII85Decode", "/A85") else zlib.decompress(data) if f in ("/FlateDecode", "/Fl") else ahx(data)
        if data[:2] != b"\xff\xd8":
            return None
        return data, "jpg", W
    if fl in (["/FlateDecode"], ["/Fl"]):
        if not color_ok(im):
            return None
        bpc = int(im.get("/BitsPerComponent", 8))
        if bpc not in (1, 2, 4, 8):
            return None
        sm = im.get("/SMask")
        if sm is not None:
            sf = sm.get("/Filter")
            if bpc != 8 or "/Matte" in sm or "/Decode" in sm or int(sm.Width) != W or int(sm.Height) != H or str(sf) not in ("/FlateDecode", "/Fl", "/DCTDecode", "/DCT"):
                return None
        png = flate_png(im, W, H, bpc)
        return (png, "png", W) if png else None
    return None


def _chunk(t, d):
    import zlib, struct
    return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xFFFFFFFF)


def flate_png(im, W, H, bpc):
    """PNG com exatamente os mesmos pixels da imagem Flate do PDF."""
    import zlib, struct
    cs = im.ColorSpace
    plte = None
    if isinstance(cs, pikepdf.Array) and str(cs[0]) == "/ICCBased":
        cs = pikepdf.Name("/DeviceGray") if int(cs[1].N) == 1 else pikepdf.Name("/DeviceRGB")
    if isinstance(cs, pikepdf.Array) and str(cs[0]) in ("/Indexed", "/I"):
        hival = int(cs[2]); lk = cs[3]
        L = lk.read_bytes() if isinstance(lk, pikepdf.Stream) else bytes(lk)
        if len(L) < (hival + 1) * 3:
            return None
        plte = L[:(hival + 1) * 3]; ct, nc = 3, 1
        if "/Mask" in im:
            # cor marcada como transparente: no PDF ela mostra o branco da folha
            k = int(im.Mask[0])
            if not 0 <= k <= hival:
                return None
            plte = plte[:k * 3] + b"\xff\xff\xff" + plte[k * 3 + 3:]
    elif str(cs) in ("/DeviceGray", "/CalGray"):
        ct, nc = 0, 1
    elif str(cs) in ("/DeviceRGB", "/CalRGB"):
        ct, nc = 2, 3
    else:
        return None
    raw = im.read_bytes()
    row = (W * nc * bpc + 7) // 8
    if len(raw) < row * H:
        return None
    sm = im.get("/SMask")
    if sm is not None:
        if ct == 3:
            return None
        import numpy as np
        c = np.frombuffer(raw[:row * H], np.uint8).reshape(H, W, nc)
        if str(sm.get("/Filter")) in ("/DCTDecode", "/DCT"):
            # máscara salva em JPEG: aplica sobre o branco, como o leitor de PDF faz (PNG sem perda)
            m = Image.open(io.BytesIO(sm.read_raw_bytes())).convert("L")
            if m.size != (W, H):
                return None
            a = np.asarray(m).astype(np.int32)[..., None]
            px = np.where(a == 255, c, np.floor((a * c + (255 - a) * 255) / 255 + 0.5)).astype(np.uint8).reshape(H, W * nc)
        else:
            al = sm.read_bytes()
            if len(al) < W * H:
                return None
            a = np.frombuffer(al[:W * H], np.uint8).reshape(H, W, 1)
            px = np.concatenate([c, a], axis=2).reshape(H, W * (nc + 1))
            ct = 4 if ct == 0 else 6
        rows = np.concatenate([np.zeros((H, 1), np.uint8), px], axis=1).tobytes()
    else:
        mv = memoryview(raw)
        rows = b"".join(b"\x00" + bytes(mv[y * row:(y + 1) * row]) for y in range(H))
    ihdr = struct.pack(">IIBBBBB", W, H, bpc, ct, 0, 0, 0)
    out = b"\x89PNG\r\n\x1a\n" + _chunk(b"IHDR", ihdr)
    if plte:
        out += _chunk(b"PLTE", plte)
    return out + _chunk(b"IDAT", zlib.compress(rows, 9)) + _chunk(b"IEND", b"")


def render_png(pdf_bytes, index, want_w, max_scale=3.0):
    import pypdfium2 as pdfium
    doc = pdfium.PdfDocument(pdf_bytes)
    page = doc[index]
    w, h = page.get_size()
    scale = min(max_scale, max(1.0, (want_w or 1600) / w))
    bmp = page.render(scale=scale, fill_color=(255, 255, 255, 255))
    pil = bmp.to_pil()
    buf = io.BytesIO()
    pil.save(buf, "PNG", compress_level=9)
    page.close(); doc.close()
    return buf.getvalue()


def page_image_width(pg):
    best = 0
    def walk(res, d=0):
        nonlocal best
        xo = res.get("/XObject") if res is not None else None
        if xo is None or d > 3:
            return
        for k in xo.keys():
            v = xo[k]
            if v.get("/Subtype") == "/Image":
                best = max(best, int(v.Width))
            elif v.get("/Subtype") == "/Form":
                walk(v.get("/Resources"), d + 1)
    walk(inherited(pg.obj, "/Resources"))
    return best


def convert_pdf(pdf_bytes, allow_cover=True, redraw2x=False):
    pdf = pikepdf.open(io.BytesIO(pdf_bytes))
    pages = list(pdf.pages)
    if not pages:
        raise Strict("PDF sem páginas")
    pad = max(4, len(str(len(pages))))
    files, bad, maxw, stats = [], [], 0, {"jpg": 0, "png": 0, "capa": 0}
    for i, pg in enumerate(pages):
        r = None
        try:
            r = page_image(pg)
        except Exception:
            r = None
        if r is None:
            bad.append(i)
            files.append(None)
            continue
        data, ext, w = r
        maxw = max(maxw, w)
        stats[ext] += 1
        files.append((f"p{str(i + 1).zfill(pad)}.{ext}", data))
    # regra combinada com o Levi: se só poucas páginas (até AUTO_REDRAW_MAX) não saem idênticas, redesenha essas em 2x sozinho
    if bad and not redraw2x and not (allow_cover and bad == [0]) and len(bad) <= AUTO_REDRAW_MAX:
        redraw2x = True
    if bad and redraw2x:
        for b in bad:
            iw = page_image_width(pages[b]) or maxw or 1600
            files[b] = (f"p{str(b + 1).zfill(pad)}.png", render_png(pdf_bytes, b, iw * 2, max_scale=8.0))
        stats["redesenhadas"] = len(bad)
        bad = []
    if bad:
        if allow_cover and bad == [0]:
            files[0] = (f"p{'1'.zfill(pad)}.png", render_png(pdf_bytes, 0, maxw or 1600))
            stats["capa"] = 1
        else:
            raise Strict(f"páginas que não saem idênticas: {', '.join(str(b + 1) for b in bad[:12])}")
    out = io.BytesIO()
    with zipfile.ZipFile(out, "w", zipfile.ZIP_STORED) as z:
        for name, data in files:
            z.writestr(name, data)
    blob = out.getvalue()
    # conferência final: mesmo número de páginas
    if len(zipfile.ZipFile(io.BytesIO(blob)).namelist()) != len(pages):
        raise Strict("contagem de páginas não bateu")
    stats["pages"] = len(pages)
    return blob, stats


# ---------------- Acesso ao Drive pelo script da conta Google ----------------
_tok = {"v": None, "t": 0}


def oidc():
    if _tok["v"] and time.time() - _tok["t"] < 240:
        return _tok["v"]
    url = os.environ["ACTIONS_ID_TOKEN_REQUEST_URL"] + "&audience=estante-gas"
    r = requests.get(url, headers={"Authorization": "Bearer " + os.environ["ACTIONS_ID_TOKEN_REQUEST_TOKEN"]}, timeout=30)
    r.raise_for_status()
    _tok.update(v=r.json()["value"], t=time.time())
    return _tok["v"]


def gas(a, **kw):
    for n in range(6):
        try:
            r = requests.post(GAS_URL, data=json.dumps({"jwt": oidc(), "a": a, **kw}), headers={"Content-Type": "text/plain"}, timeout=330)
            j = r.json()
            if j.get("ok"):
                return j
            raise RuntimeError(j.get("err") or "erro")
        except Exception as e:
            if n == 5 or "fora da Biblioteca" in str(e):
                raise
            print(f"  tentando de novo ({a}): {e}", flush=True)
            time.sleep(5 * (n + 1))


def download(fid, size):
    parts, pos, CH = [], 0, 24 * 1024 * 1024
    while pos < size:
        j = gas("chunk", id=fid, start=pos, len=min(CH, size - pos))
        b = base64.b64decode(j["b64"])
        if not b:
            raise RuntimeError("pedaço vazio")
        parts.append(b)
        pos += len(b)
    data = b"".join(parts)
    if len(data) != size:
        raise RuntimeError("tamanho baixado não bate")
    return data


def upload(blob, name, parent):
    url = gas("upstart", name=name, parent=parent, size=len(blob))["url"]
    CH, pos = 32 * 1024 * 1024, 0
    while pos < len(blob):
        end = min(len(blob), pos + CH)
        for n in range(6):
            try:
                r = requests.put(url, data=blob[pos:end], headers={"Content-Range": f"bytes {pos}-{end - 1}/{len(blob)}"}, timeout=300)
                if r.status_code >= 500:
                    raise RuntimeError(str(r.status_code))
                break
            except Exception:
                if n == 5:
                    raise
                time.sleep(5 * (n + 1))
        if r.status_code in (200, 201):
            return r.json().get("id")
        if r.status_code != 308:
            raise RuntimeError(f"envio falhou ({r.status_code})")
        rg = r.headers.get("Range")
        pos = int(rg.split("-")[1]) + 1 if rg else end
    raise RuntimeError("envio incompleto")


CONV_VERSION = "v5"   # muda quando o conversor aprende casos novos: arquivos mantidos antes são tentados de novo
ROOT_NAMES = {"1pqNl420kwvdILFjgBkKp69n9Zpx7OihY": "Mangás", "1edoqe3A_TIZ6e2cYXnghpDEGOkc9m4v-": "HQs"}


def report(p):
    if DRY_RUN:
        return
    try:
        gas("prog", p=p)
    except Exception as e:
        print(f"  (não consegui atualizar o progresso: {e})", flush=True)


def main():
    if not GAS_URL:
        sys.exit("Falta o endereço do script (GAS_URL).")
    roots = [r for r in ROOT.split(",") if r.strip()]
    ok = kept = err = 0
    left = 0
    st = {"estado": "rodando", "inicio": int(T0), "fases": [], "convertidos": 0, "mantidos": 0, "erros": 0}
    for ri, root in enumerate(roots):
        nome = ROOT_NAMES.get(root, "Pasta")
        lst = gas("list", root=root)["files"]
        pend = [f for f in lst if not f["hasCbz"]]
        old_kept = [f for f in pend if f.get("kept") and f["kept"].startswith(CONV_VERSION + "|") and f["id"] not in REDRAW_IDS]
        todo = [f for f in pend if f not in old_kept]
        if MAX_FILES:
            todo = todo[:MAX_FILES]
        tb = sum(int(f["size"]) for f in todo)
        fase = {"nome": nome, "total": len(todo), "feitos": 0, "bytes": tb, "bytesFeitos": 0, "aguardando": len(old_kept)}
        st["fases"].append(fase)
        print(f"[{nome}] {len(lst)} PDFs, {len(todo)} para converter, {len(old_kept)} mantidos como PDF", flush=True)
        report(dict(st, atualizado=int(time.time())))
        new_kept = []
        for f in todo:
            if time.time() - T0 > BUDGET:
                print("Tempo desta rodada acabou; a próxima continua daqui.", flush=True)
                break
            label = " / ".join(f["path"] + [f["name"]])
            st["atual"] = " / ".join(f["path"][1:3]) or nome   # só a obra (o endereço do progresso é público)
            try:
                data = download(f["id"], int(f["size"]))
                try:
                    blob, s2 = convert_pdf(data, ALLOW_COVER, f["id"] in REDRAW_IDS)
                except Strict as e:
                    kept += 1
                    new_kept.append(f["name"])
                    print(f"MANTIDO COMO PDF  {label}: {e}", flush=True)
                    if not DRY_RUN:
                        gas("mark", id=f["id"], note=(CONV_VERSION + "|" + str(e))[:200])
                    continue
                if len(blob) > int(f["size"]) * 1.4 and f["id"] not in REDRAW_IDS:
                    kept += 1
                    new_kept.append(f["name"])
                    print(f"MANTIDO COMO PDF  {label}: o .cbz ficaria bem maior", flush=True)
                    if not DRY_RUN:
                        gas("mark", id=f["id"], note=CONV_VERSION + "|cbz maior")
                    continue
                info = f"{s2['pages']} pág. ({s2['jpg']} JPEG idênticas, {s2['png']} PNG mesmos pixels{', capa redesenhada' if s2['capa'] else ''}{(', %d redesenhadas em 2x' % s2['redesenhadas']) if s2.get('redesenhadas') else ''})"
                if DRY_RUN:
                    ok += 1
                    print(f"TESTE OK  {label}: {info} · {len(blob)} bytes · nada enviado", flush=True)
                    continue
                name = f["name"]
                while name.lower().endswith(".pdf"):
                    name = name[:-4]
                upload(blob, name + ".cbz", f["parent"])
                gas("move", id=f["id"], parent=f["parent"], path=f["path"])
                ok += 1
                print(f"OK  {label}: {info}", flush=True)
            except Exception as e:
                if "fora da Biblioteca" in str(e):
                    print(f"PULADO  {label}: o arquivo saiu da pasta durante a rodada", flush=True)
                else:
                    err += 1
                    print(f"ERRO  {label}: {e}", flush=True)
            finally:
                fase["feitos"] += 1
                fase["bytesFeitos"] += int(f["size"])
                st.update(convertidos=ok, mantidos=kept, erros=err)
                report(dict(st, atualizado=int(time.time())))
        fase["aguardando"] += len(new_kept)
        left = fase["total"] - fase["feitos"]
        if left > 0:
            break   # tempo acabou: a próxima rodada continua nesta mesma pasta
        if fase["aguardando"] and ri + 1 < len(roots):
            print(f"[{nome}] ainda há {fase['aguardando']} arquivo(s) mantidos como PDF; a próxima pasta espera estes ficarem 100%.", flush=True)
            st["bloqueado"] = f"{nome}: {fase['aguardando']} arquivo(s) aguardando decisão"
            break
    st.pop("atual", None)
    st.update(estado="fim" if left == 0 else "continua", convertidos=ok, mantidos=kept, erros=err)
    report(dict(st, atualizado=int(time.time())))
    print(f"Fim da rodada: {ok} convertidos, {kept} mantidos como PDF, {err} erros.", flush=True)
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as fh:
            fh.write(f"left={0 if (DRY_RUN or MAX_FILES) else left}\n")


if __name__ == "__main__":
    main()
