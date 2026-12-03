---
sidebar_position: 2
title: Wat doet een EMS?
description: Hoe een energiebeheersysteem het vermogen op een locatie meet, begroot en verdeelt over laden en gebouw — en wat u daarvan merkt.
keywords: [EMS, energiebeheersysteem, slim laden, loadmanagement, power budget, vermogensverdeling]
---

import { ControlArchitecture } from '@site/src/components/EnergyVisuals';

# Wat doet een EMS?

Een **EMS (energiebeheersysteem)** is de laag tussen uw meter en uw laadpunten. Het meet continu wat het gebouw verbruikt, berekent hoeveel vermogen er nog beschikbaar is en verdeelt dat over de voertuigen die staan te laden.

Het EMS stemt het laden af op het vermogen dat op dat moment beschikbaar is.

<p><strong>EMS v6.2 · Brochure (PDF)</strong><br /><a href="https://docs.stroomlijnen.nl/brochures/Stroomlijnen-EMS-v6.2-Brochure-NL.pdf" download="" aria-label="EMS v6.2 · Nederlands (PDF)">Nederlands ↓</a> &nbsp;·&nbsp; <a href="https://docs.stroomlijnen.nl/brochures/Stroomlijnen-EMS-v6.2-Brochure-EN.pdf" download="" aria-label="EMS v6.2 · English (PDF)">English ↓</a></p>

## Eerst het overzicht

De regelaar verdeelt het laadbudget. Het elektrische vermogen loopt door de kabels en de verdeler, niet door de software.

<ControlArchitecture locale="nl" />

## De kern: één budget, continu gemeten

Vereenvoudigd komt de beschikbare ruimte voor laden neer op:

```
ruimte = plafond − gemeten afname + wat de batterij kan bijdragen
```

Een paar eigenschappen die daarbij belangrijk zijn:

- **Per fase, niet alleen totaal.** Elke fase van uw aansluiting heeft een eigen zekering. Ook als het totale vermogen binnen de grens blijft, kan één fase overbelast raken. Daarom is de **krapste fase** bepalend.
- **Actuele metingen.** Het laadvermogen wordt afgestemd op het gemeten verbruik en de ingestelde locatiegrenzen, niet alleen op wat het gebouw meestal verbruikt.
- **Meebewegen met de vraag.** Als het gebouw meer vermogen nodig heeft, kan er minder overblijven voor laden. Zodra er weer ruimte is, kan het laadvermogen toenemen.
- **Gezamenlijke afstemming.** Laden, opwek en opslag worden in samenhang bekeken, zodat de beschikbare ruimte past bij het gebruik van de locatie.

## Toelaten versus begrenzen

Dit onderscheid verklaart de meeste verwarring bij gebruikers:

| | **Toelating** (bij inpluggen) | **Begrenzen** (doorlopend) |
|---|---|---|
| Wanneer | Als de sessie begint | Doorlopend tijdens het laden |
| Vraag | Kan deze sessie überhaupt worden bediend? | Hoeveel vermogen mag er nu naartoe? |
| Bij te weinig ruimte | De sessie start niet | De sessie gaat langzamer, maar stopt niet |

Een sessie die is toegelaten wordt **niet** halverwege afgekapt omdat het gebouw druk wordt. Het vermogen gaat omlaag en de verwachte eindtijd schuift op. Dat is bewust: een chauffeur die om 15:00 begint en om 23:00 weg moet, heeft meer aan een sessie die langzamer loopt dan aan een sessie die om 20:00 stopt.

## Eerlijk traag

Als het laden langzamer gaat dan u verwacht, is dat meestal geen storing. De volgorde van oorzaken is:

1. **De accu is koud of al bijna vol** — boven ongeveer 80% loopt de laadsnelheid bij elk voertuig terug.
2. **Het voertuig beperkt zelf** — veel trucks hebben een maximum dat lager is dan wat de lader kan leveren.
3. **De locatie heeft op dat moment weinig ruimte** — het gebouw gebruikt het vermogen (airco, keuken, voorstelling) en het laden krijgt de rest.
4. **Er laden meer voertuigen tegelijk** — het beschikbare vermogen wordt verdeeld.

Punten 3 en 4 hangen samen met de vermogensverdeling op locatie. Ook dan werkt het systeem zoals bedoeld. Wat u wél mag verwachten is dat u het kunt zien: in het Klantportaal staat per sessie wat het vermogen was en waarom het werd begrensd.

:::note Wat we niet doen
We laten een sessie niet stilvallen zonder dat u het weet. Als het vermogen omlaag moet, schuift de verwachte eindtijd op en blijft de sessie lopen. Stoppen doen we alleen als het echt niet anders kan (bijvoorbeeld bij een noodstop of een storing).
:::

## Als er iets mis is met de meting

Betrouwbare metingen zijn nodig om het beschikbare laadvermogen te bepalen. Bij een storing kan het laden daarom worden beperkt of onderbroken. Wat u als gebruiker merkt, hangt af van de installatie en de aard van de storing.

