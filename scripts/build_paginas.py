"""Maak START.<taal>.html uit START.html en translations/<taal>.json, en zet de taalkeuze erin.
Pas je Nederlandse tekst aan, dan meldt dit script welke vertaling ontbreekt."""
import json, re
from pathlib import Path
from kaarten import K, kaarten
from pagina import BLOK, pak_in, pak_uit
ROOT = Path(__file__).resolve().parents[1]
TALEN = {'nl':'Nederlands','en':'English','de':'Deutsch','fr':'Français','es':'Español','pl':'Polski','uk':'Українська','tr':'Türkçe'}
ZINNEN = ['Ik heb hulp nodig.', 'Bel een ambulance.', 'Waar is het ziekenhuis?', 'Waar kan ik drinkwater krijgen?', 'Ik spreek geen Nederlands.']
# Namen van (Nederlandse) bronnen en vaste namen blijven zoals ze zijn.
VAST = re.compile(r'^(NOODKOMPAS /|Noodkompas$|© CC-BY|\[1\](Denk vooruit|Rode Kruis|Kiwix Reader|Organic Maps /))')

BESTAND = json.loads((ROOT/'translations/bestanden.json').read_text(encoding='utf-8'))
NAAM = json.loads((ROOT/'translations/naam.json').read_text(encoding='utf-8'))
BR = json.loads((ROOT/'translations/bronnen.json').read_text(encoding='utf-8'))
EIND = {'[1]Denk vooruit – samenstellen noodpakket[2]': ('Denk vooruit', 'Noodpakket'), '[1]Denk vooruit – origineel informatieboekje[2]': ('Denk vooruit', '📗 Officiële noodgids'), '[1]Rode Kruis – officiële EHBO-bronnen[2]': ('Rode Kruis', 'EHBO')}
def uitgever(t, c):
    # Naam van de bron zonder Nederlands onderwerp
    n = t.split(' · ')[0]
    return {'Rode Kruis': BR[c][0], 'verslikking bij kinderen': BR[c][0]+' (2)', 'Rijksoverheid': BR[c][1], 'Denk vooruit': 'Denk vooruit ('+BR[c][1]+')', 'Nederlandse Reanimatie Raad': 'NRR', 'Noordwest Ziekenhuisgroep': 'NWZ'}.get(n, n)
def bestand(c): return 'START.html' if c == 'nl' else f'START.{c}.html'
def balk(cur):
    x = ''.join(f'<b lang="{c}">{n}</b>' if c == cur else f'<a href="{bestand(c)}{"#nl" if c == "nl" else ""}" lang="{c}" hreflang="{c}">{n}</a>' for c, n in TALEN.items())
    return f'<!--talen--><nav class="talen" aria-label="Language">🌍 {x}<a href="LANGUAGES.html">+ 25</a></nav><!--/talen-->'
