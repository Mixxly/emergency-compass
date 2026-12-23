"""Maak de hulpmiddelen (KAART, ZOEK, KLUIS, ZINNEN, BIBLIOTHEEK) en hulp/teksten.js uit vertaling/hulp.json."""
import json, re
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
H = json.loads((ROOT/'vertaling/hulp.json').read_text(encoding='utf-8'))
BESTAND = json.loads((ROOT/'vertaling/bestanden.json').read_text(encoding='utf-8'))
H['paden'] = BESTAND
CSS = re.search(r'<style>.*?</style>', (ROOT/'START.html').read_text(encoding='utf-8'), re.S)[0].replace('</style>', '''
header{padding-top:16px;padding-bottom:14px}h1{font-size:clamp(28px,5vw,42px)}main article{margin:10px 0}form{display:grid;gap:12px}form label{display:grid;gap:4px;font-weight:650}select,input[type=text],input[type=password],textarea{background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:9px;padding:12px;font:inherit;width:100%}.keus{display:flex;flex-wrap:wrap;gap:8px 18px;border:0;padding:0;margin:0}.keus label{display:flex;gap:7px;align-items:center}.keus input{width:20px;height:20px}#keuze{display:flex;flex-wrap:wrap;gap:8px}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;background:var(--accent);padding:12px;border-radius:9px}#inhoud{display:flex;flex-wrap:wrap;gap:8px}#inhoud pre{width:100%;margin:0}button:disabled{opacity:.5}
.rij{display:flex;gap:8px;margin:8px 0}.zin{flex:1;text-align:left;display:grid;gap:2px;color:var(--ink);font-weight:400}.zin b{font-size:20px;color:var(--brand)}dialog{border:0;border-radius:16px;background:#fff;color:#102e32;width:min(92vw,900px);padding:8vmin;text-align:center}dialog p{font-size:clamp(32px,8vw,72px);line-height:1.2;font-weight:750;margin:0}dialog::backdrop{background:#000b}
#vlak{position:relative;height:min(72vh,760px);min-height:360px;overflow:hidden;background:#dfe8e6;border:1px solid var(--line);border-radius:14px;touch-action:none;cursor:grab;user-select:none}#vlak img{position:absolute;left:0;top:0;max-width:none;pointer-events:none}.punt,.zh{position:absolute;left:0;top:0;z-index:30;width:0;height:0}#hier i{position:absolute;left:-10px;top:-10px;width:20px;height:20px;border-radius:50%;background:#1673e6;border:3px solid #fff;box-shadow:0 0 6px #0008}#ring{position:absolute;transform:translate(-50%,-50%);border-radius:50%;background:#1673e630;border:1px solid #1673e6}#doel::after{content:"📍";position:absolute;font-size:34px;left:-17px;top:-40px}.zh{width:22px;height:22px;margin:-11px 0 0 -11px;background:#d2453f;color:#fff;border:2px solid #fff;border-radius:6px;font:700 14px/18px sans-serif;text-align:center;cursor:pointer}.zh.klein{background:#6d8084;width:18px;height:18px;margin:-9px 0 0 -9px;font-size:11px;line-height:14px}.zoomknop{position:absolute;right:10px;z-index:40;width:46px;height:46px;font-size:24px;padding:0}#plus{top:10px}#min{top:62px}#schaal{position:absolute;left:12px;bottom:10px;z-index:40;border:2px solid #102e32;border-top:0;background:#fffc;color:#102e32;font:12px/16px sans-serif;text-align:center}#bron{position:absolute;right:6px;bottom:4px;z-index:40;background:#fffc;color:#102e32;font-size:11px;padding:1px 6px;border-radius:5px}</style>''')
RAW = 'https://github.com/Mixxly/noodkompas/raw/kaarten/'
t = lambda i, tag='span', x='': f'<{tag}{x} data-t="{i}"></{tag}>'
k = lambda i, tag='span', x='': f'<{tag}{x} data-k="{i}"></{tag}>'
veld = lambda i, inp: f'<label>{t(i)}{inp}</label>'
P = {}
P['SEARCH'] = (t(0, 'h1', ' id="titel"'), 'zoek', f'''<section class="panel"><form onsubmit="return false">{veld(1, '<select id="land"></select>')}<fieldset class="keus">{''.join(f'<label><input type="radio" name="soort" value="{n}"{" checked" if n==0 else ""}>{t(2+n)}</label>' for n in range(3))}</fieldset>{veld(5, '<input id="plaats" type="text" autocomplete="off">')}<div id="keuze"></div><div class="tools">{t(6, 'button', ' type="button" id="gps"')}</div></form><p id="melding" role="status"></p></section><div id="uit"></div><p class="small">{t(10)} {k(11)} © OpenStreetMap contributors, ODbL.</p>''', '')
P['VAULT'] = (t(11, 'h1', ' id="titel"'), 'kluis', f'''<p>{t(12)}</p><div class="alert"><p>{t(27)}</p></div><section class="panel">{t(13, 'h2')}<form id="nieuw">{veld(14, '<input id="bestanden" type="file" multiple>')}{veld(15, '<textarea id="notitie" rows="4"></textarea>')}{veld(16, '<input id="w1" type="password" autocomplete="new-password" required>')}{veld(17, '<input id="w2" type="password" autocomplete="new-password" required>')}<div>{t(18, 'button', ' id="maak" class="primary"')}</div></form><p id="m1" role="status"></p></section><br><section class="panel">{t(19, 'h2')}<form id="openen">{veld(20, '<input id="kluis" type="file" required>')}{veld(21, '<input id="w3" type="password" autocomplete="off" required>')}<div>{t(22, 'button', ' class="primary"')}</div></form><p id="m2" role="status"></p><div id="inhoud"></div></section>''', '')
P['PHRASES'] = (t(28, 'h1', ' id="titel"'), 'zinnen', f'''<section class="panel"><div class="fieldrow">{veld(29, '<select id="mijn"></select>')}{veld(30, '<select id="naar"></select>')}</div><p class="small">{t(31)}</p></section><div id="lijst"></div><dialog id="groot"><p id="grootzin"></p></dialog>''', '')
P['LIBRARY'] = (t(32, 'h1', ' id="titel"'), 'bibliotheek', f'''<p>{t(33)}</p><p><a class="button primary" href="https://kiwix.org/en/downloads/">{t(38)}</a></p><div class="alert"><p>{t(39)} <a href="https://browse.library.kiwix.org/">Kiwix</a></p></div><div id="boeken"></div>''', '')
zips = json.loads((ROOT/'Kaarten/detail.json').read_text(encoding='utf-8')) if (ROOT/'Kaarten/detail.json').exists() else []
lijst = ''.join(f'<li><a href="{RAW}{z["bestand"]}">{z["naam"]}</a> · {z["mb"]} MB</li>' for z in zips)
P['MAP'] = (k(0, 'h1', ' id="titel"'), 'kaart', f'''<div class="tools">{k(1, 'button', ' id="gps" class="primary"')}<label class="button">{k(2)}<input id="zip" type="file" accept=".zip" multiple hidden></label>{k(3, 'button', ' id="bewaar" hidden')}</div><p id="melding" role="status">&nbsp;</p>
<div id="vlak" tabindex="0" role="application" aria-labelledby="titel"><button class="zoomknop knop" id="plus" aria-label="+">+</button><button class="zoomknop knop" id="min" aria-label="−">−</button><div id="hier" class="punt" hidden><div id="ring"></div><i></i></div><div id="doel" class="punt" hidden></div><div id="schaal"></div><div id="bron">CC-BY Kadaster 2026 · © OpenStreetMap</div></div>
<p class="small">{k(5)}</p><section class="panel">{k(4, 'h2')}<p>{k(10)}</p><ul>{lijst}</ul></section>''', 'MAP')
u = lambda i, tag='span', x='': f'<{tag}{x} data-u="{i}"></{tag}>'
P['UPDATE'] = (u(2, 'h1', ' id="titel"'), 'bijwerken', f'''<section class="panel"><p>{u(3)}</p><div class="tools">{u(12, 'button', ' type="button" id="weer" class="primary" hidden')}{u(4, 'button', ' type="button" id="start"')}<a class="button" href="https://github.com/Mixxly/noodkompas/archive/refs/heads/main.zip">{u(6)}</a></div><p id="melding" role="status"></p><progress id="balk" max="100" value="0" aria-labelledby="melding" hidden></progress></section><br><section class="panel"><p id="auto"></p><a id="website" class="button" href="https://mixxly.github.io/noodkompas/@@UPDATE@@" hidden>{u(16)}</a></section>''', '')
def pagina(naam, c):
    kop, js, body, _ = P[naam]
    kaart = naam == 'MAP'
    csp = "default-src 'none'; style-src 'unsafe-inline'; script-src 'self' file: 'unsafe-inline'; img-src 'self' file: blob: data:; " + ("connect-src 'self'; " if kaart else "connect-src https://raw.githubusercontent.com; " if naam == 'UPDATE' else "connect-src 'none'; ") + "base-uri 'none'; form-action 'none'"
    extra = '<script>const TEGELS='+json.dumps(sorted('/'.join(p.with_suffix('').parts[-2:]) for p in (ROOT/'Kaarten/nl').rglob('*.webp')))+'</script>' if kaart else ''
    return f'''<!doctype html><html lang="{c}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta http-equiv="Content-Security-Policy" content="{csp}"><title>@@TITEL@@ · {H['talen'][c]['n']}</title>
{CSS}</head><body data-pagina="{naam}"><header><nav class="talen" id="talen" aria-label="Language"></nav>{kop}</header>
<main><nav><a id="terug" href="{'START.html#nl' if c == 'nl' else f'START.{c}.html'}">← {H['talen'][c]['n']}</a></nav><noscript><p class="alert">{'<br>'.join(x['t'][40] for x in H['talen'].values())}</p></noscript>
{body}</main>
<script src="hulp/teksten.js"></script><script src="hulp/basis.js"></script>{extra}{'<script src="hulp/stick.js"></script>' if naam == 'UPDATE' else ''}<script src="hulp/{js}.js"></script><script>start()</script></body></html>
'''
def vul(s, c):
    # Zet de tekst er ook zonder JavaScript in de juiste taal in.
    s = s.replace('@@UPDATE@@', BESTAND[c]['UPDATE'])
    s = re.sub(r'(data-([tku])="(\d+)"[^>]*>)(?=</)', lambda m: m[1]+H['talen'][c][m[2]][int(m[3])].replace('&', '&amp;').replace('<', '&lt;'), s)
    return s.replace('@@TITEL@@', re.search(r'<h1[^>]*>([^<]*)', s)[1])
if __name__ == '__main__':
    (ROOT/'hulp/teksten.js').write_text('const H='+json.dumps(H, ensure_ascii=False, separators=(',', ':'))+';\n', encoding='utf-8')
    for c in BESTAND:
        for n in P: (ROOT/BESTAND[c][n]).write_text(vul(pagina(n, c), c), encoding='utf-8')
    print(len(P)*len(BESTAND), 'hulpmiddelen')
