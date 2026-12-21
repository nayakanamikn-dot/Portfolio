---
title: "Why Adobe Added an Off Switch for Generative AI, Even Though Users Love It"
seoTitle: "Adobe’s Generative AI Off Switch: A Product Case Study"
description: "Generative Fill is a top-five Photoshop feature, yet Adobe now lets users turn generative AI off. What the decision shows about AI product trust and segments."
slug: "adobe-generative-ai-off-switch"
order: 27
date: "2026-12-19"
updated: "2026-12-19"
author: "Anamika Nayak"
primaryKeyword: "Adobe turn off generative AI"
keywords: ["Photoshop disable generative AI", "AI opt-out product strategy", "Content Credentials C2PA", "generative vs non-generative AI features"]
searchIntent: "Informational and case study, for product managers and creative professionals"
schema: "Article + FAQPage"
related: ["google-ai-default-on-consent", "heygen-hyperframes-open-source-video", "ai-app-churn-project-pricing"]
heroImageBrief: "Photoshop preferences panel mock-up with the 'Enable generative AI features' checkbox, greyed-out Generative Fill beside a still-active Select Subject"
supportingImageBrief: "Rollout timeline: Camera Raw earlier in 2026, Photoshop and Lightroom in December, Illustrator and InDesign in January, Premiere and After Effects in spring"
---

On December 16, 2026, Adobe added a setting to Photoshop and Lightroom called "Enable generative AI features." It is on by default. Unticking it turns off tools such as Generative Fill, Generative Expand and Generative Remove, while keeping AI features that do not generate new content, such as Select Subject and Masking.

What makes this a useful case study is the context. Adobe says Generative Fill is one of the five most-used features in Photoshop, and nearly a third of Lightroom users use its generative tools. Adobe is adding an exit to features that are working.

## What does Adobe’s generative AI setting turn off?

The setting turns off features powered by generative AI models in Photoshop 28.1, Lightroom Classic 16.1 and Lightroom 10.1, on desktop and web. Disabled features stay visible but greyed out in Photoshop, and are greyed out or hidden in Lightroom. Users can turn them back on at any time. Adobe Camera Raw already had a similar option earlier in 2026.

The setting has limits that Adobe states openly. It does not remove generative AI metadata already attached to files, and it does not disable generative features in third-party plugins. Adobe says the change "addresses only part of what you’ve asked for."

## Why would Adobe let users turn off popular AI features?

Adobe says users asked for more control over how generative AI fits their workflows, clearer information about which tools use it, and the ability to meet editorial standards and client requirements. That last reason is the commercial one. Many professional creatives work under contracts or newsroom policies that restrict or ban generative AI in delivered work.

Analysis: for these users, an always-available generative button is a risk, not a feature. One accidental click can put content they cannot deliver into a file. An off switch keeps them inside Photoshop instead of pushing them toward tools with no AI at all. The switch protects retention in the segment most likely to leave over AI.

## Why separating generative from non-generative AI matters

Separating generative from non-generative AI matters because users do not object to "AI" in general. They object to content that was not made by them, or to provenance they cannot explain to a client. Selecting a subject or masking a sky changes how an image is edited. Generative Fill adds pixels that did not exist.

Drawing that line forced Adobe into a taxonomy problem, which is why its roadmap includes more consistent feature naming. Product teams building AI into existing tools face the same question: users need to know which features create, and which only assist.

## How does Content Credentials fit in?

Adobe automatically attaches C2PA metadata, also called Content Credentials, to content created or modified with its generative tools. Adobe notes that platforms such as social networks and search engines, not Adobe, decide whether to show AI labels. The off switch and the metadata work as a pair: one prevents generative edits, the other records them when they happen.

## What can product teams learn from Adobe’s off switch?

Product teams can take four lessons from this decision:

- **Find the segment that cannot use AI.** Regulated, contractual or editorial users often churn quietly over AI features.
- **Make the off state useful.** Adobe kept non-generative AI working, so turning off generation does not mean losing productivity tools.
- **Ship controls in stages, and say so.** Adobe published a schedule: Illustrator and InDesign in January, Premiere and After Effects in spring, then admin controls for enterprises.
- **Be precise about limits.** Saying what the setting does not do builds more trust than overselling it.

Compare this with Google, which [reversed its position on AI in Search for schools](/insights/google-ai-default-on-consent) only after a $1 billion settlement. Adobe chose its off switch. Google was required to build one.

## FAQ

### How do I turn off generative AI in Photoshop?

In Photoshop 28.1 or later, open Preferences and untick "Enable generative AI features." This disables generative tools such as Generative Fill and Generative Expand while keeping non-generative tools such as Select Subject. You can turn it back on at any time.

### Does turning off generative AI in Photoshop remove AI metadata?

No. Adobe says the setting does not remove generative AI metadata already attached to files or imported content, and it does not disable generative features in third-party plugins.

### Which Adobe apps will get the generative AI off switch?

Photoshop and Lightroom have it as of December 16, 2026. Adobe says Illustrator and InDesign follow in January, Premiere and After Effects in spring, plus web and mobile versions and admin controls for enterprises.

### What are Content Credentials?

Content Credentials are metadata based on the open C2PA standard that record how a piece of content was made or edited. Adobe attaches them automatically when its generative AI tools are used, so platforms can show whether AI was involved.

## Sources

- [Expanding choice, control and transparency over generative AI across Creative Cloud](https://blog.adobe.com/en/publish/2026/12/16/expanding-choice-control-transparency-over-generative-ai-across-creative-cloud), Adobe Blog

- [Adobe lets users disable generative AI in Photoshop and Lightroom](https://www.macrumors.com/2026/12/16/adobe-disable-generative-ai/), MacRumors
