---
sidebar_position: 1
title: Electric touring — what you need to know
description: Practical guide for drivers going on tour with an electric vehicle. From range to charging management en route.
keywords: [electric touring, driver, range, OBC, charging strategy, fast charger, truck, van]
---

import ArticleVisual from '@site/src/components/ArticleVisual';

# Electric touring — what you need to know

A practical guide for drivers going on tour with an electric vehicle. The core rule is simple: **charge when you are standing still, not when you are driving**.

---

<ArticleVisual topic="chauffeurs/elektrisch-touren" locale="en" />

## The vehicle

### Range determines everything

The range of your vehicle determines whether you can get from A to B without a stop. A few rules of thumb for the Netherlands:

- **Passenger car with a large battery pack** (e.g. 77+ kWh): from Utrecht you can reach virtually every theatre and back on a single charge
- **Delivery van**: with most models this is virtually impossible on a single charge — charging en route is unavoidable
- **Truck**: depending on route and load, but charging at the theatre is crucial

### WLTP range vs. reality

The official WLTP range is based on mixed use and is not a good measure for constant motorway driving.

| Speed | Consumption relative to WLTP | Effective range |
|---|---|---|
| 90 km/h | ~100% | WLTP range achievable |
| 100 km/h | ~110% | ~10% less range |
| 120 km/h | ~150% | ~30% less range |

**Practical example (Kia e-Soul, WLTP 452 km):**
- At 90 km/h: ~450 km achievable
- At 120 km/h: ~300 km in practice
- Rule of thumb at an average of 100 km/h: reckon on ~330 km

Temperature and wind reduce the range further. Always allow a margin.

### The OBC — on board charger

The **OBC (On Board Charger)** is the vehicle's built-in charger. It determines how fast you can charge at an ordinary AC charging point. It is the slowest link in the chain.

| OBC capacity | Time to charge 60 kWh fully |
|---|---|
| 3 kW | ~20 hours |
| 7 kW | ~8.5 hours |
| 11 kW | ~5.5 hours |
| 22 kW | ~2.75 hours |

:::warning
An 11 kW OBC charges at a maximum of 11 kW, even if the charging point can deliver more. The OBC is the limiting factor with AC charging.
:::

Virtually all vehicles covered by a B licence (passenger cars, delivery vans) have a limited OBC — this was already the case with diesel (three-phase power for load-in), but with electric it is all the more relevant.

---

## Chargers

### AC chargers (public posts, home charger)

AC chargers supply alternating current to the vehicle — the OBC converts this to DC for the battery.

- **Capacity:** 3.7–22 kW (depending on the post and the OBC)
- **Locations:** public charging posts on the street, at businesses, in theatres
- **Price:** relatively low — as an indication, reckon on €0,30–€0,50/kWh, strongly dependent on the network and the payment method
- **Drawback:** slow, and more and more posts limit the charging capacity during evening congestion (16:00–22:00) or deliver nothing at all during that time

:::warning Evening peak
In many places the grid is most heavily loaded between roughly 16:00 and 22:00. Some public charging posts then reduce the charging capacity, and at the occasional post charging stops temporarily. So do not blindly assume you will have a full battery in the morning: check the charging session before you go to sleep, or choose a post where you have certainty.
:::

:::note Charging post blockers
At many charging posts, fines now apply if you stay parked after the battery is full. Set a notification in your app.
:::

### DC chargers (fast chargers)

DC chargers convert the current themselves and charge the battery directly — without the OBC. Much faster.

- **Capacity:** 20–350+ kW
- **Price:** considerably higher than AC — public fast chargers are indicatively between €0,50 and €0,90/kWh, depending on the network and whether you pay with a card from a third party
- **Locations for passenger cars/delivery vans:** Fastned, Shell Recharge, Allego, etc.
- **Locations for trucks:** a growing number of truck charging plazas in the Netherlands — find them via [Chargemap](https://chargemap.com) or [IRU’s truck charging map](https://www.iru.org/intelligence/operational/hdv-charging-stations)

:::warning Regular fast chargers are usually not an option for a truck
Most public fast chargers are designed for passenger cars: tight bays, low cable holders and no drive-through possibility. With a truck you often physically cannot get to them, even if it is not formally prohibited. Reckon on dedicated truck charging plazas and check in advance whether you can get there with your combination.
:::

### Bringing your own charger

Bringing your own charger (mobile charging cable or wallbox) is a smart option — you then know for certain that you can charge if a three-phase power point is available.

**Note with three-phase connections:**
- A 32A cable/plug can only handle that capacity at peak, but only **25A continuously** (net ~15 kW continuous charging)
- A 63A cable gives double the capacity (~30 kW continuous)
- Cable length and thickness determine whether you can achieve the full capacity — heavy cables over a large distance lose capacity

Not all loading and unloading areas at theatres have three-phase power nearby. Check this in advance.

---

## Driving behaviour

### Regenerative braking

Most electric vehicles can recover energy when braking (regenerative braking). The motor acts as a dynamo and charges the battery while decelerating.

- You can **no longer coast** — the vehicle brakes as soon as you release the accelerator
- This takes some getting used to, but yields significant range at every exit or reduction in speed
- Your brakes barely wear

**Tip:** Learn to drive with one pedal. At every exit or traffic jam you gain range for free.

---

## Charging strategy en route

The ideal strategy for a touring driver:

```
Home base         → Leave with a full battery
        ↓
Theatre/venue     → Charging during get-in / show / get-out
        ↓
Home base         → Top up at home if needed
```

If the range is not sufficient for the single journey:

- Choose a vehicle with a **high DC charging speed (>100 kW)** — that makes a fast charging stop of 15 minutes possible instead of 45 minutes
- Find fast chargers on the route via [Chargemap](https://chargemap.com), [ABRP](https://abetterrouteplanner.com) or [PlugShare](https://www.plugshare.com)

---

## Trucks: specific points for attention

Additional restrictions apply to trucks:

- **Driving hours legislation:** combining charging with technician work is legally problematic if the driver has to wait at the charger. At theatres that cannot charge, a **dedicated driver** is needed.
- **Regular fast chargers are usually physically unusable** — look for truck charging plazas
- **Charging at the theatre**: not always possible, and not everywhere is there a connection near the loading dock

---

## Conclusions at a glance

- **Charge when you are standing still** — at home and at the theatre. Charging en route adds to your working day.
- **Range > charging speed** if you can charge everywhere on site
- **Charging speed > range** if you cannot avoid intermediate stops en route — then you want >100 kW DC
- **Evening congestion** (16:00–22:00): public posts can deliver surprisingly little
- **Bringing your own charger** is smart — independent of the available infrastructure
- **Fast chargers are expensive** — use them only when really necessary
- **Trucks**: look for charging plazas, not regular fast chargers
- **Truck + no theatre charger** = dedicated driver needed (driving hours legislation)