LANDEN = json.loads((ROOT/'translations/landen.json').read_text(encoding='utf-8'))
KORT = re.search(r'kort=(\[[^\]]*\])', (ROOT/'index.html').read_text(encoding='utf-8'))[1]
LANDJS = (ROOT/'scripts/land.js').read_text(encoding='utf-8')
def landpaneel(s, c):
    # Landkeuze staat los van de taal: de nummers en regels horen bij het land.
    oms = re.sub(r'<[^>]+>', '', re.search(r'</h1><p>(.*?)</p>', s, re.S)[1]).replace('"', '&quot;')
    s = re.sub(r'(<meta name="description"[^>]*>)?<title>', lambda m: f'<meta name="description" content="{oms}"><title>', s, count=1)
    data = {'taal': c, 'land': LANDEN['land'], 'namen': LANDEN['namen'][c], 't': LANDEN['t'][c], 'kaart': kaarten(c), 'ok': K['tekst'][c]['ok'], 'niet': K['tekst'][c]['niet']}
    t = LANDEN['t'][c]
    opt = ''.join(f'<option value="{k}">{v}</option>' for k, v in LANDEN['namen'][c].items())+f'<option value="XX">{t["ander"]}</option>'
    s = re.sub(r'<!--land-->.*?<!--/land-->', lambda m: f'<!--land--><section id="land" class="panel"><label for="landkeus"><b>📍 {t["kies"]}</b></label><select id="landkeus">{opt}</select><div id="landinfo"></div></section><br><!--/land-->', s, flags=re.S)
    # START.html vanaf een USB-stick: open meteen de taal van de gebruiker. Op de website doet index.html dit.
    taalkeuze = '' if c != 'nl' else "if(location.protocol==='file:'&&!location.hash){let k=null;try{k=localStorage.getItem('noodkompas-taal')}catch{}const vol="+json.dumps(list(TALEN))+",kort="+KORT+",t=[k,...(navigator.languages||[navigator.language||'en'])].filter(Boolean).map(x=>x.slice(0,2).toLowerCase()).map(x=>x==='nb'||x==='nn'?'no':x).find(x=>vol.includes(x)||kort.includes(x))||'en';if(t!=='nl')location.replace(vol.includes(t)?'START.'+t+'.html':'LANGUAGES.html#'+t)}\n"
    js = taalkeuze+LANDJS.replace('/*DATA*/', json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    return re.sub(r'<!--landjs-->.*?<!--/landjs-->', lambda m: f'<!--landjs--><script>{js}</script><!--/landjs-->', s, flags=re.S)
def noot(c):
    t = (ROOT/'talen.txt').read_text(encoding='utf-8').split(f'## {c}|')[1].split('\n## ')[0].strip().splitlines()
    return t[15]

def bouw(nl, c):
    d = json.loads((ROOT/f'translations/{c}.json').read_text(encoding='utf-8'))
    s = re.sub(r'<!--talen-->.*?<!--/talen-->', '@@BALK@@', nl, flags=re.S)
    s = re.sub(r'<!--(land|landjs)-->.*?<!--/\1-->', r'<!--\1--><!--/\1-->', s, flags=re.S)
    zin = ''.join(f'<div>{d[z]}</div><div lang="nl">{z}</div>' for z in ZINNEN)
    s, n = re.subn(r'<h4[^>]*>Nederlands / Duits</h4>.*?</section>', f'@@ZIN@@</section>', s, flags=re.S); assert n == 1
    i = s.index('<script>'); kop, js = s[:i], s[i:]
    mist = []
    def f(m):
        t, tags = pak_in(m[4])
        if t.startswith('NOODKOMPAS /'): return m[1]+m[4].replace('NEDERLAND', BR[c][2]).replace('NOODKOMPAS', NAAM[c].replace('i', 'İ').replace('ı', 'I').upper() if c == 'tr' else NAAM[c].upper())+m[5]
        if t == 'Noodkompas': return m[1]+NAAM[c]+m[5]
        if t in EIND: return m[1]+pak_uit('[1]'+uitgever(EIND[t][0], c)+' – '+re.sub(r'^\W+', '', d[EIND[t][1]])+'[2]', tags)+m[5]
        if not re.search(r'[A-Za-z]{2}', t) or '@@' in t or VAST.match(t): return m[0]
        b = re.match(r'(Bron|Bronnen): ', t)
        if b:
            woord = d['Bron'] if b[1] == 'Bron' else d['Bronnen (bij kaart)']
            return m[1]+pak_uit(woord+': '+re.sub(r'\]([^\[]+)\[', lambda x: ']'+(' · ' if x[1] == ' en ' else uitgever(x[1], c))+'[', t[b.end():]), tags)+m[5]
        if '<td>' in m[4]: return m[0]
        if t not in d and BLOK.search(m[4]): return m[1]+BLOK.sub(f, m[4])+m[5]
        if t not in d: mist.append(t); return m[0]
        return m[1]+pak_uit(d[t], tags)+m[5]
    kop = BLOK.sub(f, kop)
    def lab(m):
        t = m[2].strip()
        if not t or t.startswith('<'): return m[0]
        if t not in d: mist.append(t); return m[0]
        return m[1]+d[t]+m[3]
    kop = re.sub(r'(<label><input type="checkbox"[^>]*>\s*)([^<]+)(</label>)', lab, kop)
    kop = re.sub(r'(<label>)([^<]+)(<input )', lab, kop)
    ph = 'Zoek bijvoorbeeld stroom, koolmonoxide, verslikking…'
    assert ph in kop; kop = kop.replace(ph, d[ph])
    kop = kop.replace('aria-label="Openen en bewaren"', f'aria-label="{d["Neem Noodkompas mee"]}"').replace('aria-label="Onderdelen"', 'aria-label="Menu"')
    assert not mist, (c, mist)
    ehbo = d['Niet medisch gecertificeerd en geen vervanging voor een EHBO-cursus of actuele instructies van de meldkamer. Zorg eerst dat je zelf veilig bent. Gebruik de vooraf geïnstalleerde Rode Kruis-app voor de volledige richtlijnen, ook offline.']
    assert ehbo in kop; kop = kop.replace(ehbo, ehbo+' <b>'+noot(c)+'</b>')
    kop = kop.replace('@@ZIN@@', f'<div class="phrase">{zin}</div>')
    kop = kop.replace('<div class="metrics">', f'<p class="small vertaalnoot">{noot(c)}</p><div class="metrics">', 1)
    geld = re.match(r'\[1\](.*?)\[2\]', d['[1]Contant geld[2][3]€70[4]Richtbedrag'])[1]
    q = lambda t: json.dumps(t, ensure_ascii=False)
    for a, b in {"' liter'":' '+d['liter'], "' onderdeel gevonden'":' '+d['onderdeel gevonden'], "' onderdelen gevonden'":' '+d['onderdelen gevonden'],
                 "'Alle vinkjes wissen?'":d['Alle vinkjes wissen?'], "'Noodkompas - noodpakket 72 uur'":NAAM[c]+' - '+d['Noodpakket · 72 uur'], "'nl-NL'":c,
                 "'Water: '":d['Water']+': ', "'Contant geld: '":geld+': ', "'Noodplan'":d['Noodplan']}.items():
        assert js.count(a) == 1, (a, js.count(a)); js = js.replace(a, q(b))
    for a in [k for k in d if k.startswith(('Offline kopie wordt', 'De online versie', 'Offline opslag'))]:
        assert f"'{a}'" in js, a; js = js.replace(f"'{a}'", q(d[a]))
    s = (kop+js).replace('@@BALK@@', balk(c)).replace('<html lang="nl"', f'<html lang="{c}"')
    for x in ("href=\"Noodkompas.pdf\"", "'Noodkompas.pdf'", "'START.html','"):
        assert x in s, x
    for t, x in BESTAND['nl'].items():
        assert f'href="{x}"' in s, x
        s = s.replace(f'href="{x}"', f'href="{BESTAND[c][t]}"')
    m = json.loads((ROOT/'manifest.webmanifest').read_text(encoding='utf-8')); m.update(name=NAAM[c], short_name=NAAM[c], lang=c, id=f'./{bestand(c)}', start_url=f'./{bestand(c)}')
    (ROOT/f'manifest.{c}.webmanifest').write_text(json.dumps(m, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    assert 'href="manifest.webmanifest"' in s; s = s.replace('href="manifest.webmanifest"', f'href="manifest.{c}.webmanifest"')
    return s.replace('href="Noodkompas.pdf"', f'href="Noodkompas.{c}.pdf"').replace("'Noodkompas.pdf'", f"'Noodkompas.{c}.pdf'").replace("'START.html','", f"'START.{c}.html','")

if __name__ == '__main__':
    p = ROOT/'START.html'; nl = p.read_text(encoding='utf-8')
    nl = re.sub(r'<!--talen-->.*?<!--/talen-->', balk('nl'), nl, flags=re.S); nl = landpaneel(nl, 'nl'); p.write_text(nl, encoding='utf-8')
    for c in TALEN:
        if c != 'nl': (ROOT/bestand(c)).write_text(landpaneel(bouw(nl, c), c), encoding='utf-8')
    print(len(TALEN), 'paginas')
