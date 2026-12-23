"""Maak emergency-compass.zim: heel Noodkompas in één bestand voor Kiwix, om via wifi te delen. Gebruik: python3 scripts/build_zim.py <uitvoerbestand>. Nodig: pip install libzim."""
import json, re, sys
from datetime import date
from pathlib import Path
from libzim.writer import Creator, Item, StringProvider, Hint
ROOT = Path(__file__).resolve().parents[1]
MIME = {'.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.pdf': 'application/pdf', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json'}
class Stuk(Item):
    def __init__(self, pad, titel, data, mime, voor): super().__init__(); self.a = (pad, titel, data, mime, voor)
    def get_path(self): return self.a[0]
    def get_title(self): return self.a[1]
    def get_mimetype(self): return self.a[3]
    def get_contentprovider(self): return StringProvider(self.a[2])
    def get_hints(self): return {Hint.FRONT_ARTICLE: self.a[4]}
v = json.loads((ROOT/'versie.json').read_text(encoding='utf-8'))
uit = Path(sys.argv[1]); uit.unlink(missing_ok=True); n = 0
with Creator(uit).config_indexing(False, 'eng').set_mainpath('index.html') as z:
    z.add_metadata('Illustration_48x48@1', (ROOT/'scripts/icon48.png').read_bytes(), 'image/png')
    for p in v['bestanden']:
        if p.split('/')[0] in ('scripts', 'tests', 'translations', 'readme') or Path(p).suffix not in MIME or p in ('404.html', 'offline-worker.js', 'tools/old-files.json'): continue
        d = (ROOT/p).read_bytes(); t = re.search(rb'<title>([^<]*)</title>', d) if p.endswith('.html') else None
        z.add_item(Stuk(p, t[1].decode() if t else p, d, MIME[Path(p).suffix], bool(t))); n += 1
    for k, w in {'Name': 'emergency-compass', 'Title': 'Emergency Compass', 'Creator': 'Mixxly', 'Publisher': 'Mixxly', 'Date': date.today().isoformat(), 'Description': 'Noodkompas: offline emergency guide in 8 languages', 'Language': 'eng,nld,deu,fra,spa,pol,ukr,tur', 'Tags': 'emergency;first-aid;_ftindex:no', 'License': 'MIT; maps: CC-BY 4.0 / ODbL'}.items(): z.add_metadata(k, w)
print(n, 'bestanden', round(uit.stat().st_size/1e6, 1), 'MB', v['versie'])
