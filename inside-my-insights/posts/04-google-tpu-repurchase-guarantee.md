---
title: "When Google Sells an AI Chip, Who Owns the Risk?"
seoTitle: "Google TPU Buyback Guarantees: Who Owns the AI Chip Risk?"
description: "Alphabet’s 10-Q shows up to $6.6B in TPU repurchase guarantees. What the clause means for buyers, financing and the custom AI chip market."
slug: "google-tpu-repurchase-guarantee"
order: 4
date: "2026-12-18"
updated: "2026-12-18"
author: "Anamika Nayak"
primaryKeyword: "Google TPU repurchase guarantee"
keywords: ["Alphabet 10-Q TPU", "Google sells TPUs", "Google Cloud revenue Q3 2026", "AI chip resale value", "residual value guarantee"]
searchIntent: "Informational, for investors and infrastructure buyers"
schema: "Article + FAQPage"
related: ["ai-cost-per-successful-task", "salesforce-agentic-work-units-growth", "waymo-empty-miles-deadhead"]
heroImageBrief: "Cash-flow diagram: sale, assignment, possible return, with undisclosed terms greyed out"
supportingImageBrief: "Bar pair: $6.6B guarantee ceiling against $13.3B inventory"
---

Google Cloud revenue grew 103% year over year to $30.7 billion (about ₹2.86 lakh crore) in the third quarter of 2026. Tucked into Alphabet’s quarterly filing is a detail that headline growth cannot explain: when Google sells certain Tensor Processing Unit (TPU) systems, it can be obliged to buy them back at preset prices. The ceiling on those obligations was $6.6 billion (about ₹61,400 crore) at September 30.

That clause shifts part of the risk of owning AI hardware from the buyer back to Google. This post explains what the filing says, why a buyer would value that protection, and how it could change competition in custom AI chips.

## What did Alphabet disclose about TPU repurchase guarantees?

Alphabet’s Q3 2026 Form 10-Q describes multi-year terms on certain Tensor Processing Unit systems that can require Google to repurchase previously sold hardware at set prices. The maximum potential future payments under these guarantees were $6.6 billion at September 30, 2026. Alphabet judged the guarantees’ fair value immaterial and said the discount built into the terms made exercise uneconomic.

Two other numbers from the filing frame the scale. Alphabet’s inventory rose from $2.4 billion at December 31, 2025 to $13.3 billion at September 30, 2026, so the guarantee ceiling equals about half of inventory. Management also said it expects TPU system sales to ramp in 2027.

The $6.6 billion is a ceiling, not a forecast. It tells you the most Google could have to pay if every guarantee were exercised at once. It does not tell you how much TPU revenue Google has booked, and it should not be read as an expected loss.

## Why would a buyer want Google to guarantee a buyback?

A buyer wants a TPU buyback guarantee because it puts a floor under the hardware’s resale value, and a floor makes the purchase easier to finance. AI accelerators lose value quickly and unpredictably as newer generations arrive. A lender will advance more against equipment with a contractual exit price, so the guarantee can lower the buyer’s financing cost even if nobody ever exercises it.

This is why Alphabet’s view that exercise looks uneconomic today does not settle the question. An insurance policy can be valuable to the person holding it while it is unlikely to pay out. For a neocloud or AI lab borrowing to fill a data hall, the guarantee may matter more at the loan committee than on the day the chips are retired.

## Who carries the risk after a TPU sale?

After a guaranteed TPU sale, risk is split. Google can recognize hardware revenue when control transfers to the buyer, but it keeps exposure to a fall in resale value up to the guaranteed price. The buyer keeps operating risk and most of the depreciation. Headline cloud growth shows the revenue side of this trade and hides the contingent liability side.

Follow the cash in three stages:

1.  **Sale.** The buyer pays Google; Google books revenue on transfer of control.

2.  **Assignment.** Some systems may be assigned onward, for example to a financing partner. Guarantees on assigned systems need separate tracking from ordinary rights of return.

