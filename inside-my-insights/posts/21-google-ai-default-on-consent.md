---
title: "Google’s $1 Billion Lesson: An AI Feature You Can’t Switch Off Is a Product Risk"
seoTitle: "Google’s $1B FTC Settlement: The Cost of Default-On AI"
description: "Google will pay $1 billion and let schools turn off AI in Search. What the FTC case teaches product teams about default-on AI features and consent."
slug: "google-ai-default-on-consent"
order: 21
date: "2026-12-19"
updated: "2026-12-19"
author: "Anamika Nayak"
primaryKeyword: "default-on AI features"
keywords: ["Google FTC settlement Gemini", "COPPA AI chatbot", "AI opt-out product design", "Google Search without AI for schools"]
searchIntent: "Informational, for product managers and founders shipping AI features"
schema: "Article + FAQPage"
related: ["adobe-generative-ai-off-switch", "ai-agent-confirmation-design", "chatgpt-go-india-renewal-fourth-bill"]
heroImageBrief: "Timeline: April 2025 notice change, May 2025 rollout to under-13s, November 2026 'deeply integrated' position, December 2026 settlement and reversal"
supportingImageBrief: "Two architecture sketches: AI fused into Search versus AI as a separable layer with a switch"
---

On December 16, 2026, the US Federal Trade Commission announced that Google will pay $1 billion to settle charges that it turned on its Gemini chatbot by default for children under 13 without their parents’ consent. The FTC calls it the largest penalty ever obtained under the children’s privacy rule known as COPPA. The same day, Google said K-12 schools will be able to choose a version of Search without AI features.

The legal story is about children’s data. The product story is broader. In November, Google told schools that AI and Search were too "deeply integrated" to separate. A month later, a separable version became a court-backed requirement. For anyone building AI features, the lesson is about architecture as much as compliance.

## What did the FTC say Google did wrong?

The FTC says Google made Gemini available by default to under-13 users without clear notice to parents or their consent. According to the FTC’s complaint, Google changed the parental notice at account signup in April 2025, mentioned Gemini only vaguely behind "show more" buttons, and sent existing parents an email that did not say the service would be on by default.

The complaint also says Google released the same Gemini version used for teens to children in May 2025, without added safeguards, and despite employee warnings. These are allegations in a settled case, not court findings. The proposed order was filed as a stipulated order in federal court in California, and the FTC vote to file it was 2 to 0.

## What does the settlement require from Google?

The proposed order requires Google to offer a version of Search without AI chatbot modes for users under 13, give parents and schools a control to switch to that version, provide parental controls to turn Gemini on and off, and delete children’s Gemini data unless parents consent or a school manages deletion. Google may not charge more or retaliate against people who choose the version without AI.

That last clause matters for product teams. It means the "off" path cannot be a degraded or penalised experience. It has to be a real, supported product.

## Why did "deeply integrated" stop being an answer?

"Deeply integrated" stopped being an answer because it described a design choice, not a law of nature. TechCrunch reports that in November Google said turning off AI while keeping Search was not possible. After pushback from schools, parents and politicians, Google announced administrators can choose Search with only web, images, videos, news and books tabs, with similar parental controls to follow over the coming months.

Analysis: when a team fuses a new capability so tightly into a core product that it cannot be removed, it gives away an option it may need later. Regulators, enterprise buyers and school districts increasingly ask for that option. Rebuilding a separation under a deadline costs far more than designing one in.

## How should product teams ship AI features by default?

Product teams can ship AI features responsibly by treating the default as a decision that needs evidence, not a growth lever. Four practices follow from this case:

1. **Design the off switch first.** Build AI as a layer the core product can run without, even if the switch is hidden for most users at launch.
2. **Segment defaults by audience.** Children, regulated industries and enterprise accounts often need opt-in, not opt-out.
3. **Write the notice users actually read.** If the change only appears behind a "show more" link, assume it was not disclosed.
4. **Keep the off path equal.** No higher price, no missing core features, no nagging.

The FTC’s Christopher Mufarrige put the principle plainly: "Parents, not technology companies, get to decide when and how their children interact with powerful new technologies."

## Is this only a problem for big tech?

No. Smaller companies face the same pressure from different directions: enterprise procurement questionnaires, school and healthcare buyers, and new AI transparency rules. The difference is scale. Google can absorb a $1 billion settlement. A startup that cannot answer "can we turn the AI off?" may simply lose the deal. For a parallel example of a company adding an off switch on its own terms, read [how Adobe added a generative AI off switch](/insights/adobe-generative-ai-off-switch).

## FAQ

### How much did Google pay the FTC over Gemini?

Google agreed to pay a record $1 billion to settle FTC charges that it violated the children’s privacy rule by turning Gemini on by default for children under 13. The FTC announced the settlement on December 16, 2026. The proposed order still needs approval by a federal judge.

### Can schools turn off AI in Google Search?

Yes. Google said on December 16, 2026 that K-12 school administrators will be able to choose a version of Google Search without AI features such as AI Overviews, AI Mode and Lens. Similar controls for parents will follow, rolling out over the coming months.

### What is COPPA?

COPPA is the US Children’s Online Privacy Protection Act, enforced through the FTC’s COPPA Rule. It requires online services directed at children under 13, or that knowingly collect their data, to notify parents and obtain verifiable parental consent before collecting personal information or making material changes.

### Should AI features be on by default?

It depends on the audience and the risk. For general adult users, a default-on feature with a clear, equal off switch can be reasonable. For children, regulated sectors and enterprise customers, opt-in is safer. In every case, the product should work fully without the AI layer.

## Sources

- [FTC will require Google to pay record $1 billion to settle charges it violated children’s privacy law](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law), Federal Trade Commission

- [Google will let schools switch off AI in Search after $1B FTC settlement](https://techcrunch.com/2026/12/16/google-will-let-schools-switch-off-ai-in-search-after-1b-ftc-settlement/), TechCrunch
