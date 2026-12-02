---
sidebar_position: 3
title: Van beslissing tot eerste laadsessie
description: Het echte traject bij het plaatsen van laadinfrastructuur — wat er gebeurt, in welke volgorde, en waar de tijd in gaat zitten.
keywords: [installatie, traject, doorlooptijd, SPRILA, vergunning, inbedrijfname, productietijd]
---

import ArticleVisual from '@site/src/components/ArticleVisual';

# Van beslissing tot eerste laadsessie

Een laadpunt plaatsen is geen installatie van een paar dagen; het is een traject met een lange levertijd. Reken realistisch op **vier tot zes maanden** van eerste gesprek tot eerste sessie. De productie en het transport van de laadapparatuur bepalen een groot deel van die doorlooptijd.

<ArticleVisual topic="pandeneigenaren/installatie" locale="nl" />

## Het traject

```
1. Intake en data-analyse        1–2 weken
2. Voorstel en overeenkomst      1–3 weken
3. Subsidieaanvraag              vóór de bestelling (verplicht bij > € 25.000)
4. Bestelling en productie       6–8 weken
5. Transport                     ca. 4 weken (zeetransport naar Rotterdam)
6. Installatie en aansluiting    1–3 dagen (door uw installateur)
7. Inbedrijfname en test         1–3 dagen
```

Stappen 3 tot en met 5 lopen deels parallel, maar de productie- en transporttijd blijven bepalend voor de planning.

## 1. Intake en data-analyse

- Gesprek over gebruik: wie laadt, wanneer, hoe vaak, met welke voertuigen
- **Analyse van uw kwartierdata** — wat is uw werkelijke piek, wanneer is er ruimte
- Praktische check: waar komt de lader, is de kabelroute haalbaar, hoe is de toegang

Dit is de stap waar het meeste te winnen (en te verliezen) valt. Zonder uw eigen data is elke configuratie een gok.

## 2. Voorstel en overeenkomst

- Configuratie op basis van de analyse: vermogen, aantal laadpunten, wel of geen batterij
- Doorrekening van de businesscase, met de aannames expliciet vermeld
- Contractvorm: wie exploiteert, wie is eigenaar, wat is de looptijd

## 3. Subsidie

Voor laadinfrastructuur bij bedrijven is er de **SPRILA-regeling**. Twee dingen zijn essentieel:

:::warning Aanvragen vóór de opdracht
Bij een investering boven **€ 25.000** moet de aanvraag zijn ingediend **voordat u de installatie opdraagt**. Tekent u eerder, dan vervalt het recht op subsidie. Dit is geen formaliteit — hier gaat het in de praktijk mis.
:::

Zie [Subsidies](/docs/pandeneigenaren/subsidies) voor bedragen, voorwaarden en de juiste bronlinks.

## 4–5. Bestelling, productie en transport

Onze DC-laders komen van **Hongjiali (HGL)** uit China. Dat is bewust: het is de reden dat een 120 kW-lader betaalbaar is geworden in plaats van een investering die niet in een cultuurbudget past.

- Productietijd: **6–8 weken**
- Zeetransport naar Rotterdam: **circa 25 dagen**
- Daarna: inklaring, transport naar de locatie, ontvangstcontrole

Tijdens productie en transport kan het enkele weken duren voordat een volgende stap zichtbaar is.

## 6. Installatie en aansluiting

:::caution Wie doet wat
De **elektrotechnische installatie** — kabelgoot, groep in de meterkast, aansluiting — gebeurt door **uw eigen installateur**, niet door ons. Dat is een bewuste keuze: uw installateur kent het gebouw, de groepenkast en de veiligheidsvoorschriften. Wij leveren de lader, de configuratie en de inbedrijfname, en stemmen vooraf met uw installateur af wat er nodig is.
:::

Wat er fysiek komt:

| Onderdeel | Toelichting |
|---|---|
| Laadpunt | DC-snellader en/of AC-lader, met connector(en) en display |
| Bekabeling in het gebouw | Van meterkast naar laadpunt — door uw installateur |
| Meetpunten | Voor het EMS: meting van het gebouwverbruik |
| Batterij (optioneel) | Als de analyse uitwijst dat buffering nodig is |

## 7. Inbedrijfname

1. Lader online brengen (lokale verbinding met het bastion en private locatieverbinding met het platform)
2. Configuratie: vermogenslimieten, laadprofielen, energiebeheer
3. Controle van de veiligheidskoppeling met de brandmeldinstallatie
4. Testsessies met een echt voertuig
5. Oplevering: toegang tot het Klantportaal, tarieven vastleggen, gebruikers instrueren

Pas na die test noemen we het "live".

## Wat de doorlooptijd verkort

- **Uw kwartierdata vroeg aanleveren** — de analyse is anders de bottleneck
- **Elektrotechniek vroeg uitzoeken** — als de meterkast moet worden aangepast, komt dat vaak als verrassing
- **Subsidie vroeg starten** — de aanvraag moet voor de opdracht
- **Besluitvorming intern afronden** — tijdige interne afstemming voorkomt vertraging

## Verder lezen

- [Subsidies](/docs/pandeneigenaren/subsidies)
- [Vermogensbeheer](/docs/pandeneigenaren/vermogensbeheer)
- [Een CPO kiezen](/docs/pandeneigenaren/cpo-kiezen)
- [Netwerkvereisten](/docs/technical/network-requirements)