3.  **Possible return.** If market prices fall below the guaranteed price, the holder can sell the system back to Google at that price, and Google absorbs the gap.

The terms of each stage are not fully disclosed. Any chart of these flows should mark undisclosed terms explicitly.

## How could buyback guarantees change the AI chip market?

Buyback guarantees could extend custom silicon competition from chip performance into financing and secondary markets. A provider that can redeploy returned hardware inside its own cloud loses little when it takes a chip back. I call this a **residual-value moat**: the ability to offer a resale floor cheaply because you are also the best buyer of used equipment.

A standalone chip supplier without its own cloud would find such terms expensive to match. That puts NVIDIA and Broadcom in a different position from Alphabet, Amazon Web Services or Oracle, which can absorb returned systems into rented capacity. By 2029 to 2031, the contract terms around a chip may matter as much as its benchmark scores.

## How to test whether the guarantees matter

The guarantees matter if buyers get better financing or adoption terms with them than without. A test would build a quarterly table of Alphabet’s product revenue disclosures, inventory, return allowances, guarantees and any exercises; interview infrastructure buyers about financing quotes with and without protection; and stress-test resale proceeds and redeployment costs across a range of hypothetical buyback prices.

The case weakens if buyers receive equivalent financing without protection, or if realistic resale prices never fall below the contractual floor. Present any stress scenario as a scenario, never as a loss forecast.

For another AI infrastructure cost that lands on someone other than the builder, read [how data center forecasts move PJM’s capacity auction](/insights/pjm-capacity-auction-data-centers).

## FAQ

### Does Google sell TPUs to other companies?

Yes. Alphabet’s Q3 2026 Form 10-Q describes sales of certain Tensor Processing Unit systems under multi-year terms, and management said it expects TPU system sales to ramp in 2027. Some of these sales include guarantees that can require Google to repurchase the hardware at preset prices.

### What is Google’s $6.6 billion TPU guarantee?

The $6.6 billion figure, about ₹61,400 crore, is the maximum potential future payment Google could owe under guarantees to repurchase previously sold TPU hardware, as of September 30, 2026. It is a ceiling. Alphabet said the guarantees’ fair value was immaterial and that exercise looked uneconomic.

### Is Google likely to pay out on TPU buybacks?

Alphabet judged exercise of its TPU repurchase guarantees uneconomic at September 30, 2026, because of the discount built into the terms, and valued them as immaterial. A payout becomes likely only if resale prices for the systems fall below the guaranteed prices, which depends on how fast newer chips erode the value of older ones.

### How fast did Google Cloud grow in Q3 2026?

Google Cloud revenue grew 103% year over year to $30.7 billion, about ₹2.86 lakh crore, in the quarter ended September 30, 2026. Cloud operating income was $11.1 billion against $3.6 billion a year earlier. Alphabet’s total revenue rose 25% to $127.6 billion.

### What is a residual value guarantee on hardware?

A residual value guarantee is a promise by the seller to buy equipment back, or cover a shortfall, if its market value falls below an agreed price. It protects the buyer and any lender against rapid depreciation. For AI chips, which lose value as new generations launch, it can make purchases easier to finance.

## Sources

- [Alphabet Form 10-Q, Q3 2026](https://s206.q4cdn.com/479360582/files/doc_financials/2026/q3/GOOG-10-Q-Q3-2026.pdf), Note 10 on guarantees

- [Google could owe up to $6.6B to buy back TPUs it has sold](https://fourweekmba.com/ai-google-could-owe-up-to-6-6b-to-buy-back-tpus-it-has-sold/), FourWeekMBA, on inventory figures

- [Alphabet filing shows computing and data centre commitments above $1tn](https://letsdatascience.com/news/alphabet-filing-shows-computing-and-data-centre-commitments-56513fbc), Let’s Data Science, on Q3 results
