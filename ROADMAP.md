# Noodkompas: functiedoel en acceptatie

Noodkompas is een zelfstandig open-source project. Het doel is functionele gelijkwaardigheid met de publiek beschreven mogelijkheden van SOSStick, **zonder** hun software, tekst of afbeeldingen te kopiëren. Bron voor de vergelijking: [publieke productpagina](https://sosstick.com/), bekeken 22 december 2026. De vergelijking betreft software, niet de meegeleverde fysieke accessoires.

| Functie | Noodkompas nu | Nog nodig om gelijkwaardig te worden |
|---|---|---|
| Start vanaf USB | START.html, Windows-startknop, voorbereidingsknop | Volledig verpakt offline distributie, Mac/Linux-praktijktest |
| Telefoon | PDF, HTML waar ondersteund, PWA-code | HTTPS-hosting, Android/iPhone en vliegtuigstand praktijkproeven |
| Gesproken offline navigatie in heel Europa | Statische NL-kaart + verwijzing naar [Organic Maps](https://organicmaps.app/) | Geïntegreerde, offline desktop/telefoonkaarten; adres/POI-zoeken, loop/fiets/autoroutes, omleiding |
| Noodgidsen en EHBO | Zes noodkaarten, drie EHBO-geheugensteunen, officiële gidsen en PDF | 20 zelfstandige noodgidsen, 34 EHBO + 7 thuiskaarten met eigen illustraties en broncontrole |
| Rampenzender zoeken | Regionale radio-instructies | Zoekbare woonplaats/frequentiedataset, officieel geverifieerd |
| 72-uurschecklist | Zoekfunctie, vinkjes, water/geldrekenhulp, export | Interactieve tests op alle apparaten |
| Offline bibliotheek | Kiwix NL-selectie met draagbare Windows-lezer | Catalogus van 72 relevante boeken, vaste versies/licenties/checksums; vergelijkbare taal- en praktische dekking |
| Bibliotheek delen naar telefoon | Kiwix biedt lokale server; documentatie | Gecontroleerde lokale deelworkflow (alleen expliciet aan; geen publieke routerpoorten) |
| Offline vertalen | Vaste NL/DE/EN-noodzinnen | 14 talen met lokale modellen en offline vertaallogica, bijvoorbeeld [Argos Translate](https://github.com/argosopentech/argos-translate) |
| Kluis | Beveiligingsadvies, geen kluis in basis | Versleutelde documenten, beproefde cryptografie, herstel-/integriteits- en platformtests |
| Meertaligheid | Nederlands | 27 volledig vertaalde menutalen, gecontroleerde inhoud |
| Batterij/stroommeldingen | Niet ingebouwd | Apparaatafhankelijke ondersteuning en echte test; geen garantie zonder werkend apparaat |

## Acceptatie vóór claim 'volledig'
- Openen vanaf schone USB zonder account of internet, Windows, macOS en Linux.
- Android en iOS: PDF rechtstreeks, interactieve onderdelen vóór vertrek voorbereiden, alle beloofde functies in vliegtuigstand testen.
- Zelfde functies aantoonbaar aanwezig; niet alleen links naar diensten. Waar een afzonderlijke open-source app nodig is, geef dit expliciet aan.
- Alle externe bronnen en licenties verifiëren; geen persoonlijke gegevens in GitHub; geen ongecontroleerde of onrechtmatig herverdeelde binaries.
- Gezondheidsinformatie baseren op actuele officiële bronnen; onafhankelijk reviewen voordat medische volledigheid wordt geclaimd.
- Versies en beschikbaarheid kunnen veranderen; een gemiste controle mag niet als geslaagd worden gepresenteerd.

De basisversie 1.1 is **niet** functioneel gelijkwaardig aan het volledige commerciële product. Dit document maakt de resterende engineering- en verificatiewerkzaamheden zichtbaar.
