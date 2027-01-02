"""Fotos libres a partir de los artículos de Wikipedia: pide 50 títulos por consulta, así que bastan unas decenas de consultas. Uso: python3 articulos.py articulos.txt salida [cuántas]."""
import json, os, re, sys, time, html, urllib.parse, urllib.request, urllib.error
lista, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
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
P = json.load(open(lista, encoding='utf8')); T = sorted(set(P.values())); I = {}
for k in range(0, len(T), 50):
    J = api('commons.wikimedia.org', titles='|'.join(T[k:k + 50]), prop='imageinfo', iiprop='url', iiurlwidth=500)
    for p in J.get('query', {}).get('pages', []):
        if p.get('imageinfo'): I[p['title']] = p['imageinfo'][0]
for id, t in P.items():
    try: open(f'{out}/{id}.jpg', 'wb').write(get(I[t].get('thumburl') or I[t]['url'])); time.sleep(.15)
    except Exception as e: print('!', id, t, e, flush=True)
