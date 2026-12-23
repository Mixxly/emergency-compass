"""Generate the mobile static PDF using the same content as START.html.
Dependencies: reportlab, lxml, DejaVu Sans font family. Run from any path.
"""
from pathlib import Path
import sys
from xml.sax.saxutils import escape, quoteattr
import re
from lxml import html
from reportlab.lib import colors
from reportlab.lib.pagesizes import A5
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether

ROOT = Path(__file__).resolve().parents[1]
FONT_DIR = Path('/usr/share/fonts/truetype/dejavu')
for name, filename in [('DV', 'DejaVuSans.ttf'),('DVB','DejaVuSans-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(FONT_DIR / filename)))
pdfmetrics.registerFontFamily('DV',normal='DV',bold='DVB')
# Gebruik: build_mobile_pdf.py [taalcode ...]; zonder taalcode alleen Nederlands.
if len(sys.argv) > 2:
    import subprocess
    for c in sys.argv[1:]: subprocess.run([sys.executable, __file__, c], check=True)
    sys.exit()
TAAL = sys.argv[1] if len(sys.argv) > 1 else 'nl'
NL = TAAL == 'nl'
import json
NAAM = json.loads((ROOT/'translations/naam.json').read_text(encoding='utf-8'))[TAAL]
doc = html.fromstring((ROOT/('START.html' if NL else f'START.{TAAL}.html')).read_text(encoding='utf-8'))
kop = lambda id: doc.get_element_by_id(id).text_content()
menu = [a.text_content() for a in doc.xpath('//nav[not(@class)]/a')]
ink = colors.HexColor('#172a2c')
brand = colors.HexColor('#126b66')
styles = {
  'title': ParagraphStyle('title',fontName='DVB',fontSize=29,leading=33,textColor=brand,spaceAfter=12),
  'section': ParagraphStyle('section',fontName='DVB',fontSize=21,leading=25,textColor=brand,spaceAfter=12),
  'card': ParagraphStyle('card',fontName='DVB',fontSize=13.5,leading=17,textColor=ink,spaceAfter=5,spaceBefore=7,keepWithNext=True),
  'body': ParagraphStyle('body',fontName='DV',fontSize=11,leading=14.3,textColor=ink,spaceAfter=5),
  'source': ParagraphStyle('source',fontName='DV',fontSize=9.4,leading=12.4,textColor=brand,spaceAfter=9),
  'alert': ParagraphStyle('alert',fontName='DVB',fontSize=12.1,leading=16.5,textColor=colors.HexColor('#a9282c'),backColor=colors.HexColor('#ffeded'),borderPadding=8,spaceAfter=15),
}
story = []
def safe(s):
    # Remove emoji symbols unsupported by the text font, preserve normal punctuation.
    return escape(re.sub(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\ufe0f]','',s).strip())
def rich(el):
    out = escape(el.text or '')
    for ch in el:
        c = rich(ch)
        if ch.tag in ('strong','b'):
            c = '<b>'+c+'</b>'
        elif ch.tag=='a':
            href=ch.get('href','')
            if href.startswith(('https://','tel:')):
                c='<link href='+quoteattr(href)+' color="#126b66">'+c+'</link>'
        out+=c+escape(ch.tail or '')
    return out.strip()
def p(t,s='body'):
    story.append(Paragraph(t,styles[s]))
def title(t):
    p(safe(t),'section')
def page():
    story.append(PageBreak())
def card(el):
    p(safe(el.xpath('./h3')[0].text_content()),'card')
    if el.xpath('.//svg'): tekening(el.xpath('.//svg'))
    for ch in el:
        if ch.tag=='p':
            p(rich(ch),'source' if 'small' in ch.get('class','').split() else 'body')
        elif ch.tag in ('ol','ul'):
            for i,li in enumerate(ch.xpath('./li'), 1):
                p((f'{i}. ' if ch.tag=='ol' else '• ')+rich(li))
        elif ch.tag=='a':
            p(rich(html.fragment_fromstring('<p>'+html.tostring(ch,encoding='unicode')+'</p>')),'source')
def tekening(svgs):
    # Tekeningen (SVG in de pagina) als plaatje in de PDF; nodig: cairosvg.
    import cairosvg, io
    from reportlab.platypus import Image, Table
    im = []
    for v in svgs:
        x = html.tostring(v, encoding='unicode', with_tail=False).replace('viewbox', 'viewBox').replace('var(--brand)', '#126b66').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ', 1)
        im.append(Image(io.BytesIO(cairosvg.svg2png(x.encode(), output_width=560)), 118, 65))
    story.append(Table([im], hAlign='LEFT', style=[('LEFTPADDING', (0,0), (-1,-1), 0)]))
def after(id):
    return doc.get_element_by_id(id).getnext()
p(escape(NAAM),'title')
p('Offline noodgids • Nederland • 1.12.0' if NL else safe(doc.xpath('//title')[0].text)+' • 1.12.0','source')
if NL: p('Bewaar dit PDF-bestand in de lokale opslag van je telefoon of op je USB-stick. Test vóór een noodsituatie of het in vliegtuigstand opent.','body')
else:
    p('<b>'+safe(doc.xpath('//*[contains(@class,"vertaalnoot")]')[0].text_content())+'</b>')
    p(safe(doc.get_element_by_id('offline-status').text_content()))
p(rich(doc.xpath('//main/div[@class="alert"]')[0]),'alert')
import json
from kaarten import kaarten
LD=json.loads((ROOT/'translations/landen.json').read_text(encoding='utf-8'));LT=LD['t'][TAAL]
p('<b>'+escape(LT['pdf'])+'</b>')
for metric in doc.xpath('//main/div[@class="metrics nlr"]/div'):
    p(rich(metric.xpath('./span')[0]),'source')
    p(safe(metric.xpath('./b')[0].text_content()),'card')
    p(safe(metric.xpath('./b')[0].tail or ''))
p(' • '.join(safe(m) for m in menu))
if NL: p('Deze mobiele PDF is een leesbare, statische reservekopie. Zoekfunctie, rekenhulp en vinkjes staan in START.html.','source')
page()
title(menu[0])
for el in after('situaties').xpath('./article'):
    start=len(story);card(el);story[start:]=[KeepTogether(story[start:])]
page()
title(kop('radio'))
p(rich(after('radio').xpath('./p')[0]))
for r in after('radio').xpath('.//tr'):
    a, b, c = [td.text_content() for td in r]
    p('<b>'+escape(a)+'</b> · '+escape(b)+'<br/>'+escape(c))
page()
title(kop('voorraad'))
if NL: p('Water: 9 liter per persoon. Contant geld: €70 per volwassene en €30 per kind. Pas dit aan je eigen situatie aan.')
else: p(safe(doc.get_element_by_id('water').getparent().text_content().replace(doc.get_element_by_id('water').text_content(), ': ', 1))+' • '+safe([a for a in doc.xpath('//article') if '€30' in a.text_content()][0].xpath('./p')[0].text_content()))
for label in doc.xpath('//*[@id="list"]/label'):
    p('[  ] '+safe(label.text_content()))
if NL: p('Extra water, voeding en medicijnen voor huisdieren of bijzondere behoeften zijn niet meegerekend. Controleer voorraad elk halfjaar.','source')
page()
title(menu[2])
p(rich(after('ehbo')))
for el in after('ehbo').getnext().xpath('./article'):
    start=len(story);card(el);story[start:]=[KeepTogether(story[start:])]
title(kop('bibliotheek'))
for el in after('bibliotheek').xpath('./article'):
    start=len(story);card(el);story[start:]=[KeepTogether(story[start:])]
title(menu[4])
for el in after('taal'):
    if el.tag=='p': p(rich(el))
    elif el.tag=='h4': p(safe(el.text_content()),'card')
    elif el.tag=='div':
        cols=el.xpath('./div')
        for i in range(0,len(cols),2):
            p('<b>'+safe(cols[i].text_content())+'</b><br/>'+safe(cols[i+1].text_content()))
page()
title(menu[5])
for lab in after('plan').xpath('.//label'):
    p(safe(lab.text_content())+':')
    p('_'*44)
for li in after('plan').xpath('./ul/li'): p('• '+rich(li))
for el in after('plan').xpath('./p[not(@data-hideprint)]'): p(rich(el),'source')
page()
title(kop('bronnen'))
for el in after('bronnen'):
    if el.tag=='p': p(rich(el))
    elif el.tag=='ul':
        for li in el.xpath('./li'): p('• '+rich(li),'source')
page()
title(LT['titel'])
for c,d in LD['land'].items():
    start=len(story);p(escape(LD['namen'][TAAL][c]),'card')
    for k in ('alles','politie','ambulance','brand','arts','gif','gas','stroom'):
        if k in d: p(escape(LT[k])+': <b>'+escape(' · '.join((a+' '+b).strip() for a,b,_ in d[k]))+'</b>')
    p(escape(LT['alert'])+': '+escape(d['alert']))
    p(escape(LT['water'])+': '+escape(f"{d['water']} {LT['dag']}"+(f" (× {d['dagen']})" if 'dagen' in d else '') if d['water'] else LT['geenwater']))
    for i,k in kaarten(TAAL).get(c,{}).items():
        if 'e' in k or 'x' in k: p('<b>'+safe(doc.xpath('//article')[int(i)].xpath('./h3')[0].text_content())+'</b>')
        for t in k.get('e',[])+k.get('x',[]): p('• '+escape(t))
        if 'e' in k or 'x' in k: p(f'<link href="{escape(k["u"])}">{escape(k["u"].split("/")[2])}</link>','source')
    if d.get('schuil'): p('<b>'+escape(LT['schuil'])+'</b>')
    for u in (d['site'],d['zorg']): p(f'<link href="{u}">{u}</link>','source')
    story[start:start+3]=[KeepTogether(story[start:start+3])]
p(escape(LT['onbekend']));p(escape(LT['sirene']));p(escape(LT['noot']))
def footer(c,d):
    w,h=A5
    c.setStrokeColor(colors.HexColor('#c9d8d6'))
    c.line(12*mm,12*mm,w-12*mm,12*mm)
    c.setFont('DV',8)
    c.setFillColor(brand)
    c.drawString(12*mm,8*mm,NAAM+' · offline')
    c.drawRightString(w-12*mm,8*mm,str(d.page))
SimpleDocTemplate(str(ROOT/('Noodkompas.pdf' if NL else f'Noodkompas.{TAAL}.pdf')),pagesize=A5,rightMargin=12*mm,leftMargin=12*mm,topMargin=10*mm,bottomMargin=16*mm,title=NAAM+' - '+menu[0], lang=TAAL,author='Noodkompas contributors').build(story,onFirstPage=footer,onLaterPages=footer)
