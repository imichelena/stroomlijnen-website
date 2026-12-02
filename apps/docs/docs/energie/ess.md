---
sidebar_position: 3
title: Batterijopslag als buffer (ESS)
description: Hoe een stationaire batterij extra laadvermogen levert wanneer de netaansluiting onvoldoende ruimte biedt, wat de beperkingen zijn en waar u op moet letten.
keywords: [ESS, batterijopslag, peakshaving, buffer, netcongestie, C-waarde, SPRILA]
---

import { DayFlow } from '@site/src/components/EnergyVisuals';
import EssDiagram from '@site/src/components/EssDiagram';

# Batterijopslag als buffer (ESS)

Een **ESS (Energy Storage System)** is een stationaire batterij op uw locatie. Hij laadt wanneer er ruimte over is en levert wanneer het nodig is. Daarmee wordt de effectieve capaciteit van uw aansluiting groter zonder dat er een kabel de grond in hoeft.

<p><strong>ESS 261 · Brochure (PDF)</strong><br /><a href="https://docs.stroomlijnen.nl/brochures/Stroomlijnen-ESS-261-Brochure-NL.pdf" download="" aria-label="ESS 261 · Nederlands (PDF)">Nederlands ↓</a> &nbsp;·&nbsp; <a href="https://docs.stroomlijnen.nl/brochures/Stroomlijnen-ESS-261-Brochure-EN.pdf" download="" aria-label="ESS 261 · English (PDF)">English ↓</a></p>

## Wat het oplost

Een batterij helpt in drie verschillende situaties — en het is belangrijk ze niet te verwarren:

| Doel | Wat de batterij doet | Effect |
|---|---|---|
| **Piek afvlakken (peakshaving)** | Levert kort vermogen als het gebouw boven zijn contract dreigt te komen | U voorkomt overschrijding en boetes |
| **Laden mogelijk maken** | Levert vermogen aan de laders bovenop wat de aansluiting toestaat | U laadt sneller dan uw GTV toelaat |
| **Energie verplaatsen** | Laadt in goedkope uren, levert in dure uren | Lagere energiekosten |

Dat zijn drie verschillende businesscases met verschillende eisen aan de batterij. Een batterij die goed is in peakshaving is niet automatisch goed in "de hele vloot laden".

## De rekensom die telt

De bruikbare capaciteit is niet het getal op de datasheet. Twee grootheden en hun verhouding bepalen wat u er echt aan heeft:

- **Capaciteit (kWh)** — hoeveel energie erin past. Bepaalt hoe *lang* de batterij kan bijdragen.
- **Vermogen (kW)** — hoe snel er energie in of uit kan. Bepaalt hoeveel de batterij kan bijdragen.
- **C-waarde (kW/kWh)** — de verhouding tussen die twee. Een batterij van 200 kWh met een C-waarde van 0,5 kan 100 kW leveren en is in twee uur leeg.

Vuistregel: **een lege batterij levert niets**. Elke berekening die uitgaat van "de batterij vult het gat wel" moet ook laten zien wanneer die batterij weer gevuld wordt — en of daar ruimte voor was.

:::warning Reken niet met de volledige capaciteit
Fabrikanten noemen graag de brutocapaciteit. In de praktijk gaan er procenten af voor levensduurbehoud, temperatuur en een veiligheidsreserve. Reken met de **bruikbare** capaciteit en met de laadcurve, niet met het ideaalplaatje.
:::

## Batterij plus slim aansturen

Een batterij zonder goede aansturing is een dure accu. De combinatie is wat werkt:

1. Het EMS meet continu wat het gebouw vraagt.
2. Zon en daluren worden gebruikt om de batterij te vullen.
3. Op piekmomenten levert de batterij bij — aan het gebouw of aan de laders.
4. Het geheel blijft binnen het GTV.

Dezelfde batterij vervult dus meerdere functies: hij vangt de gebouwpiek op, maakt laden mogelijk en verplaatst energie naar goedkope uren. Dat is precies de reden om de batterij niet als los product te verkopen maar als onderdeel van één systeem.

### Een werkdag met opslag

Volg drie momenten op een voorbeeldlocatie. Bekijk hoe opwek, laden en opslag elk een ander ritme hebben.

<DayFlow locale="nl" />

## Eén DC-bus, minder omzettingsstappen {#shared-dc-bus}

In de ESS delen de batterij, de **MPPT-laadregelaar** en de **bidirectionele PCS (omvormer)** één gelijkspanningsverbinding: de DC-bus. Zonnepanelen kunnen via de MPPT DC-DC-laadregelaar rechtstreeks op deze bus aansluiten. Zonnestroom kan daardoor in de batterij worden opgeslagen zonder eerst naar wisselstroom en daarna weer naar gelijkstroom te worden omgezet. Dat voorkomt onnodige omzettingsstappen en de bijbehorende verliezen. De DC-DC-omzetters en de PCS zelf hebben nog steeds omzettingsverliezen.

<EssDiagram locale="nl" />

- **Van zon naar opslag:** zonnepanelen → MPPT → gedeelde DC-bus → batterij.
- **Naar het gebouw en externe laders:** de PCS zet energie van de DC-bus om naar AC voor de locatie. De afgebeelde Stroomlijnen 120 kW DC-lader heeft een AC-ingang en zet die energie zelf om naar DC voor het voertuig.
- **Geïntegreerd DC-laden:** sommige uitvoeringen hebben een extra DC-DC-laadmodule op dezelfde DC-bus. Dit is een optie, naast de route via een externe lader.

