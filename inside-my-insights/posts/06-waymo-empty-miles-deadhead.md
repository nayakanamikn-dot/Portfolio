---
title: "Waymo’s Empty Miles May Be Buying Shorter Waits"
seoTitle: "Waymo Empty Miles: Why Half Its Driving Has No Rider"
description: "49% of Waymo’s September miles in California carried no passenger. What CPUC data says about deadhead miles, and whether they buy shorter waits."
slug: "waymo-empty-miles-deadhead"
order: 6
date: "2026-12-18"
updated: "2026-12-18"
author: "Anamika Nayak"
primaryKeyword: "Waymo empty miles"
keywords: ["Waymo deadhead miles", "robotaxi deadheading", "Waymo CPUC data Q3 2026", "Waymo rides California"]
searchIntent: "Informational, news-adjacent"
schema: "Article + FAQPage"
related: ["pjm-capacity-auction-data-centers", "google-tpu-repurchase-guarantee", "ai-shopping-conversion-incrementality"]
heroImageBrief: "Stacked bar of one average trip: 3.05 pre-assignment miles, 1.18 pickup miles, then the paid ride"
supportingImageBrief: "Line of empty-mile share by quarter: 41.1% in Q2 to 47.9% in Q3 2026"
---

In September 2026, Waymo’s robotaxis drove about 13.1 million miles in California. Roughly 6.46 million of those miles, 49%, carried no passenger. That works out to around 215,000 empty miles a day.

The usual reading is waste. The CPUC data supports a more precise one. Most of Waymo’s empty driving happens before any rider books a trip, which means the cars are being placed where demand is expected. Whether those miles are worth it depends on how many extra rides they win.

## How many Waymo miles are driven without passengers?

In September 2026, about 49% of Waymo’s California miles were driven without a passenger: roughly 6.46 million of 13.1 million, according to SFGATE’s reading of its California Public Utilities Commission filing. Across the third quarter, the empty share was 47.9%, up from 41.1% in the second quarter. Waymo completed 1,528,823 California rides in September, a monthly record.

The quarter shows a mismatch. Waymo drove 33.3 million California miles in Q3, 18% more than in Q2, while rides slipped 3% to 4,083,283. More driving and fewer trips in the same quarter is the pattern that raised questions.

## What are deadhead miles in robotaxis?

Deadhead miles are miles a robotaxi drives without a paying passenger. California’s CPUC requires operators to split miles into three periods: Period 1, driving with no trip assigned; Period 2, driving to pick up an assigned rider; and Period 3, driving with a passenger on board. Periods 1 and 2 together make up deadhead mileage.

The split matters because the two kinds of empty driving have different causes. Period 2 is the unavoidable trip to the rider. Period 1 covers everything else: repositioning toward expected demand, returning to depots for charging and cleaning, and driving in new territory.

## Why do Waymo cars drive empty before a ride is booked?

Most of Waymo’s empty driving happens before a ride is assigned. Of September’s 6.46 million passengerless miles, about 4.66 million came before assignment and 1.80 million on the way to a pickup. That puts roughly 72% of empty mileage in Period 1, about 3.05 pre-assignment miles and 1.18 pickup miles for every completed trip, using rounded inputs.

Pre-assignment miles can do useful work. A car parked near a busy neighbourhood at 6 p.m. shortens the wait for the next rider, and shorter waits win trips from Uber and Lyft. Some Period 1 miles are overhead, such as depot runs, charging trips and expansion into new service areas. A single fleetwide empty-mile percentage blends all of these choices together.

Independent research gives context. A 2026 preprint analysing Waymo’s CPUC filings found its deadhead share fell from 53% to 41.9% between January 2025 and June 2026, and that it still exceeded human-driven ride-hailing by more than 50%. Q3 2026 reversed part of that improvement.

## How many extra rides must an empty mile pay for?

An empty positioning mile pays for itself when the extra rides it wins cover its cost. The break-even rule is simple: divide the added cost of positioning miles by the contribution from each extra ride. I call this **break-even demand per positioning mile**. If positioning adds 3 miles per trip and waits fall enough to add more rides than that cost, the empty miles are an investment in availability.

