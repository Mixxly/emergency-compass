# Noodkompas 🧭

Een Nederlandstalig, lokaal te gebruiken noodpakket. De kern is één HTML-bestand zonder netwerkafhankelijkheden, accounts of trackers. Het is een zelfstandig open-source project, niet verbonden aan SOSStick, de Nederlandse overheid, het Rode Kruis of Kiwix.

## Wat kun je ermee?

- Korte noodkaarten voor stroom, water, brand, overstroming, communicatie en betalen.
- Zoekfunctie, 72-uursvoorraadcalculator en 15-puntenchecklist met export/print.
- EHBO-geheugensteun en vaste noodzinnen in Nederlands, Duits en Engels.
- Optioneel: twee officiële noodgidsen, landelijke topografische kaart en draagbare Kiwix-lezer met Nederlandse Wikipedia-selectie.

## Snel beginnen: USB en telefoon

**[Download de complete basismap als ZIP](https://github.com/Mixxly/noodkompas/archive/refs/heads/main.zip)** of **[download alleen de mobiele PDF](https://github.com/Mixxly/noodkompas/raw/refs/heads/main/Noodkompas.pdf)**.

1. Pak de ZIP volledig uit naar een map op een USB-stick (bijvoorbeeld exFAT, als je apparaten dit ondersteunen).
2. Open `START.html` rechtstreeks vanaf de stick. Op Windows kun je ook dubbelklikken op `START.cmd`. Geen PowerShell, beheerrechten, account of internet nodig voor de kern.
3. **Android/iPhone:** bewaar `Noodkompas.pdf` in de lokale map Bestanden/Downloads, niet alleen als online voorbeeld. Open de PDF in vliegtuigstand. De PDF bevat de noodkaarten, checklist, EHBO, taalhulp en noodplan; de interactieve calculator en vinkjes zitten in de HTML. Lokaal HTML openen en USB-adapters verschillen per toestel.
4. Als de repository via GitHub Pages wordt gehost, kan de interactieve pagina ook vooraf via HTTPS worden geopend. Wacht tot de offline kopie klaar is, voeg desgewenst toe aan het beginscherm en test in vliegtuigstand. Browseropslag kan gewist worden; houd altijd de PDF apart op je toestel.

### Optionele volledige bibliotheek (Windows)

Dubbelklik vooraf op `VOORBEREIDEN.cmd`. Dit start de bestaande PowerShell-downloader zonder dat je een opdracht hoeft te typen, met een bevestiging en voortgang. De extra bestanden vragen ongeveer 1,1 GB en internet bij de eerste voorbereiding. De downloader controleert de vastgelegde hashes en Kiwix-handtekening. Hij heeft geen beheerrechten nodig en wijzigt geen uitvoeringsbeleid. Als Windows de uitvoering blokkeert, **schakel beveiliging niet uit**: gebruik de handmatige links hieronder. De kern blijft ook dan bruikbaar.

Dubbelklik daarna op `WIKIPEDIA.cmd` op Windows, of open de officiële Kiwix-lezer vanuit Bibliotheek/Kiwix. Open het ZIM-bestand in de map data. De extra bronnen zitten niet in de bron-ZIP; ze komen rechtstreeks van de oorspronkelijke aanbieders. Voor Android/iPhone: installeer de officiële [Kiwix-app](https://kiwix.org/en/downloads/), download en importeer vooraf het ZIM-bestand in de app. Kiwix voor Windows werkt niet op een telefoon.

Kiwix kan via de ingebouwde lokale serveerfunctie ook een bibliotheek delen naar een telefoon op hetzelfde vertrouwde wifi-netwerk. Gebruik [de officiële uitleg](https://get.kiwix.org/en/solutions/applications/kiwix-server/); start delen alleen wanneer nodig, laat geen poorten op je router open en stop de server daarna. Dit is nog niet door Noodkompas geïntegreerd of getest.

Handmatig ophalen (online, vooraf):
- [Gidsen/Denk-vooruit-noodgids.pdf](https://www.denkvooruit.nl/site/binaries/site-content/collections/documents/2025/11/17/informatieboekje-bereid-je-voor-op-een-noodsituatie/informatieboekje-bereid-je-voor-op-een-noodsituatie.pdf)
- [Gidsen/Noodpakket-checklist.pdf](https://www.denkvooruit.nl/site/binaries/site-content/collections/documents/2025/05/20/een-noodpakket-samenstellen/een-noodpakket-samenstellen.pdf)
- [Kaarten/Nederland.png](https://service.pdok.nl/kadaster/brt-topraster/wms/v1_0?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=top500raster&STYLES=&CRS=EPSG:3857&BBOX=367354.32,6571913.62,818198.26,7104147.18&WIDTH=2033&HEIGHT=2400&FORMAT=image/png)
- [Bibliotheek/kiwix-desktop_windows_x64.zip](https://download.kiwix.org/release/kiwix-desktop/kiwix-desktop_windows_x64.zip)
- [Bibliotheek/Kiwix/data/wikipedia_nl_top_nopic_2026-10.zim](https://download.kiwix.org/zim/wikipedia/wikipedia_nl_top_nopic_2026-10.zim)

Voor de Windows Kiwix ZIP: pak uitsluitend het geverifieerde archief uit naar `Bibliotheek/Kiwix`, maak daar indien nodig een leeg bestand `.portable` en bewaar het ZIM-bestand in `data`. De Nederlandse Wikipedia-selectie is niet volledig en de kaart van Nederland is statisch. Voor gesproken navigatie: installeer [Organic Maps](https://organicmaps.app/) op je telefoon en download vooraf de benodigde regio's.

Test alle apparaten voordat je erop vertrouwt. Automatisch starten bij het insteken van een USB-stick is om veiligheidsredenen niet ingebouwd; je opent het bestand zelf. Exporteer of print belangrijke informatie.

Zie [de functieroadmap](ROADMAP.md) voor de nog ontbrekende onderdelen ten opzichte van een volledig offline noodpakket. De basis is nog niet functioneel gelijkwaardig aan SOSStick.

## Veiligheid

Dit is een hulpmiddel bij voorbereiding, geen officieel alarm- of medisch gecertificeerd systeem. Bel bij direct levensgevaar **112** en volg de meldkamer en de actuele aanwijzingen van de overheid. Gebruik voor volledige EHBO de officiële [Rode Kruis-app](https://www.rodekruis.nl/ehbo/gratis-ehbo-app/), vooraf klaargezet en offline getest. Bewaar ook papieren noodinformatie.

Bewaar persoonlijke documenten alleen in een aparte, beproefde versleutelde kluis en upload ze nooit naar deze repository. De map `Kluis` wordt niet automatisch aangemaakt of gevuld; er is geen ingebouwde versleuteling. Maak minimaal twee offline kopieën en controleer bestanden/voorraden elk halfjaar.

## Bronnen en licenties

- [Denk vooruit](https://www.denkvooruit.nl/informatieboekje), [noodpakket](https://www.denkvooruit.nl/bereid-je-voor/stel-je-noodpakket-samen) en [rampenzenders](https://www.denkvooruit.nl/bereid-je-voor/zo-krijg-je-een-waarschuwing/radio).
- [Rode Kruis Nederland](https://www.rodekruis.nl/ehbo/): korte, geparafraseerde geheugensteun, geen officiële integratie.
- [PDOK/Kadaster TOPraster](https://www.pdok.nl/ogc-webservices/-/article/dataset-basisregistratie-topografie-brt-topraster), actuele publieke kaarten; geen routeplanner.
- [Kiwix](https://get.kiwix.org/en/solutions/applications/kiwix-reader/) / [officiële portable documentatie](https://github.com/kiwix/kiwix-desktop/wiki/Kiwix-desktop-on-an-USB-Drive-(Portable-version)).
- [Kiwix-catalogus](https://browse.library.kiwix.org/) voor ZIM-archieven; Wikipedia en overige inhoud behouden hun eigen bronlicenties en attributie.

Alleen de eigen code en documentatie vallen onder de MIT-licentie. Externe gegevens en programma’s worden niet meegepubliceerd; de bronhouders en hun voorwaarden blijven van toepassing.

`node tests/test.mjs` voert de lokale dashboardtests uit (Node.js 18+, geen packages nodig). De tests controleren de rekenhulp, filter, checklist en exportlogica met een nagebootst DOM. De bronnen zijn afzonderlijk gedownload en gecontroleerd; het Windows-downloadscript als geheel en de daadwerkelijke Windows-, Android- en iPhone-praktijktest zijn nog niet end-to-end geverifieerd.

## Versie

1.1.0 — 22 december 2026. USB-start zonder PowerShell, mobiele PDF, optionele voorbereiding met één klik en ondersteuning voor offline gebruik via HTTPS-hosting. Volledige Europese routenavigatie, meertalige automatische vertaling en een persoonlijke documentenkluis zijn geen ingebouwde functies.
