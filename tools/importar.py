"""Importa um mangá de uma pasta compartilhada (link público) para uma pasta da Biblioteca,
já convertido para .cbz com as mesmas regras do robô (fotos idênticas; só a capa pode ser redesenhada).
Entrada: DEST (pasta na Biblioteca) e IDS (ids dos PDFs, separados por vírgula). Pula o que já existe no destino."""
import os, re, sys, time, urllib.parse
import requests
sys.path.insert(0, os.path.dirname(__file__))
import convert as C

DEST = os.environ["DEST"]
IDS = [x.strip() for x in os.environ.get("IDS", "").split(",") if x.strip()]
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


def main():
    if not C.GAS_URL:
        sys.exit("Falta o endereço do script.")
    ok = kept = err = 0
    for i, fid in enumerate(IDS, 1):
        if time.time() - T0 > BUDGET:
            print("Tempo acabou; rode de novo para continuar (o que já foi enviado é pulado).", flush=True); break
        try:
            name, data = public_download(fid)
            base = re.sub(r"(\.pdf)+$", "", name, flags=re.I)
            cbz = base + ".cbz"
            try:
                blob, st = C.convert_pdf(data, True)
            except C.Strict as e:
                kept += 1; print(f"[{i}/{len(IDS)}] MANTIDO (não sai idêntico): {name}: {e}", flush=True); continue
            C.upload(blob, cbz, DEST)
            ok += 1
            print(f"[{i}/{len(IDS)}] OK {cbz}: {st['pages']} pág. ({st['jpg']} JPEG idênticas, {st['png']} PNG mesmos pixels{', capa redesenhada' if st['capa'] else ''}) · {len(data)/1e6:.0f} MB → {len(blob)/1e6:.0f} MB", flush=True)
            C.report({"estado": "rodando", "inicio": int(T0), "fases": [{"nome": "Importando", "total": len(IDS), "feitos": i, "bytes": len(IDS), "bytesFeitos": i, "aguardando": 0}], "convertidos": ok, "mantidos": kept, "erros": err, "atual": re.sub(r"\s*vol.*$", "", base, flags=re.I), "atualizado": int(time.time())})
        except Exception as e:
            err += 1; print(f"[{i}/{len(IDS)}] ERRO {fid}: {e}", flush=True)
    C.report({"estado": "fim", "inicio": int(T0), "fases": [{"nome": "Importando", "total": len(IDS), "feitos": len(IDS), "bytes": 1, "bytesFeitos": 1, "aguardando": kept}], "convertidos": ok, "mantidos": kept, "erros": err, "atualizado": int(time.time())})
    print(f"Fim: {ok} enviados como .cbz, {kept} não saem idênticos, {err} erros.", flush=True)


if __name__ == "__main__":
    main()
