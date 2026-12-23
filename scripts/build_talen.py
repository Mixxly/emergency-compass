"""Maak LANGUAGES.html en Noodkompas-talen.pdf uit talen.txt. Nodig: reportlab en DejaVu Sans."""
from html import escape
from pathlib import Path
import re
ROOT = Path(__file__).resolve().parents[1]
import json
NAAM = json.loads((ROOT/'translations/naam.json').read_text(encoding='utf-8'))
MENU = json.loads((ROOT/'translations/menu.json').read_text(encoding='utf-8'))
ENG = json.loads((ROOT/'translations/bestanden.json').read_text(encoding='utf-8'))['en']
ICOON = dict(zip('START MAP SEARCH TRANSLATOR PHRASES GUIDES LIBRARY VAULT POWER-ALARM FILL-STICK SHARE-WIFI UPDATE'.split(), '🧭 🗺 🏥 🌐 💬 📖 📚 🔒 🔋 💾 📶 🔄'.split()))
VOLLEDIG = {'en': 'Full guide in English', 'de': 'Vollständiger Ratgeber auf Deutsch', 'fr': 'Guide complet en français', 'es': 'Guía completa en español', 'pl': 'Pełny poradnik po polsku', 'uk': 'Повний посібник українською', 'tr': 'Türkçe tam rehber'}
NL = ('Ik heb hulp nodig.', 'Bel een ambulance.', 'Ik spreek geen Nederlands.')

def lees():
    talen = []
    for r in (ROOT/'talen.txt').read_text(encoding='utf-8').splitlines():
        if r.startswith('## '):
            code, naam = r[3:].split('|'); talen.append((code, naam, []))
        elif r.strip() and not r.startswith('#'):
            talen[-1][2].append(r.strip())
    for code, _, x in talen:
        assert len(x) == 15, (code, len(x))
        assert all(' | ' in k for k in x[4:11]) and not any(' | ' in k for k in x[:4]+x[11:]), code
    return talen

def html(talen):
    css = re.search(r'<style>.*?</style>', (ROOT/'START.html').read_text(encoding='utf-8'), re.S).group(0)
    css = css.replace('</style>', 'details{background:var(--paper);border:1px solid var(--line);border-radius:14px;margin:8px 0;padding:0 16px}summary{font-size:20px;font-weight:700;padding:14px 0;cursor:pointer}details h3{margin:14px 0 2px;font-size:18px}details p{margin:4px 0 10px}.zin{border-top:1px solid var(--line);padding:8px 0}</style>')
    d = []
    for code, naam, x in talen:
        link = lambda t: escape(t).replace('112', '<a href="tel:112">112</a>', 1)
        blok = f'<div class="alert"><p>{link(x[1])}</p></div><p>{escape(x[2])}</p><p>{escape(x[3])}</p>'
        for k in x[4:11]:
            kop, tekst = k.split(' | ')
            blok += f'<h3>{escape(kop)}</h3><p>{escape(tekst)}</p>'
        for eigen, nl in zip(x[11:14], NL):
            blok += f'<div class="zin">{escape(eigen)}<br><b lang="nl">{nl}</b></div>'
        vol = f'<p><a class="button primary" href="START.{code}.html">{VOLLEDIG[code]}</a></p>' if code in VOLLEDIG else ''
        if code in MENU:
            m = MENU[code]; blok += f'<h2>{escape(m["menu"])}</h2><div class="tools">'+''.join(f'<a class="button" href="{ENG[k]}#{code}">{ICOON[k]} {escape(m[k])}</a>' for k in ICOON if k not in ('START', 'GUIDES'))+f'</div><p class="small">{escape(m["noot"])}</p><div class="tools">'+''.join(f'<a class="button" href="{ENG.get(k, "START.en.html")}">{ICOON[k]} {escape(m[k])}</a>' for k in ('START', 'GUIDES'))+'</div>'
        d.append(f'<details id="{code}" lang="{code}"><summary>{escape(naam)}</summary>{vol}<p><b>🧭 {escape(NAAM[code])}</b></p><h2>{escape(x[0])}</h2>{blok}<p class="small">{escape(x[14])}</p></details>')
    (ROOT/'LANGUAGES.html').write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><title>Noodkompas · Emergency Compass</title>
{css}</head><body>
<header><div class="tag">NOODKOMPAS • EMERGENCY COMPASS • 112</div><h1>Languages</h1><p>Emergency information for the Netherlands. Choose your language.</p></header>
<main><nav><a href="START.html#nl">Nederlands</a><a href="Noodkompas-talen.pdf" download>PDF</a></nav>
{chr(10).join(d)}
<p class="small" lang="nl">Automatic translations, not yet checked by native speakers · Automatische vertalingen, nog niet gecontroleerd. Official translations of the Dutch government booklet: <a href="https://www.denkvooruit.nl/vertalingen">denkvooruit.nl/vertalingen</a> (internet).</p></main><script>(()=>{{const o=()=>{{const d=document.getElementById(location.hash.slice(1));if(d&&d.tagName==='DETAILS'){{d.open=true;d.scrollIntoView()}}}};addEventListener('hashchange',o);o()}})()</script></body></html>
''', encoding='utf-8')

def pdf(talen):
    from reportlab.lib import colors
    from reportlab.lib.styles import ParagraphStyle as S
    from reportlab.lib.units import mm
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont
    from reportlab.platypus import SimpleDocTemplate, Paragraph, PageBreak
    for n, f in (('DV', 'DejaVuSans.ttf'), ('DVB', 'DejaVuSans-Bold.ttf')):
        pdfmetrics.registerFont(TTFont(n, '/usr/share/fonts/truetype/dejavu/'+f))
    pdfmetrics.registerFontFamily('DV', normal='DV', bold='DVB')
    groen, rood = colors.HexColor('#126b66'), colors.HexColor('#a9282c')
    t = S('t', fontName='DVB', fontSize=19, leading=23, textColor=groen, spaceAfter=8)
    b = S('b', fontName='DV', fontSize=10, leading=13, spaceAfter=5)
    a = S('a', parent=b, fontName='DVB', textColor=rood, backColor=colors.HexColor('#ffeded'), borderPadding=6, spaceBefore=4, spaceAfter=11)
    k = S('k', parent=b, fontSize=8.5, leading=11, textColor=groen)
    st = [Paragraph('NOODKOMPAS', t), Paragraph('Emergency information for the Netherlands · 1.14.0', b)]
    st += [Paragraph(f'<a href="#{c}" color="#126b66">{escape(n)}</a>', S('i', parent=b, leading=14, spaceAfter=0)) for c, n, _ in talen]
    for c, n, x in talen:
        st += [PageBreak(), Paragraph(f'<a name="{c}"/>{escape(n)}', k), Paragraph(escape(x[0]), t), Paragraph(escape(x[1]), a), Paragraph(escape(x[2]), b), Paragraph(escape(x[3]), b)]
        for r in x[4:11]:
            kop, tekst = r.split(' | '); st.append(Paragraph(f'<b>{escape(kop)}.</b> {escape(tekst)}', b))
        st += [Paragraph(f'{escape(e)} = <b>{nl}</b>', b) for e, nl in zip(x[11:14], NL)] + [Paragraph(escape(x[14]), k)]
    SimpleDocTemplate(str(ROOT/'Noodkompas-talen.pdf'), pagesize=(148*mm, 240*mm), leftMargin=12*mm, rightMargin=12*mm, topMargin=10*mm, bottomMargin=10*mm, title='Noodkompas - languages', author='Noodkompas contributors').build(st)

if __name__ == '__main__':
    t = lees(); html(t); pdf(t); print(len(t), 'talen')
