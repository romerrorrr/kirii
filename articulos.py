"""Fotos libres a partir de los artículos de Wikipedia: pide 50 títulos por consulta, así que bastan unas decenas de consultas. Uso: python3 articulos.py articulos.txt salida [cuántas]."""
import json, os, re, sys, time, html, urllib.parse, urllib.request, urllib.error
lista, out, n = sys.argv[1], sys.argv[2], int(sys.argv[3]); os.makedirs(out, exist_ok=True)
UA = {'User-Agent': 'KiriPhotoPicker/1.0 (free-licence picker for a personal app)'}
FREE = re.compile(r'^(CC0|Public domain|PD|CC BY(-SA)? [1234]\.0|CC BY(-SA)? [1234]\.[05]( [a-z]{2})?$)', re.I)
clean = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s or ''))).strip()
def get(u, data=None):
    for i in range(7):
        try: return urllib.request.urlopen(urllib.request.Request(u, data=data, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503) or i == 6: raise
            w = e.headers.get('Retry-After') or ''; w = int(w) if w.isdigit() else 20 * (i + 1); print('  espera', w, flush=True); time.sleep(min(w, 300) + 1)
def api(host, **q):
    for i in range(5):
        time.sleep(2.5); J = json.loads(get(f'https://{host}/w/api.php', urllib.parse.urlencode(dict(action='query', format='json', formatversion=2, **q)).encode()))
        if 'error' not in J: return J
        print('  ', J['error'].get('code'), flush=True); time.sleep(20)
    return {}
L = [l.strip().split('|') for l in open(lista, encoding='utf8') if '|' in l]; W = {}
for id, *ts in L:
    for t in ts: w, t = t.split(':', 1); W.setdefault(w, set()).add(t)
A, real = {}, {}   # (wiki, título) -> [archivos]
for w, ts in W.items():
    ts = sorted(ts)
    for k in range(0, len(ts), 50):
        cont = {}
        for _ in range(12):
            J = api(f'{w}.wikipedia.org', titles='|'.join(ts[k:k + 50]), redirects=1, prop='pageimages|images', piprop='name', pilimit=50, imlimit=500, **cont); Q = J.get('query', {})
            for x in Q.get('normalized', []) + Q.get('redirects', []): real[(w, x['from'])] = x['to']
            for p in Q.get('pages', []):
                a = A.setdefault((w, p['title']), dict(lead=None, im=[]))
                if p.get('pageimage'): a['lead'] = p['pageimage'].replace('_', ' ')
                a['im'] += [i['title'].split(':', 1)[1] for i in p.get('images', [])]
            cont = {c: v for c, v in J.get('continue', {}).items()}
            if not cont: break
    print(w, len(ts), flush=True)
def files(w, t):
    for _ in range(3): t = real.get((w, t), t)
    a = A.get((w, t)); return [f for f in dict.fromkeys(([a['lead']] if a['lead'] else []) + a['im']) if re.search(r'\.jpe?g$', f, re.I)] if a else []
C = {}
for id, *ts in L:
    F = [files(*t.split(':', 1)) for t in ts]; F = [f for f in F if f]; c = []
    for k, f in enumerate(F): c += f[:14 if len(F) == 1 else 9]
    C[id] = list(dict.fromkeys(c))[:20]
todo, info = sorted({f for c in C.values() for f in c}), {}; print('archivos', len(todo), flush=True)
for k in range(0, len(todo), 50):
    J = api('commons.wikimedia.org', titles='|'.join('File:' + f for f in todo[k:k + 50]), prop='imageinfo', iiprop='url|size|mime|extmetadata', iiextmetadatafilter='LicenseShortName|Artist', iiurlwidth=500)
    for p in J.get('query', {}).get('pages', []):
        if p.get('imageinfo'): info[p['title'].split(':', 1)[1]] = p['imageinfo'][0]
print('con ficha', len(info), flush=True); M = {}
for id, c in C.items():
    got = []
    for f in c:
        i = info.get(f); 
        if not i or len(got) >= n: continue
        m = i.get('extmetadata', {}); lic = clean(m.get('LicenseShortName', {}).get('value'))
        if min(i['width'], i['height']) < 420 or not FREE.match(lic) or max(i['width'], i['height']) > 3.2 * min(i['width'], i['height']): continue
        k = len(got)
        try: open(f'{out}/{id}_{k}.jpg', 'wb').write(get(i.get('thumburl') or i['url']))
        except Exception as e: print('!', id, f, e, flush=True); continue
        got.append(dict(title='File:' + f, author=clean(m.get('Artist', {}).get('value'))[:80] or 'Unknown', licence=lic, page=i['descriptionurl'], k=k)); time.sleep(.15)
    M[id] = got
json.dump(M, open(out + '/candidatas.json', 'w'), ensure_ascii=False, indent=1); print('total', sum(map(len, M.values())), 'sin foto:', *[k for k, v in M.items() if not v])