| Situatie | Wat het systeem doet |
|---|---|
| Metingen ontbreken of zijn onbetrouwbaar | Het beschikbare laadvermogen kan worden beperkt. Volg de melding op de lader of in het portaal. |
| Een storing blijft aanhouden | Laat de installatie controleren en meld de storing via de afgesproken servicekanalen. Laden of het starten van nieuwe sessies kan beperkt zijn. |
| De internetverbinding valt weg | De lokale regeling kan blijven werken. Portaalgegevens worden mogelijk later bijgewerkt; of een nieuwe sessie offline kan starten, hangt af van de afspraken en configuratie op de locatie. |

Bij de ingebruikname worden het gedrag bij storingen en de mogelijkheden voor offline laden voor uw locatie afgestemd.

## Wat u ervan merkt

- **Bescherming van de aansluiting** — het laadvermogen wordt afgestemd op het gemeten verbruik en de locatiegrenzen
- **Eerlijke verwachtingen** — een lagere laadsnelheid met een kloppende eindtijd in plaats van een stille stop
- **Bewijs achteraf** — per sessie is te herleiden waarom er werd begrensd
- **Lokale regeling** — de regeling draait op locatie; de mogelijkheden om zonder internet te laden worden per installatie afgesproken

## EMS en de GACS-verplichting

**Energiemanagement gaat over de prestaties van het gebouw, niet alleen over laden.** Een gebouwautomatiserings- en controlesysteem (GACS) leest de klimaat- en energie-installaties van een gebouw uit en stuurt deze aan. RVO noemt de samenwerking met batterijopslag, zonnepanelen en laadpalen expliciet als vereiste functie.

Het Stroomlijnen EMS coördineert de elektrische energiestromen en het beschikbare laadvermogen op locatie, rekening houdend met aangesloten opwek en batterijopslag. Dit sluit aan bij de energiecoördinatiefuncties van een GACS. **Daarmee staat niet automatisch vast dat het hele gebouw aan de GACS-eisen voldoet.** De aangesloten apparatuur, daadwerkelijk gebruikte functies en koppeling met verwarming, koeling en andere gebouwsystemen moeten per gebouw worden beoordeeld.

### Wanneer geldt de verplichting?

Volgens de [GACS-uitleg van RVO](https://www.rvo.nl/onderwerpen/wetten-en-regels-gebouwen/epbd-iii/systeemeisen-technische-bouwsystemen/gacs):

- Sinds **1 januari 2026** moeten utiliteitsgebouwen die onder de regeling vallen en verwarmings- en/of airconditioningssystemen van **meer dan 290 kW** hebben, beschikken over een GACS.
- Vanaf **1 januari 2030** wordt de grens **meer dan 70 kW**.
- Deze grenzen gaan over het relevante verwarmings- of koelvermogen, niet over laadvermogen, batterijcapaciteit of de elektrische netaansluiting. Gebruiksfunctie, systeemgrenzen en uitzonderingen zijn van belang; raadpleeg de voorwaarden van RVO.

### Wat moet aantoonbaar zijn?

RVO noemt permanente controle, registratie, analyse en bijsturing van energiegebruik; toetsing van de energie-efficiëntie van het gebouw en opsporing van rendementsverliezen met informatie over verbeteringen voor de beheerder; communicatie met aangesloten technische bouwsystemen; en samenwerking met andere energiegerelateerde apparatuur.

Een GACS mag bestaan uit onderdelen van verschillende leveranciers. Een EMS kan dus een onderdeel zijn, maar vervangt niet automatisch alle vereiste gebouwautomatiseringsfuncties. RVO geeft ook aan dat extra investering bij een bestaand EMS mogelijk niet nodig is **als de functies aan de eisen voldoen en daadwerkelijk worden gebruikt**.

Voor bestaande gebouwen noemt RVO minimaal **klasse C**, met **klasse B voor de technische beheer- en analysefuncties van hoofdstuk 7**, volgens NEN-EN-ISO 52120-1. Voor nieuwe utiliteitsgebouwen gelden volgens deze uitleg sinds **29 mei 2026** **klasse B** en **klasse A voor hoofdstuk 7**. Dit zijn eisen aan de gebouwsystemen, **geen toegekende classificaties van ons EMS**.

Gebruik de checklist van RVO met een technisch deskundige beoordelaar, leg de resultaten vast en breng ontbrekende functies in kaart. Wij stellen niet dat alleen het installeren van ons EMS aan de GACS-verplichting voldoet.

**Officiële bron:** [RVO — Gebouwautomatiserings- en controlesysteem (GACS)](https://www.rvo.nl/onderwerpen/wetten-en-regels-gebouwen/epbd-iii/systeemeisen-technische-bouwsystemen/gacs).

## Verder lezen

- [Netcongestie](/docs/energie/netcongestie)
- [Batterijopslag als buffer](/docs/energie/ess)
- [Energiebudgetten en reserveringen](/docs/energie/energiebudget)
- [Vermogensbeheer en netaansluiting](/docs/pandeneigenaren/vermogensbeheer)
