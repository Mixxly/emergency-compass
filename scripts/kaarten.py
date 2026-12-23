"""Eigen nood- en EHBO-kaarten per land, uit translations/kaarten.json. Kaartnummer = volgorde op de pagina."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
K = json.loads((ROOT/'translations/kaarten.json').read_text(encoding='utf-8'))
LD = json.loads((ROOT/'translations/landen.json').read_text(encoding='utf-8'))
def nummer(c, soort='ambulance'):
    d = LD['land'][c]; n = d.get(soort, d['alles'])[0][1]
    return n if n == '112' else n+'/112'
def regel(r, l, c):
    t = K['tekst'][l]; k, *p = r if isinstance(r, list) else [r]
    if k == '@schuil': return LD['t'][l]['schuil']
    if k == 'bk': return t[k].format(m=regel(p[0], l, c))
    if k in ('min', 'duur', 'cm', 'wm'): return t[k].format(a=p[0])
    if k == 'pref': return t[k].format(a=p[0], b=p[1])
    if k == 'c2': return t[k].format(n=p[0])
    if k == 'c3': return t[k].format(d=regel(p[0], l, c))
    return t[k].format(nr=nummer(c))
def kaarten(l):
    uit = {}
    for c, ks in K['land'].items():
        uit[c] = {n: {'u': k['u'], **{s: [regel(r, l, c) for r in k[s]] for s in ('e', 'x') if s in k}} for n, k in ks.items()}
    return uit
