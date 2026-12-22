# Noodkompas 🧭

**Nederlands** · [English](readme/README.en.md) · [Deutsch](readme/README.de.md) · [Français](readme/README.fr.md) · [Español](readme/README.es.md) · [Polski](readme/README.pl.md) · [Українська](readme/README.uk.md) · [Türkçe](readme/README.tr.md)

Een Nederlandstalig, lokaal te gebruiken noodpakket. De kern is één HTML-bestand zonder netwerkafhankelijkheden, accounts of trackers. Het is een zelfstandig open-source project, niet verbonden aan SOSStick, de Nederlandse overheid, het Rode Kruis of Kiwix.

## Wat kun je ermee?

- Korte noodkaarten voor stroom, koolmonoxide, water, brand, overstroming, 112 onbereikbaar, communicatie en betalen.
- Zoekfunctie, 72-uursvoorraadcalculator en 15-puntenchecklist met export/print.
- EHBO-geheugensteun, ook voor verslikking, onderkoeling en reanimatie van kinderen en baby's.
- Noodplan met invulvelden, onder andere voor het noodsteunpunt in je gemeente.
- De hele gids, met PDF, in 8 talen: Nederlands, Engels, Duits, Frans, Spaans, Pools, Oekraïens en Turks. Kies je taal bovenaan de pagina.
- Korte noodinformatie in 24 extra talen: `TALEN.html` en `Noodkompas-talen.pdf`.
- De vertalingen zijn automatisch gemaakt en nog niet door moedertaalsprekers gecontroleerd. Verbeteringen kunnen in de map `vertaling` en in `talen.txt`.
- Kaart van Nederland die zonder internet werkt.
- Optioneel via gewone downloadlinks: twee officiële noodgidsen en een selectie van de Nederlandse Wikipedia.

## Snel beginnen: USB en telefoon

