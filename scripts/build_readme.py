"""Maak README.md (Engels, met taaltabel) en readme/README.<taal>.md uit translations/readme.json, zodat alle talen gelijk blijven."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
D = json.loads((ROOT/'translations/readme.json').read_text(encoding='utf-8'))
BESTAND = json.loads((ROOT/'translations/bestanden.json').read_text(encoding='utf-8'))
NAAM = json.loads((ROOT/'translations/naam.json').read_text(encoding='utf-8'))
TALEN = {'en':'English','nl':'Nederlands','de':'Deutsch','fr':'Français','es':'Español','pl':'Polski','uk':'Українська','tr':'Türkçe'}
GH, SITE = 'https://github.com/Mixxly/emergency-compass/', 'https://mixxly.github.io/emergency-compass/'
DV = 'https://www.denkvooruit.nl/site/binaries/site-content/collections/documents/2025/'
CODES = {'Kiwix 2.5.1 (Windows)': '56ad5b3a86010c2c74db63a717d087cfbdcdbe71a0d7fca0655f90ef1d80593f', 'Wikipedia (nl)': '4093c57f427fe085fff75d11c252a8d90c86d2fcc7b216c66e73609542845367'}
def tekst(c, hoofd):
    d = D[c]; x = '' if c == 'nl' else '.'+c; R = '' if hoofd else '../'
    lijst = lambda *k: '\n'.join('- '+d[i] for i in k)
    s = f"""{d['intro']}

**[{d['knop']}: {NAAM[c]}]({SITE}START{x}.html)**

## {d['h_wat']}

{lijst(*(f'w{i}' for i in (1, 2, 3, 19, 4, 5, 6, 16, 13, 14, 15, 17, 18, 7, 8, 9, 10, 11, 12)))}

## {d['h_start']}

{d['dl']}

1. {d['s1']}
2. {d['s2']}
3. {d['s3']}
4. {d['s4']}

## {d['h_extra']}

{d['e0']}

{lijst('e1', 'e2', 'e3')}

{d['sha']}

| {d['bestand']} | SHA-256 |
|---|---|
""" + ''.join(f'| {n} | `{h}` |\n' for n, h in CODES.items()) + f"""
{d['test']}

## {d['h_veilig']}

{d['v1']}

{d['v2']}

## {d['h_vert']}

{d['vert']}

## {d['h_bron']}

{lijst('b1', 'b2', 'b5', 'b3', 'b6', 'b4', 'mit')}

{d['open']}

## {d['h_dev']}

{d['d1']}

{d['d2']}

```sh
python3 scripts/build_readme.py
python3 scripts/build_talen.py
python3 scripts/build_paginas.py
python3 scripts/build_hulp.py
python3 scripts/build_mobile_pdf.py nl en de fr es pl uk tr
python3 scripts/build_versie.py
```

## {d['h_versie']}

{d['versie']}
"""
    for a, b in {'<ZIP>': GH+'archive/refs/heads/main.zip', '<PDF>': f'{GH}raw/refs/heads/main/Noodkompas{x}.pdf', '<PDFNAAM>': f'Noodkompas{x}.pdf', '<START>': f'START{x}.html', '<NAAM>': NAAM[c], '<SITE>': f'{SITE}START{x}.html', '<R>': R, '<FORM>': GH+'issues/new?template=3-translation.yml',
                 '<BOEK>': DV+'11/17/informatieboekje-bereid-je-voor-op-een-noodsituatie/informatieboekje-bereid-je-voor-op-een-noodsituatie.pdf', '<CHECK>': DV+'05/20/een-noodpakket-samenstellen/een-noodpakket-samenstellen.pdf',
                 '<KIWIX>': 'https://download.kiwix.org/release/kiwix-desktop/kiwix-desktop_windows_x64_2.5.1.zip', '<WIKI>': 'https://download.kiwix.org/zim/wikipedia/wikipedia_nl_top_nopic_2026-10.zim'}.items(): s = s.replace(a, b)
    for t, x in BESTAND[c].items(): s = s.replace(f'`{t}.html`', f'`{x}`')
    return s
if __name__ == '__main__':
    tab = '| 🌍 | | |\n|---|---|---|\n'
    for c, n in TALEN.items():
        x = '' if c == 'nl' else '.'+c
        tab += f"| **{n}** · {NAAM[c]} | {D[c]['kort']} | [{D[c]['knop']}]({SITE}START{x}.html) · [{D[c]['meer']}]({'#english' if c == 'en' else f'readme/README.{c}.md'}) |\n"
    (ROOT/'README.md').write_text(f"# Noodkompas 🧭 Emergency Compass\n\n{tab}\n+ 24: [TALEN / LANGUAGES]({SITE}LANGUAGES.html)\n\n## English\n\n{tekst('en', True)}", encoding='utf-8')
    for c in TALEN:
        if c == 'en': continue
        balk = ' · '.join(f'**{n}**' if k == c else f"[{n}]({'../README.md' if k == 'en' else f'README.{k}.md'})" for k, n in TALEN.items())
        (ROOT/f'readme/README.{c}.md').write_text(f"# {NAAM[c]} 🧭\n\n" + ('' if c == 'nl' else '*Noodkompas*\n\n') + f"{balk}\n\n{tekst(c, False)}", encoding='utf-8')
    print(len(TALEN), 'readmes')
