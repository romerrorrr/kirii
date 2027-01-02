"""Busca en Wikimedia Commons fotos libres para cada línea de lista.txt (id|búsqueda|búsqueda) y guarda unas pocas candidatas en pequeño, con su autor y licencia.
Una búsqueda a la vez, con calma, y espera lo que el servidor pida. Uso: python3 buscar.py lista.txt salida [cuántas] [minutos]. Solo biblioteca estándar."""
import json, os, re, subprocess, sys, time, html, urllib.parse, urllib.request
lista, out, n = sys.argv[1], sys.argv[2], int(sys.argv[3]); fin = time.time() + 60 * int(sys.argv[4])
UA = {'User-Agent': 'KiriPhotoPicker/1.0 (free-licence picker for a personal app)'}; os.makedirs(out, exist_ok=True)
FREE = re.compile(r'^(CC0|Public domain|PD|CC BY(-SA)? [1234]\.0|CC BY(-SA)? [1234]\.[05]( [a-z]{2})?$)', re.I)
clean = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s or ''))).strip()
PAUSA = 5.0; ultima = 0
def get(u):
    for i in range(6):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503) or i == 5: raise
            w = e.headers.get('Retry-After') or ''; w = int(w) if w.isdigit() else 20 * (i + 1); print('  espera', w, flush=True); time.sleep(min(w, 300) + 1)
def busca(q):
    global ultima
    for i in range(4):
        time.sleep(max(0, ultima + PAUSA - time.time())); ultima = time.time()
        J = json.loads(get('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(dict(action='query', format='json', generator='search', gsrnamespace=6, gsrlimit=16, gsrsearch=q + ' filetype:bitmap', prop='imageinfo', iiprop='url|size|mime|extmetadata', iiurlwidth=500))))
        if 'error' not in J: return sorted(J.get('query', {}).get('pages', {}).values(), key=lambda p: p['index'])
        print('  ', J['error'].get('code'), flush=True); time.sleep(15)
    return []
M, t = {}, time.time()
def guarda():
    json.dump(M, open(out + '/candidatas.json', 'w'), ensure_ascii=False, indent=1)
    if os.path.exists('subir.sh'): subprocess.run(['bash', 'subir.sh'], check=False)
for line in open(lista, encoding='utf8'):
    if '|' not in line: continue
    if time.time() > fin: break
    id, *qs = line.strip().split('|'); got, seen = [], set()
    for q in qs:
        if len(got) >= 3: break
        try: P = busca(q)
        except Exception as e: print('!', id, q, e, flush=True); continue
        for p in P:
            i = p.get('imageinfo', [{}])[0]; m = i.get('extmetadata', {}); lic = clean(m.get('LicenseShortName', {}).get('value'))
            if p['title'] in seen or i.get('mime') != 'image/jpeg' or min(i['width'], i['height']) < 600 or not FREE.match(lic) or len(got) >= n: continue
            seen.add(p['title']); k = len(got)
            try: open(f'{out}/{id}_{k}.jpg', 'wb').write(get(i.get('thumburl') or i['url']))
            except Exception as e: print('!', id, p['title'], e, flush=True); continue
            got.append(dict(title=p['title'], author=clean(m.get('Artist', {}).get('value'))[:80] or 'Unknown', licence=lic, page=i['descriptionurl'], k=k)); time.sleep(.3)
    M[id] = got; print(id, len(got), flush=True)
    if time.time() - t > 420: t = time.time(); guarda()
guarda(); print('total', sum(map(len, M.values())))
