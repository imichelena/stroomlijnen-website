---
sidebar_position: 2
title: Locatiegids
description: Wat u aantreft op een Stroomlijnen-laadlocatie — aankomst, apparatuur, aansluiten, veiligheid en het melden van storingen.
keywords: [laadlocatie, CCS2, laadpaal bediening, veiligheid, noodstop, storing melden]
---

import ArticleVisual from '@site/src/components/ArticleVisual';

# Locatiegids

Wat u op een typische Stroomlijnen-locatie aantreft, en hoe u er probleemloos kunt laden.

<ArticleVisual topic="locations/site-guide" locale="nl" />

## Aankomst

Laadplekken zijn te herkennen aan de laders zelf en aan de belijning van het vak. Op locaties met een slagboom of hek regelt de locatiebeheerder de toegang; wij voorzien niet in toegangspassen voor hekken.

Praktisch:

- **Rijd naar het vak en kijk waar de kabel het beste uitkomt.** Bij een doorrijopstelling hoeft u niet achteruit.
- **Let op de hoogte en de ruimte.** Vrachtwagenvakken zijn ruimer, maar niet elke locatie is voor elke combinatie geschikt.
- **Parkeer één voertuig per laadpunt.**

## De laders

| Kenmerk | DC-snellader | Bestaande AC-lader van de klant |
|---|---|---|
| Type | HGL ENC-DCL120B | Locatieafhankelijk |
| Vermogen | 120 kW (1×120 of 2×60), uitbreidbaar tot 180 kW | Zie typeplaatje |
| Connector | 2× CCS Combo 2 | Type 2 |
| Protocol | Directe API naar lokaal bastion | Lokaal OCPP 1.6J |
| Gebruik | Laden in uren, snelle aanvulling | Langdurig stilstaan |

<p><strong>120 kW DC-snellader · Brochure (PDF)</strong><br /><a href="https://docs.stroomlijnen.nl/brochures/Stroomlijnen-120kW-DC-snellader-Brochure-NL.pdf" download="" aria-label="120 kW DC-snellader · Nederlands (PDF)">Nederlands ↓</a> &nbsp;·&nbsp; <a href="https://docs.stroomlijnen.nl/brochures/Stroomlijnen-120kW-DC-snellader-Brochure-EN.pdf" download="" aria-label="120 kW DC-snellader · English (PDF)">English ↓</a></p>

De DC-lader is modulair: valt er een vermogensmodule uit, dan blijven de andere werken. Dat is de reden dat een defect soms niet betekent dat u niet kunt laden, maar dat het langzamer gaat.

## Aansluiten

1. **Parkeer** in het vak.
2. **Open** de laadklep van het voertuig.
3. **Pak** de CCS-connector uit de houder.
4. **Steek** hem in tot u een klik voelt. Niet forceren.
5. **Authenticeer** — bij automatische herkenning: niets doen. Anders: uw pas bij de lezer houden of de QR-code scannen.
6. **Controleer** op het display dat het laden begint en dat het vermogen oploopt.

## Ontkoppelen

1. **Stop** de sessie — houd uw pas bij de lezer, stop via de app of gebruik de stopknop op de lader.
2. **Wacht** tot de lader bevestigt en de connector ontgrendelt.
3. **Verwijder** de connector en hang hem terug in de houder.
4. **Sluit** de laadklep en rijd weg, zodat het vak vrijkomt.

:::caution
De connector vergrendelt zodra de sessie loopt. Trek nooit aan de kabel om te stoppen — stop eerst de sessie.
:::

## Veiligheid

- **Noodstop** — elke lader heeft een noodstop die de stroom direct afschakelt. Gebruik hem bij rook, brand, vonken of een beknelde kabel.
- **Brandbeveiliging** — de laadinstallatie is gekoppeld aan de brandmeldinstallatie van het gebouw, zodat bij een brandmelding de laadstroom wordt afgeschakeld.
- **Geen brandbare spullen** in of bij het laadvak.
- **Beschadigde kabel of connector** — niet gebruiken, melden.
- **Niet roken** in het laadgebied.
- **Bij onweer** — aansluiten kan, maar blijf niet naast de installatie staan.

## Storingen melden

Meld met deze gegevens:

1. **Locatie** en **nummer op de lader**
2. **Tijdstip**
3. **Wat er gebeurde** en de **tekst op het display**
4. **Kenteken** van het voertuig

Melden kan via uw accountmanager of via [stroomlijnen.nl/contact](https://stroomlijnen.nl/contact). Bij spoed (bijvoorbeeld een beknelde kabel of rook) geldt het algemene alarmnummer; gebruik daarna de noodstop.

Wij zien aan onze kant ook of een lader online is en welke fouten er zijn opgetreden, dus een melding met tijdstip is vaak genoeg om het op afstand op te lossen.

## Voorzieningen

Wat er verder op een locatie aanwezig is — toilet, koffie, wachtruimte — verschilt per gebouw en wordt door de locatie beheerd, niet door ons. Er is geen eigen wifinetwerk van Stroomlijnen. Wat wél overal geldt: de laadinstallatie is 24/7 bereikbaar en verlicht voor zover de locatie dat toelaat.

## Verder lezen

- [Laadetiquette](/docs/locations/etiquette)
- [Uw eerste laadsessie](/docs/getting-started/first-session)
- [Probleemoplossing](/docs/plug-and-charge/troubleshooting)
- [Netwerkvereisten](/docs/technical/network-requirements)
