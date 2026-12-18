---
title: "How Much Does a Data Center Cost Before It Opens?"
seoTitle: "PJM Capacity Auction: What Data Centers Cost Before They Open"
description: "PJM’s monitor says data center demand added $6.27B to the 2028/29 auction. What forecast error costs ratepayers, ahead of December 22 results."
slug: "pjm-capacity-auction-data-centers"
order: 8
date: "2026-12-18"
updated: "2026-12-18"
author: "Anamika Nayak"
primaryKeyword: "PJM capacity auction data centers"
keywords: ["PJM 2029/2030 base residual auction", "data center electricity costs", "capacity market price cap", "data center load forecast"]
searchIntent: "Informational and news, time-sensitive around December 22"
schema: "Article + FAQPage (add dateModified when results are added)"
related: ["ai-cost-per-successful-task", "waymo-empty-miles-deadhead", "mercadolibre-free-shipping-basket-splitting"]
heroImageBrief: "Zone map shaded by forecast data center load, with the $325 cap marked"
supportingImageBrief: "Table graphic: forecast versus realized load by zone, delayed scenarios highlighted"
---

PJM Interconnection, the grid operator serving 13 US states and Washington, DC, buys electricity capacity three years ahead. In its July 2026 auction, its independent market monitor estimated that existing and forecast data center demand added about $6.27 billion (roughly ₹58,300 crore) to capacity revenue for the 2028/29 delivery year.

Much of that demand comes from data centers that are not built yet. Some will arrive late, some will run below plan and some will never connect. The next auction’s results, for 2029/30, are scheduled for December 22, 2026. This post explains what ratepayers are paying for in advance, and why the more useful question concerns forecast error.

## How do data centers affect PJM’s capacity auction?

Data centers affect PJM’s capacity auction by raising the load forecast that sets how much capacity PJM must buy. A higher forecast pushes the auction toward scarcity and higher prices. Monitoring Analytics, PJM’s market monitor, modeled the 2028/29 auction with and without data center load and found about $6.27 billion more in capacity revenue when all data center demand was included.

The 2028/29 auction, held in July 2026, cleared at the price cap of $325 per MW-day (about ₹30,225) across PJM’s footprint and procured 138,318 MW. It still fell 6,831 MW short of the reliability requirement. The auction cost $16.4 billion (about ₹1.53 lakh crore); without the price cap, PJM estimates it would have cost $29.7 billion.

The monitor has estimated that data center growth added more than $23.1 billion to capacity revenues across the three earlier auctions, for 2025/26 through 2027/28. It has also called the uncertainty in data center load forecasts “extreme.”

## What does the market monitor’s estimate leave out?

The market monitor’s $6.27 billion estimate removes all existing and forecast data center load from the auction at once. It answers what the auction would cost without data centers. It does not measure forecast error, meaning the cost of planning for data centers that arrive late, operate below plan or never connect. That second number matters more to ratepayers.

Data centers will keep connecting. Existing load is real, and many announced projects will be built. The open question is how much of the capacity price comes from uncertain projects that ratepayers fund before anyone knows whether they will show up. I call this the **forecast-risk premium**: the part of the capacity bill that would disappear if only uncertain new projects slipped by a year.

Two cautions keep the debate honest. Data centers serve many workloads beyond AI. And capacity-market revenue is different from household electricity bills; how much reaches a bill depends on each utility’s tariffs and timing.

## How sensitive are capacity prices to late data centers?

Capacity price sensitivity to late data centers can be estimated by rerunning the auction with uncommitted data center additions delayed. Freeze each load forecast as it stood at auction time, keep existing load unchanged, then test delays of 10%, 25% and 50% of uncommitted additions using PJM’s published demand curves, transmission constraints and price caps.

The steps:

1.  Freeze each zone’s load forecast as of the auction date.

2.  Reconcile major proposed connections against later utility filings and weather-adjusted peak loads by zone.

3.  Keep existing data center load fixed.