Waymo does not disclose its cost per mile, so any estimate needs scenarios. Run the calculation at several assumed costs per mile and report the extra demand each one requires. That turns a vague debate about waste into a number an analyst can check against observed ride growth.

## How to test whether empty miles buy shorter waits

Testing whether Waymo’s empty miles buy shorter waits means linking mileage to service quality in specific places. Recreate monthly miles per trip from the CPUC deployment files. Then pair each service-area expansion with a fixed sample of origin, destination and hour combinations, and record quoted waits and prices before and after, using unchanged areas as comparisons.

The service explanation weakens if extra positioning coincides with flat waits and flat trips per vehicle. State totals cannot show neighbourhood effects, so where geography is redacted, report wait-time evidence separately. Waymo’s next California report, covering October to December, is due at the CPUC on February 1, 2027.

## What this means for robotaxi economics

In a new city, the most valuable asset may be a dense network of depots and repeat riders, because both cut empty miles per trip. If availability gains fade quickly, partnerships with ride-hailing marketplaces such as Uber and Lyft could become more attractive than adding vehicles, since those platforms already aggregate demand.

The companies to watch are Waymo, Zoox, Uber, Lyft and Tesla. For another case where a volume metric hides the economics underneath, read [how MercadoLibre’s free shipping changed basket sizes](/insights/mercadolibre-free-shipping-basket-splitting).

## FAQ

### What percentage of Waymo miles are empty?

About 49% of Waymo’s California miles in September 2026 were driven without a passenger, roughly 6.46 million of 13.1 million miles, according to SFGATE’s reading of CPUC data. For the full third quarter of 2026 the empty share was 47.9%, up from 41.1% in the second quarter.

### What are robotaxi deadhead miles?

Robotaxi deadhead miles are miles driven with no paying passenger. California’s CPUC splits them into Period 1, driving with no trip assigned, and Period 2, driving to pick up an assigned rider. Period 3 is driving with a passenger on board. Deadhead miles include repositioning, depot trips and pickups.

### Why do Waymo cars drive around empty?

Waymo cars drive empty to reach riders, to reposition toward expected demand, to return to depots for charging and cleaning, and to operate in new service areas. In September 2026, about 72% of empty miles came before a ride was assigned, so most empty driving is positioning and overhead rather than pickups.

### Do robotaxis drive more empty miles than Uber drivers?

A 2026 preprint analysing CPUC filings found Waymo’s deadhead share fell from 53% to 41.9% between January 2025 and June 2026, yet still exceeded human-driven ride-hailing by more than 50%. The empty share then rose to 47.9% in Q3 2026, according to CPUC data.

### When does Waymo report its next California data?

Waymo’s next California quarterly report to the CPUC, covering October to December 2026, is due on February 1, 2027. The CPUC publishes these autonomous vehicle quarterly reports on its AV Program Quarterly Reporting page, with miles split by period and completed trips.

## Sources

- [CPUC AV Program Quarterly Reporting](https://webproda.cpuc.ca.gov/regulatory-services/licensing/transportation-licensing-and-analysis-branch/autonomous-vehicle-programs/quarterly-reporting), California Public Utilities Commission

- [Waymo robotaxis drove about 49% of September miles without a passenger](https://letsdatascience.com/news/waymo-robotaxis-drove-about-49-of-september-miles-without-a-1306966d), Let’s Data Science, summarizing SFGATE

- [6.46 million empty miles in one month](https://www.autonocion.com/us/6-46-million-empty-miles-driverless-taxis-california-one-month/), Autonoción, on Q3 miles, rides and the February 1 report

- [Waymo tops 1.5M California rides a month](https://fourweekmba.com/ai-waymo-tops-1-5m-california-rides-a-month-40x-in-3-years/), FourWeekMBA, on the 47.9% quarterly share

- [Millions of trips, “Waymo” empty miles](https://findingspress.org/article/161870-millions-of-trips-waymo-empty-miles-california-s-first-thousand-days-of-commercial-robotaxi-service), *Findings*, May 2026, on per-trip deadhead trends

- [Waymo deployment and deadhead analysis](https://www.researchsquare.com/article/rs-11092430), Research Square preprint, 2026