**[Download de complete basismap als ZIP](https://github.com/Mixxly/noodkompas/archive/refs/heads/main.zip)** of **[download alleen de mobiele PDF](https://github.com/Mixxly/noodkompas/raw/refs/heads/main/Noodkompas.pdf)**.

1. Pak de ZIP volledig uit naar een map op een USB-stick (bijvoorbeeld exFAT, als je apparaten dit ondersteunen).
2. Open `START.html` rechtstreeks vanaf de stick. Je hebt geen installatie, account of internet nodig.
3. **Android/iPhone:** bewaar `Noodkompas.pdf` in de lokale map Bestanden/Downloads, niet alleen als online voorbeeld. Open de PDF in vliegtuigstand. De PDF bevat de noodkaarten, checklist, EHBO, taalhulp en noodplan; de interactieve calculator en vinkjes zitten in de HTML. Lokaal HTML openen en USB-adapters verschillen per toestel.
4. Als de repository via GitHub Pages wordt gehost, kan de interactieve pagina ook vooraf via HTTPS worden geopend. Wacht tot de offline kopie klaar is, voeg desgewenst toe aan het beginscherm en test in vliegtuigstand. Browseropslag kan gewist worden; houd altijd de PDF apart op je toestel.

### Extra bronnen

Open `START.html` en ga naar **Bibliotheek**. Daar staan gewone downloadlinks, ook voor Mac en telefoon. Er zijn geen scripts of installatiebestanden meer.

- [Informatieboekje van de overheid](https://www.denkvooruit.nl/site/binaries/site-content/collections/documents/2025/11/17/informatieboekje-bereid-je-voor-op-een-noodsituatie/informatieboekje-bereid-je-voor-op-een-noodsituatie.pdf) en [checklist noodpakket](https://www.denkvooruit.nl/site/binaries/site-content/collections/documents/2025/05/20/een-noodpakket-samenstellen/een-noodpakket-samenstellen.pdf)
- [Kiwix 2.5.1 voor Windows](https://download.kiwix.org/release/kiwix-desktop/kiwix-desktop_windows_x64_2.5.1.zip), of [Kiwix voor andere apparaten](https://kiwix.org/en/downloads/)
- [Nederlandse Wikipedia-selectie, oktober 2026](https://download.kiwix.org/zim/wikipedia/wikipedia_nl_top_nopic_2026-10.zim). Verdwijnt deze versie, zoek dan een nieuwere in de [Kiwix-catalogus](https://browse.library.kiwix.org/).

Wie een download wil controleren, kan deze SHA-256-codes gebruiken:

| Bestand | SHA-256 |
|---|---|
| Kiwix 2.5.1 (Windows) | `56ad5b3a86010c2c74db63a717d087cfbdcdbe71a0d7fca0655f90ef1d80593f` |
| Wikipedia-selectie | `4093c57f427fe085fff75d11c252a8d90c86d2fcc7b216c66e73609542845367` |

Test alle apparaten voordat je erop vertrouwt. Automatisch starten bij het insteken van een USB-stick is om veiligheidsredenen niet ingebouwd; je opent het bestand zelf. Exporteer of print belangrijke informatie.

Zie [de roadmap](ROADMAP.md) voor wat er nog komt en wat bewust niet.

## Veiligheid

Dit is een hulpmiddel bij voorbereiding, geen officieel alarm- of medisch gecertificeerd systeem. Bel bij direct levensgevaar **112** en volg de meldkamer en de actuele aanwijzingen van de overheid. Gebruik voor volledige EHBO de officiële [Rode Kruis-app](https://www.rodekruis.nl/ehbo/gratis-ehbo-app/), vooraf klaargezet en offline getest. Bewaar ook papieren noodinformatie.

Bewaar persoonlijke documenten alleen in een aparte, beproefde versleutelde kluis en upload ze nooit naar deze repository. De map `Kluis` wordt niet automatisch aangemaakt of gevuld; er is geen ingebouwde versleuteling. Maak minimaal twee offline kopieën en controleer bestanden/voorraden elk halfjaar.

## Bronnen en licenties

- [Denk vooruit](https://www.denkvooruit.nl/informatieboekje), [noodpakket](https://www.denkvooruit.nl/bereid-je-voor/stel-je-noodpakket-samen) en [rampenzenders](https://www.denkvooruit.nl/bereid-je-voor/zo-krijg-je-een-waarschuwing/radio).
- [Rode Kruis Nederland](https://www.rodekruis.nl/ehbo/): korte, geparafraseerde geheugensteun, geen officiële integratie.
- [PDOK/Kadaster TOPraster](https://www.pdok.nl/ogc-webservices/-/article/dataset-basisregistratie-topografie-brt-topraster), kaart `Kaarten/Nederland.png`: CC-BY Kadaster, 2026 ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)); geen routeplanner.
- [Kiwix](https://get.kiwix.org/en/solutions/applications/kiwix-reader/) / [officiële portable documentatie](https://github.com/kiwix/kiwix-desktop/wiki/Kiwix-desktop-on-an-USB-Drive-(Portable-version)).
- [Kiwix-catalogus](https://browse.library.kiwix.org/) voor ZIM-archieven; Wikipedia en overige inhoud behouden hun eigen bronlicenties en attributie.

Alleen de eigen code en documentatie vallen onder de MIT-licentie. De kaart van Nederland valt onder CC BY 4.0. Andere externe gegevens en programma’s worden niet meegepubliceerd; de bronhouders en hun voorwaarden blijven van toepassing.

`node tests/test.mjs` voert de lokale dashboardtests uit (Node.js 18+, geen packages nodig). De tests controleren de rekenhulp, filter, checklist en exportlogica met een nagebootst DOM. Nog niet gedaan: een praktijktest op echte Windows-, Android- en iPhone-toestellen, een controle van de EHBO-kaarten door een deskundige en een controle van de vertalingen door moedertaalsprekers.

Pagina's en PDF's opnieuw maken: `python3 scripts/build_talen.py`, `python3 scripts/build_paginas.py` en `python3 scripts/build_mobile_pdf.py nl en de fr es pl uk tr`.

## Versie

1.3.0 — 22 december 2026. De hele pagina en de PDF in 8 talen, met taalkeuze.

1.2.0 — 22 december 2026. Nieuwe noodkaarten (koolmonoxide, 112 onbereikbaar), meer EHBO, invulbaar noodplan, 32 talen en de kaart van Nederland standaard erbij. Alle cmd- en PowerShell-bestanden zijn vervangen door gewone downloadlinks.