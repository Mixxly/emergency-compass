# Noodkompas 🧭

Een Nederlandstalig, lokaal te gebruiken noodpakket. De kern is één HTML-bestand zonder netwerkafhankelijkheden, accounts of trackers. Het is een zelfstandig open-source project, niet verbonden aan SOSStick, de Nederlandse overheid, het Rode Kruis of Kiwix.

## Wat kun je ermee?

- Korte noodkaarten voor stroom, water, brand, overstroming, communicatie en betalen.
- Zoekfunctie, 72-uursvoorraadcalculator en 15-puntenchecklist met export/print.
- EHBO-geheugensteun en vaste noodzinnen in Nederlands, Duits en Engels.
- Optioneel: twee officiële noodgidsen, landelijke topografische kaart en draagbare Kiwix-lezer met Nederlandse Wikipedia-selectie.

## Snel beginnen

1. Download deze repository als ZIP en pak de bestanden uit.
2. Open `START.html` in een lokale browser. De kern werkt zonder installatie of internet.
3. **Windows:** inspecteer `download-assets.ps1` en voer het eenmalig uit in PowerShell vanuit de uitgepakte map: `./download-assets.ps1`. Het haalt alleen opgegeven openbare bronnen op via HTTPS, verifieert de vastgelegde hashes en zet de portable Kiwix-lezer klaar. Een gewijzigde bron wordt geweigerd in plaats van stil geaccepteerd. Geen beheerrechten, automatische start, of systeemwijzigingen nodig.
4. Kopieer de complete map naar een USB-stick (exFAT is handig voor grotere bestanden). Open `START.html` lokaal. Open de Wikipedia-selectie in `Bibliotheek/Kiwix/kiwix-desktop.exe` via Bestand openen, kies het ZIM-bestand in `data`.
5. Test de gekozen laptop en telefoon **vóór** een storing, met vliegtuigstand. Ondersteuning van lokale HTML-bestanden en USB-opslag verschilt per telefoon. Een browser kan lokaal opgeslagen vinkjes wissen; exporteer of print belangrijke informatie.

De optionele bronnen nemen ongeveer 1,1 GB in beslag. De Nederlandse Wikipedia-selectie is niet de volledige Wikipedia, en de kaart van Nederland is statisch. Voor gesproken navigatie: installeer [Organic Maps](https://organicmaps.app/) op je telefoon en download vooraf de benodigde regio's.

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

`node tests/test.mjs` voert de lokale dashboardtests uit (Node.js 18+, geen packages nodig). De tests controleren de rekenhulp, filter, checklist en exportlogica met een nagebootst DOM. De bronnen zijn afzonderlijk gedownload en gecontroleerd; het Windows-downloadscript als geheel en de daadwerkelijke apparaat- en offline praktijktest zijn nog niet end-to-end geverifieerd.

## Versie

1.0.0 — 22 december 2026. Voorbereidingsdashboard en optionele assetdownloader. Volledige Europese routenavigatie, meertalige automatische vertaling en een persoonlijke documentenkluis zijn geen ingebouwde functies.