4.  Delay 10%, 25% and 50% of uncommitted additions and recompute clearing prices.

5.  Where bids are confidential, report bounds using the monitor’s own scenarios.

The result is a forecast-versus-realization table by zone that flags the cases where a delay would have changed the price.

The price cap complicates this. When an auction clears at the cap with a shortfall, a modest delay might reduce the shortfall without moving the price at all. If prices stay at the cap under plausible delays, the forecast-risk argument weakens for those years.

## What happens at PJM’s December 22 auction results?

PJM’s 2029/30 Base Residual Auction closed on December 15, 2026, and results are scheduled for December 22, 2026. It is the last auction covered by the current price collar, which sets a ceiling of $325 per MW-day in accredited capacity terms. PJM’s Stu Bresler said after the July auction not to expect conditions to materially change in 2029/30.

When the results land, three numbers will matter: the clearing price against the cap, the shortfall against the reliability requirement, and the data center load in the forecast. *This section will be updated after December 22.*

## What this means for data center developers and utilities

By 2029 to 2031, utilities could ask data center developers for firmer deposits or staged commitments before reserving capacity for them. Developers that can document their power demand and offer flexible operation, such as cutting load during peak hours, could gain earlier access to constrained regions.

The organizations to watch are PJM, Monitoring Analytics, AEP, Dominion Energy, Amazon and Microsoft. For a different way AI infrastructure risk moves between parties, read [who owns the risk when Google sells a TPU](/insights/google-tpu-repurchase-guarantee).

## FAQ

### How much do data centers add to PJM capacity costs?

PJM’s market monitor estimated that existing and forecast data center demand added about $6.27 billion, roughly ₹58,300 crore, to capacity revenue in the 2028/29 auction. Across the three earlier auctions, it estimated data center growth added more than $23.1 billion. Cumulatively, the effect approaches $30 billion.

### When are the PJM 2029/2030 auction results?

PJM’s 2029/2030 Base Residual Auction closed on December 15, 2026, and results are scheduled for December 22, 2026. It is the last auction under the current price collar, which caps prices at $325 per MW-day in accredited capacity terms.

### What was the PJM 2028/2029 capacity price?

PJM’s 2028/2029 Base Residual Auction, announced July 14, 2026, cleared at the price cap of $325 per MW-day across its footprint, 2.5% below the previous auction’s $333.44. It procured 138,318 MW, fell 6,831 MW short of the reliability requirement, and cost $16.4 billion.

### Do data centers raise household electricity bills?

Data centers can raise household bills indirectly by pushing up capacity prices, but capacity-market revenue is not the same as a retail bill. How much reaches households depends on each utility’s tariffs, the share of capacity costs in rates, and timing. Capacity costs are usually passed through with a delay.

### What is a forecast-risk premium in electricity markets?

A forecast-risk premium is the part of a capacity price that comes from planned demand that may arrive late or never connect. For PJM, it would measure how much auction costs fall if only uncertain new data center projects were delayed, with existing load held fixed.

## Sources

- [PJM capacity auction procures 138,318 MW](https://www.pjm.com/-/media/DotCom/about-pjm/newsroom/2026-releases/20260714-pjm-capacity-auction-procures-138318-mw-of-generation-resources.pdf), PJM, July 14, 2026

- [PJM’s 2028/2029 capacity auction falls short of reliability standard](https://www.powermag.com/pjms-2028-2029-capacity-auction-falls-short-of-reliability-standard-for-second-straight-year/), POWER Magazine, on the collar and uncapped cost

- [Data center power demand expected to add billions in costs](https://smnewsnet.com/?p=562516), Southern Maryland News Net, on the monitor’s estimates

- [PJM capacity prices hit price cap with reserve shortfall](https://www.utilitydive.com/news/pjm-capacity-prices-hit-price-cap-reserve-shortfall/825282/), Utility Dive

- [PJM capacity auction easily hits price cap again](https://www.renewableenergyworld.com/?p=80798139906), Renewable Energy World, on the December 15 close
