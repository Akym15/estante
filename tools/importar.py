"""Importa um mangá de uma pasta compartilhada (link público) para uma pasta da Biblioteca,
já convertido para .cbz com as mesmas regras do robô (fotos idênticas; só a capa pode ser redesenhada).
Entrada: DEST (pasta na Biblioteca) e IDS (ids dos PDFs, separados por vírgula). Pula o que já existe no destino."""
import os, re, sys, time, urllib.parse
import requests
sys.path.insert(0, os.path.dirname(__file__))
import convert as C

DEST = os.environ.get("DEST", "")
IDS = [x.strip() for x in os.environ.get("IDS", "").split(",") if x.strip()]
# JOBS: "destino|pasta_compartilhada;destino|pasta_compartilhada" (lê a pasta pública e as subpastas)
JOBS = [tuple(x.split("|", 1)) for x in os.environ.get("JOBS", "").split(";") if "|" in x]
LIST_ONLY = os.environ.get("LIST_ONLY", "") == "1"
EXCL = re.compile(os.environ["EXCL"], re.I) if os.environ.get("EXCL") else None   # caminho/nome a deixar de fora
INCL = re.compile(os.environ["INCL"], re.I) if os.environ.get("INCL") else None   # só estes
REDRAW = re.compile(os.environ["REDRAW"], re.I) if os.environ.get("REDRAW") else None   # autorizados a redesenhar em 2x as páginas que não saem idênticas
RENAME = [tuple(x.split("=>", 1)) for x in os.environ.get("RENAME", "").split(";") if "=>" in x]   # "padrão=>novo nome"
T0 = time.time(); BUDGET = float(os.environ.get("BUDGET_MIN", "320")) * 60


def public_download(fid):
    s = requests.Session()
    url = f"https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t"
    for n in range(5):
        try:
            r = s.get(url, timeout=600)
            ct = r.headers.get("Content-Type", "")
            if r.status_code == 200 and "text/html" not in ct:
                cd = r.headers.get("Content-Disposition", "")
                m = re.search(r"filename\*=UTF-8''([^;]+)", cd) or re.search(r'filename="([^"]+)"', cd)
                name = urllib.parse.unquote(m.group(1)) if m else fid + ".pdf"
                return name, r.content
            raise RuntimeError(f"Drive respondeu {r.status_code} {ct[:40]} (o arquivo precisa estar compartilhado com 'qualquer pessoa com o link')")
        except Exception as e:
            if n == 4:
                raise
            print(f"  tentando de novo: {e}", flush=True); time.sleep(10 * (n + 1))


def natkey(t):
    return [int(x) if x.isdigit() else x.lower() for x in re.split(r"(\d+)", t)]


def list_public(folder, depth=0, path=""):
    """Lista uma pasta compartilhada com 'qualquer pessoa com o link' (sem login), entrando nas subpastas."""
    r = requests.get(f"https://drive.google.com/embeddedfolderview?id={folder}", timeout=60)
    if r.status_code != 200:
        raise RuntimeError(f"não consegui abrir a pasta {folder} ({r.status_code}); ela precisa estar compartilhada com 'qualquer pessoa com o link'")
    html = r.text; out = []
    for m in re.finditer(r'<div class="flip-entry" id="entry-([\w-]+)".*?<div class="flip-entry-title">([^<]*)</div>', html, re.S):
        fid, name = m.group(1), m.group(2).strip()
        block = m.group(0)
        if "/drive/folders/" in block or "folder" in block.lower() and not name.lower().endswith(".pdf"):
            if depth < 2:
                out += list_public(fid, depth + 1, path + name + " / ")
            continue
        if name.lower().endswith(".pdf"):
            out.append((fid, name, path))
    return out


def run_ids(dest, items):
    global DEST
    DEST = dest
    return items


def main():
    if not C.GAS_URL:
        sys.exit("Falta o endereço do script.")
    # tira da biblioteca arquivos com nome errado (vão para "Biblioteca - PDFs originais / Corrigidos")
    for x in [x for x in os.environ.get("MOVE_OUT", "").split(",") if x.strip()]:
        try:
            C.gas("move", id=x.strip(), parent=DEST or "x", path=["Corrigidos"]); print("retirado da biblioteca:", x, flush=True)
        except Exception as e:
            print("não consegui retirar", x, e, flush=True)
    work = [(DEST, fid) for fid in IDS]
    for dest, src in JOBS:
        items = sorted(list_public(src), key=lambda x: (x[2] != "", natkey(x[2] + x[1])))
        print(f"Pasta {src}: {len(items)} PDFs", flush=True)
        for fid, name, path in items:
            if INCL and not INCL.search(path + name):
                continue
            if EXCL and EXCL.search(path + name):
                print(f"   (fora) {path}{name}", flush=True); continue
            print(f"   {path}{name}", flush=True)
            work.append((dest, fid))
    if LIST_ONLY:
        return
    ok = kept = err = 0
    IDS[:] = [w[1] for w in work]
    for i, (dest, fid) in enumerate(work, 1):
        if time.time() - T0 > BUDGET:
            print("Tempo acabou; rode de novo para continuar (o que já foi enviado é pulado).", flush=True); break
        try:
            name, data = public_download(fid)
            base = re.sub(r"(\.pdf)+$", "", name, flags=re.I).strip()
            for pat, new in RENAME:
                if re.search(pat, base, re.I):
                    # com \1 no novo nome, mantém o número capturado (ex.: o volume); senão troca o nome todo
                    base = re.sub(pat, new.strip(), base, count=1, flags=re.I).strip() if re.search(r"\\\d", new) else new.strip(); break
            cbz = base + ".cbz"
            try:
                blob, st = C.convert_pdf(data, True, bool(REDRAW and REDRAW.search(name)))
            except C.Strict as e:
                kept += 1; print(f"[{i}/{len(IDS)}] MANTIDO (não sai idêntico): {name}: {e}", flush=True); continue
            C.upload(blob, cbz, dest)
            ok += 1
            print(f"[{i}/{len(IDS)}] OK {cbz}: {st['pages']} pág. ({st['jpg']} JPEG idênticas, {st['png']} PNG mesmos pixels{', capa redesenhada' if st['capa'] else ''}{(', %d redesenhadas em 2x' % st['redesenhadas']) if st.get('redesenhadas') else ''}) · {len(data)/1e6:.0f} MB → {len(blob)/1e6:.0f} MB", flush=True)
            C.report({"estado": "rodando", "inicio": int(T0), "fases": [{"nome": "Importando", "total": len(IDS), "feitos": i, "bytes": len(IDS), "bytesFeitos": i, "aguardando": 0}], "convertidos": ok, "mantidos": kept, "erros": err, "atual": re.sub(r"\s*vol.*$", "", base, flags=re.I), "atualizado": int(time.time())})
        except Exception as e:
            err += 1; print(f"[{i}/{len(IDS)}] ERRO {fid}: {e}", flush=True)
    C.report({"estado": "fim", "inicio": int(T0), "fases": [{"nome": "Importando", "total": len(IDS), "feitos": len(IDS), "bytes": 1, "bytesFeitos": 1, "aguardando": kept}], "convertidos": ok, "mantidos": kept, "erros": err, "atualizado": int(time.time())})
    print(f"Fim: {ok} enviados como .cbz, {kept} não saem idênticos, {err} erros.", flush=True)


if __name__ == "__main__":
    main()