MPPT en geïntegreerd DC-laden zijn configuratieafhankelijk. Het EMS stemt laden en ontladen af op de locatie; het batterijbeheer bewaakt de grenzen van de batterij. De tekening toont de functionele verbindingen, geen installatieschema.

## Veiligheid en gebouwintegratie

Bij een batterij in een gebouw zijn zowel brandveiligheid als elektrotechniek van belang. Waar u op moet letten:

- **Meerlaags veiligheidsontwerp** — celbewaking, ontkoppeling en fysieke scheiding horen alle drie aanwezig te zijn, niet slechts één ervan
- **Koppeling met de brandmeldinstallatie** — de laadinfrastructuur moet kunnen worden afgeschakeld door de bestaande brandmeldinstallatie
- **Opstelplaats** — ventilatie, bereikbaarheid voor de brandweer en afstand tot (brand)compartimenten
- **Documentatie voor de verzekeraar** — certificaten, conformiteitsverklaringen en de afspraken over aansprakelijkheid

Zie ook [Gemeente en verzekeraar](/docs/pandeneigenaren/gemeente-verzekeraar).

## ESS 261: transportdocumentatie {#transport-documentation}

Het productdossier voor de **ESS 261 / fabrikantmodel GCC261K-125** (261 kWh, 125 kW) bevat de volgende documenten. Ze vermelden Shenzhen Hongjiali New Energy Co., Ltd. als fabrikant.

| Document | Referentie en uitgever | Reikwijdte |
|---|---|---|
| **UN 38.3-testrapport** | TSZ26GE053A01-01 · Shenzhen Tiansu Calibration and Testing · 21 augustus 2026 | Verwijst naar geverifieerde testgegevens van de interne batterijpakketten uit TSZ26GE053A02-01 volgens het UN Manual of Tests and Criteria, rev. 8, amendement 1, paragraaf 38.3. De testtabel vermeldt geslaagde T.1–T.8-tests op de toepasselijke pakket- en celniveaus. |
| **UN 38.3-testoverzicht** | TSZ26GE053A01-03 · Shenzhen Tiansu · 21 augustus 2026 | Vat de transporttestresultaten voor het GCC261K-125-dossier samen en identificeert de batterij als 832 V, 314 Ah en 261 kWh. |
| **Classificatie voor zeevervoer** | SEKSZ202608213985PXY560001 · Beijing DGM Air Transport Technology Development · 24 augustus 2026 | Classificeert het vermelde product als **UN 3480, lithium-ionbatterijen, klasse 9** volgens IMDG Code amendement 42-24. Het rapport vermeldt een geldigheid tot en met **31 december 2026**. |
| **Veiligheidsinformatieblad (MSDS)** | TSZ26GE053A01-02 · Shenzhen Tiansu · 21 augustus 2026 | Informatie over gevaren, omgang, opslag, noodmaatregelen en vervoer. Het document vermeldt een geldigheid tot en met **31 december 2026**. |

**Wat dit betekent:** de batterijtransporttests en de classificatie als gevaarlijke goederen zijn gedocumenteerd. Een MSDS is een veiligheidsinformatieblad, geen productveiligheidscertificaat. Deze documenten vervangen niet de locatiegebonden beoordeling van brandveiligheid, installatie en verzekering. De volledige documenten zijn op verzoek beschikbaar; bij het regelen van vervoer wordt de voor de zending geldige editie gecontroleerd.

## Wat het kost en wat er gesubsidieerd wordt

Een batterij is de duurste component van het systeem. Er is wél subsidie op, maar met strikte voorwaarden. In 2026 geldt voor stationaire batterijen bij laadinfrastructuur (SPRILA):

- **€ 85 per kWh** voor mkb (€ 60 voor grootbedrijf)
- Maximaal **1.000 kWh** gesubsidieerd per laadplek
- C-waarde **≤ 0,5**
- Minimaal **70%** van de ontladen energie moet aantoonbaar naar de laadstations gaan
- Een batterij is alleen subsidiabel **samen met** minimaal één subsidiabel laadstation

Zie [Subsidies](/docs/pandeneigenaren/subsidies) voor de volledige regeling en de bronnen.

## Wanneer heeft u er een nodig?

Een batterij is zinvol als:

- de gewenste laadsnelheid structureel groter is dan de ruimte op uw aansluiting, **en** verzwaring niet op tijd kan
- u uw gebouwpiek wilt afvlakken om binnen het contract te blijven
- u veel zelfopgewekte energie heeft die u anders niet kunt benutten

Een batterij is **niet** zinvol als:

- u alleen wilt laden in de uren dat het gebouw toch niets gebruikt (dan is slim verdelen genoeg)
- de businesscase leunt op het volledige batterijvermogen continu beschikbaar hebben
- er niemand is die de batterij en het EMS samen beheert

## Verder lezen

- [Netcongestie](/docs/energie/netcongestie)
- [Wat doet een EMS?](/docs/energie/ems)
- [Subsidies](/docs/pandeneigenaren/subsidies)
- [Vermogensbeheer en netaansluiting](/docs/pandeneigenaren/vermogensbeheer)
