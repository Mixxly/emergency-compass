"""Maak versie.json: versienummer plus SHA-256 en grootte van elk bestand. Altijd als laatste draaien, vlak voor publiceren."""
import hashlib, json, re, subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
versie = re.search(r"VERSIE='([\d.]+)'", (ROOT/'START.html').read_text(encoding='utf-8'))[1]
uit = subprocess.run(['git', 'ls-files', '-co', '--exclude-standard'], cwd=ROOT, capture_output=True, text=True, check=True).stdout.splitlines()
best = {}
GOED = re.compile(r'^[\w. -]+(/[\w. -]+)*\.(html|js|mjs|json|pdf|png|webp|svg|webmanifest|md|txt|py)$', re.A)  # gelijk aan tools/stick.js: een andere naam blokkeert het bijwerken
for p in sorted(set(uit)):
    f = ROOT/p
    if p == 'versie.json' or p.startswith('.') or p == 'LICENSE' or not f.exists() or not GOED.match(p): continue
    b = f.read_bytes(); best[p] = [hashlib.sha256(b).hexdigest(), len(b)]
(ROOT/'versie.json').write_text(json.dumps({'versie': versie, 'bestanden': best}, separators=(',', ':'))+'\n', encoding='utf-8')
print(versie, len(best), 'bestanden')
