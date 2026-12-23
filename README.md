# Noodkompas 🧭

| 🌍 | | |
|---|---|---|
| **Nederlands** | Noodgids die werkt zonder internet, op USB-stick, telefoon of computer. | [Open](https://mixxly.github.io/noodkompas/START.html) · [Uitleg](#uitleg) |
| **English** · Emergency Compass | Emergency guide that works without internet, on a USB stick, phone or computer. | [Open](https://mixxly.github.io/noodkompas/START.en.html) · [Read more](readme/README.en.md) |
| **Deutsch** · Notfallkompass | Notfallratgeber, der ohne Internet funktioniert: auf USB-Stick, Handy oder Computer. | [Öffnen](https://mixxly.github.io/noodkompas/START.de.html) · [Mehr lesen](readme/README.de.md) |
| **Français** · Boussole d'urgence | Guide d'urgence utilisable sans internet, sur clé USB, téléphone ou ordinateur. | [Ouvrir](https://mixxly.github.io/noodkompas/START.fr.html) · [En savoir plus](readme/README.fr.md) |
| **Español** · Brújula de emergencia | Guía de emergencias que funciona sin internet, en memoria USB, móvil u ordenador. | [Abrir](https://mixxly.github.io/noodkompas/START.es.html) · [Más información](readme/README.es.md) |
| **Polski** · Kompas kryzysowy | Poradnik kryzysowy działający bez internetu, na pendrivie, telefonie lub komputerze. | [Otwórz](https://mixxly.github.io/noodkompas/START.pl.html) · [Czytaj więcej](readme/README.pl.md) |
| **Українська** · Аварійний компас | Посібник для надзвичайних ситуацій, що працює без інтернету: на USB, телефоні чи комп’ютері. | [Відкрити](https://mixxly.github.io/noodkompas/START.uk.html) · [Докладніше](readme/README.uk.md) |
| **Türkçe** · Acil Durum Pusulası | İnternetsiz çalışan acil durum rehberi: USB bellekte, telefonda veya bilgisayarda. | [Aç](https://mixxly.github.io/noodkompas/START.tr.html) · [Devamını oku](readme/README.tr.md) |

+ 24: [TALEN / LANGUAGES](https://mixxly.github.io/noodkompas/TALEN.html)

## Uitleg

Een meertalig, lokaal te gebruiken noodpakket. De kern is één HTML-bestand die zonder internet, account of trackers werkt. Het is een zelfstandig open-source project, niet verbonden aan SOSStick, de Nederlandse overheid, het Rode Kruis of Kiwix.

## Wat kun je ermee?

- Landkeuze, los van je taal: noodnummers, zorg, gas, stroom en waarschuwingen voor Nederland, Turkije, Duitsland, België, Frankrijk, Spanje, Polen, Oekraïne, het Verenigd Koninkrijk, Oostenrijk en Zwitserland. Kaarten met ✓ volgen de richtlijn van dat land; kaarten met ⚠ zijn nog niet gecontroleerd en volgen de Nederlandse.
- 15 korte noodkaarten, van stroomuitval, koolmonoxide en brand tot hitte, storm, sirene, evacuatie en 112 onbereikbaar.
- 15 EHBO-kaarten met eigen tekeningen, onder andere voor reanimatie, verslikking, beroerte, hartinfarct en vergiftiging.
- Alle regionale rampenzenders met FM-frequentie.
- Zoekfunctie, 72-uursvoorraadcalculator en 15-puntenchecklist met export/print.
- Noodplan met invulvelden, onder andere voor het noodsteunpunt in je gemeente.
- De hele gids, met PDF, in 8 talen: Nederlands, Engels, Duits, Frans, Spaans, Pools, Oekraïens en Turks. Kies je taal bovenaan de pagina.
- Korte noodinformatie in 24 extra talen: `TALEN.html` en `Noodkompas-talen.pdf`.
- De vertalingen zijn automatisch gemaakt en nog niet door moedertaalsprekers gecontroleerd. Verbeteringen kunnen in de map `vertaling` en in `talen.txt`.
- `KAART.html`: zoombare kaart van Nederland met je GPS-positie. Straatniveau komt erbij met [losse zips](https://github.com/Mixxly/noodkompas/tree/kaarten).
- `ZOEK.html`: dichtstbijzijnde ziekenhuis, apotheek en AED in Nederland, België, Duitsland, Luxemburg, Frankrijk, Spanje, Polen, Denemarken en Zweden.
- `BIBLIOTHEEK.html`: keuze uit 88 offline naslagwerken voor Kiwix (Wikipedia, medisch, praktisch en reizen).
- `ZINNEN.html`: zinnenboek met 20 zinnen in 8 talen en 2 noodzinnen in 24 andere talen.
- `BIJWERKEN.html`: werkt een USB-stick bij (Chrome of Edge op een computer). Vanaf de stick gaat dat met één klik en toestemming. Via de website kan het volledig automatisch: kies één keer de map, sta toegang toe bij elk bezoek en laat Noodkompas open; een ingestoken stick wordt dan vanzelf bijgewerkt. `START.html` kijkt bij het openen, als er internet is, op GitHub of er een nieuwe versie is. Er worden geen persoonlijke gegevens meegestuurd.
- `KLUIS.html`: versleutelde documentenkluis (AES-256-GCM, PBKDF2 met 600.000 rondes).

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

Bewaar persoonlijke documenten alleen in een aparte, beproefde versleutelde kluis en upload ze nooit naar deze repository. `KLUIS.html` gebruikt de versleuteling die in je browser zit en verstuurt niets, maar is niet door een onafhankelijke expert gecontroleerd. Zonder wachtzin is de inhoud niet te herstellen. Maak minimaal twee offline kopieën en controleer bestanden/voorraden elk halfjaar.

## Bronnen en licenties

- [Denk vooruit](https://www.denkvooruit.nl/informatieboekje), [noodpakket](https://www.denkvooruit.nl/bereid-je-voor/stel-je-noodpakket-samen) en [rampenzenders](https://www.denkvooruit.nl/bereid-je-voor/zo-krijg-je-een-waarschuwing/radio).
- [Rode Kruis Nederland](https://www.rodekruis.nl/ehbo/): korte, geparafraseerde geheugensteun, geen officiële integratie.
- [PDOK/Kadaster TOPraster](https://www.pdok.nl/ogc-webservices/-/article/dataset-basisregistratie-topografie-brt-topraster), kaart `Kaarten/Nederland.png`: CC-BY Kadaster, 2026 ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)); kaarttegels in `Kaarten/nl` en de detailzips: zelfde bron en licentie. Geen routeplanner.
- `zoekdata/`: © [OpenStreetMap](https://www.openstreetmap.org/copyright)-bijdragers, december 2026, onder de Open Database License (ODbL). De lijst is niet volledig.
- [Kiwix](https://get.kiwix.org/en/solutions/applications/kiwix-reader/) / [officiële portable documentatie](https://github.com/kiwix/kiwix-desktop/wiki/Kiwix-desktop-on-an-USB-Drive-(Portable-version)).
- [Kiwix-catalogus](https://browse.library.kiwix.org/) voor ZIM-archieven; Wikipedia en overige inhoud behouden hun eigen bronlicenties en attributie.

Alleen de eigen code en documentatie vallen onder de MIT-licentie. De kaart van Nederland valt onder CC BY 4.0 en `zoekdata/` onder ODbL. Andere externe gegevens en programma’s worden niet meegepubliceerd; de bronhouders en hun voorwaarden blijven van toepassing.

`node tests/test.mjs` voert de lokale dashboardtests uit (Node.js 18+, geen packages nodig). De tests controleren de rekenhulp, filter, checklist en exportlogica met een nagebootst DOM. Nog niet gedaan: een praktijktest op echte Windows-, Android- en iPhone-toestellen, een controle van de EHBO-kaarten door een deskundige en een controle van de vertalingen door moedertaalsprekers.

Pagina's en PDF's opnieuw maken: `python3 scripts/build_talen.py`, `python3 scripts/build_paginas.py`, `python3 scripts/build_hulp.py`, `python3 scripts/build_mobile_pdf.py nl en de fr es pl uk tr` en altijd als laatste `python3 scripts/build_versie.py`. Verhoog bij een nieuwe uitgave het versienummer in `START.html`, `offline-worker.js` en de tests; daardoor zien gebruikers de update.

## Versie

1.7.1 — 23 december 2026. De naam Noodkompas is in elke taal vertaald (`vertaling/naam.json`).

1.7.0 — 23 december 2026. Eigen nood- en EHBO-kaarten per land. Per kaart staat erbij of die met een bron uit dat land is gecontroleerd.

1.6.0 — 23 december 2026. Kies je land: noodnummers, zorg en waarschuwingen voor elf landen, los van de taal. Sitemap voor zoekmachines.

1.5.2 — 23 december 2026. Ook bronnamen, landen en boektitels vertaald; elke bezoeker krijgt zijn eigen taal of anders Engels.

1.5.1 — 23 december 2026. Voortgangsbalk tijdens het bijwerken.

1.5.0 — 23 december 2026. Een ingestoken USB-stick automatisch bijwerken via de website of app.

1.4.0 — 23 december 2026. Zeven nieuwe noodkaarten, zeven nieuwe EHBO-kaarten, tekeningen, rampenzenders, kaart met GPS, zoeker, bibliotheek, zinnenboek, documentenkluis en bijwerken met één knop.

1.3.0 — 22 december 2026. De hele pagina en de PDF in 8 talen, met taalkeuze.

1.2.0 — 22 december 2026. Nieuwe noodkaarten (koolmonoxide, 112 onbereikbaar), meer EHBO, invulbaar noodplan, 32 talen en de kaart van Nederland standaard erbij. Alle cmd- en PowerShell-bestanden zijn vervangen door gewone downloadlinks.