"""Busca en Wikimedia Commons fotos libres para cada línea de lista.txt (id|búsqueda|búsqueda) y guarda unas pocas candidatas en pequeño, con su autor y licencia.
Uso: python3 buscar.py lista.txt salida [cuántas]. Solo biblioteca estándar."""
import json, os, re, sys, time, html, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
lista, out, n = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 5
UA = {'User-Agent': 'KiriPhotoPicker/1.0 (free-licence picker for a personal app)'}; os.makedirs(out, exist_ok=True)
FREE = re.compile(r'^(CC0|Public domain|PD|CC BY(-SA)? [1234]\.0|CC BY(-SA)? [1234]\.[05]( [a-z]{2})?$)', re.I)
T0 = time.time(); FAIL = {}
def get(u, tries=3):
    for i in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()
        except Exception as e:
            FAIL[str(e)[:60]] = FAIL.get(str(e)[:60], 0) + 1
            if i == tries - 1: raise
            time.sleep(min(12, int(getattr(e, 'headers', None) and e.headers.get('Retry-After') or 2 * (i + 1))))
clean = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s or ''))).strip()
def one(line):
    if time.time() - T0 > 720: return line.split('|')[0], []
    id, *qs = line.strip().split('|'); got, seen = [], set()
    for q in qs:
        u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(dict(action='query', format='json', generator='search', gsrnamespace=6, gsrlimit=14, gsrsearch=q + ' filetype:bitmap', prop='imageinfo', iiprop='url|size|mime|extmetadata', iiurlwidth=500, maxlag=5))
        try: P = json.loads(get(u)).get('query', {}).get('pages', {}).values()
        except Exception as e: print('!', id, q, e); continue
        for p in sorted(P, key=lambda p: p['index']):
            i = p.get('imageinfo', [{}])[0]; m = i.get('extmetadata', {}); lic = clean(m.get('LicenseShortName', {}).get('value'))
            if p['title'] in seen or i.get('mime') != 'image/jpeg' or min(i['width'], i['height']) < 600 or not FREE.match(lic): continue
            seen.add(p['title']); got.append(dict(title=p['title'], author=clean(m.get('Artist', {}).get('value'))[:80] or 'Unknown', licence=lic, page=i['descriptionurl'], thumb=i.get('thumburl') or i['url']))
            if len(got) >= (n + 1) // 2 * (qs.index(q) + 1): break
    ok = []
    for k, g in enumerate(got[:n]):
        try: open(f'{out}/{id}_{k}.jpg', 'wb').write(get(g['thumb'])); ok.append({**g, 'k': k})
        except Exception as e: print('!', id, g['title'], e)
        time.sleep(.2)
    print(id, len(ok), flush=True); return id, ok
L = [l for l in open(lista, encoding='utf8') if '|' in l]
with ThreadPoolExecutor(3) as ex: M = dict(ex.map(one, L))
json.dump(M, open(out + '/candidatas.json', 'w'), ensure_ascii=False, indent=1); open(out + '/fallos.json', 'w').write(json.dumps(FAIL)); print('segundos', int(time.time() - T0), FAIL); print('total', sum(map(len, M.values())), 'sin foto:', [k for k, v in M.items() if not v])
