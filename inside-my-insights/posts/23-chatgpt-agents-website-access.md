---
title: "Fewer Websites Block ChatGPT Agents Now. Is Your Product Ready for Visitors That Aren’t People?"
seoTitle: "ChatGPT Agents on Your Website: What Product Teams Decide"
description: "OpenAI says blocking of its ChatGPT agents fell by more than half on top sites. What verified agent traffic means for funnels, checkout and product teams."
slug: "chatgpt-agents-website-access"
order: 23
date: "2026-12-19"
updated: "2026-12-19"
author: "Anamika Nayak"
primaryKeyword: "AI agents website access"
keywords: ["ChatGPT agent blocking", "Web Bot Auth", "agentic commerce checkout", "allow AI agents on website"]
searchIntent: "Informational and decision support, for product managers and ecommerce teams"
schema: "Article + FAQPage"
related: ["ai-agent-confirmation-design", "ai-shopping-conversion-incrementality", "google-ai-default-on-consent"]
heroImageBrief: "A product page seen two ways: the human view, and the agent view as structured fields and actions"
supportingImageBrief: "Decision tree: verify signature, then allow browse, allow cart, require human approval at checkout"
---

OpenAI says that in a few weeks in November 2026, the rate at which the top 1,000 websites block its ChatGPT agents fell by "more than half". Glen Coates, OpenAI’s head of app platform, told Bloomberg that a decade of bot-blocking infrastructure is "holding back" legitimate agent activity. OpenAI did not publish the starting or ending rates, so the size of the shift is unknown.

What is clearer is the direction. Agents that browse, compare and check out for a user are starting to reach real websites. Whether to let them in looks like a security setting. It is really a product decision, because it changes who your funnel is designed for.

## Why do websites block AI agents?

Websites block AI agents mainly to stop scraping of copyrighted content and to protect customer data, according to reporting by The Next Web. Some large retailers go further. Amazon, eBay and United Airlines have blanket bans on third-party AI agents, per Bloomberg. Cloudflare began blocking agent bots by default on ad-supported pages of new sites in September.

The problem for agents is that most blocking tools cannot tell a scraper from an assistant acting for a paying customer. Both look like automated traffic.

## How do ChatGPT agents identify themselves to websites?

ChatGPT’s cloud browser signs its requests using Web Bot Auth and the HTTP Message Signatures standard (RFC 9421), according to OpenAI’s guide for site owners. Signed requests carry a Signature-Agent header set to chatgpt.com, and the public verification keys are published under chatgpt.com/.well-known. Cloudflare, Akamai, HUMAN and Vercel verify these signatures automatically.

OpenAI’s guide recommends allowlisting verified agent traffic, keeping other security controls, and reviewing how broad any exception is, because an exception "can apply site-wide." It says site owners currently have no feature to control which actions users take through the agent, and that OpenAI requires "human review before any consequential action."

## What changes in the funnel when an agent is the visitor?

When an agent is the visitor, the funnel loses the parts built for human attention. Banners, urgency timers and carefully placed upsells are not read the way a person reads them. What matters is whether the agent can find accurate price, stock, delivery and return details, and complete the steps without breaking.

Analysis: three product consequences follow.

- **Product data becomes the storefront.** Missing or inconsistent specs make an agent skip you or ask the user to check manually.
- **Attribution needs a new segment.** Agent-assisted sessions should be measured separately, or conversion rates will mix two very different visitors. For the attribution problem in more detail, read [whether AI shoppers really convert better](/insights/ai-shopping-conversion-incrementality).
- **Checkout needs proof of consent.** OpenAI is in talks with Shopify about checkout approvals that would "attest that the user gave their explicit consent", according to TNW. Expect payment providers and platforms to standardise this.

## Should you allow AI agents on your website?

Whether to allow AI agents depends on what you sell and how you make money. A retailer or booking site that earns on completed transactions has a strong case to allow verified agents, because blocked agents send users elsewhere. OpenAI’s own guide warns that sites that block access "may lose users who turn to other sources." A publisher that earns from ad impressions has the opposite incentive, since an agent reading on a user’s behalf does not see ads.

A middle path is staged access: allow verified agents to browse and build a cart, and require a fresh human approval at payment. Walmart, per Bloomberg, takes a version of this by giving agents their own spending limits.

## What should product teams test first?

Product teams can start with a small, measurable trial rather than a site-wide switch:

1. Verify signed agent traffic through your CDN and log it as its own segment.
2. Run the top five user journeys through an agent and record where it fails.
3. Fix data gaps on the pages where agents give up.
4. Compare completed orders, returns and support tickets for agent-assisted versus direct sessions over a fixed window.

McKinsey estimates AI shopping agents could drive $1 trillion of US economic activity by 2030, according to Bloomberg. Treat that as a forecast. The trial above tells you what agents are worth to your product today.

## FAQ

### Are websites blocking ChatGPT agents?

Many still do, but fewer than before. OpenAI says blocking of its ChatGPT agents across the top 1,000 websites fell by more than half over a few weeks in November 2026, though it did not disclose the actual rates. Amazon, eBay and United Airlines still ban third-party agents.

### What is Web Bot Auth?

Web Bot Auth is a way for automated agents to prove who they are by cryptographically signing their web requests, using the HTTP Message Signatures standard (RFC 9421). Websites verify the signature with a published public key, so they can tell a verified agent from an unknown bot.

### How do I let ChatGPT agents access my site?

OpenAI’s site-owner guide says to verify ChatGPT’s signed requests and then allowlist them. Cloudflare, Akamai, HUMAN and Vercel verify signatures automatically; other providers must check the Signature-Agent header and signature manually. Keep other security controls in place.

### Can AI agents make purchases on my website?

Yes, if your site lets them through. OpenAI says it requires human review before any consequential action, such as a purchase, and is discussing consent attestations for checkout with Shopify. Site owners currently cannot restrict which actions ChatGPT agents take.

## Sources

- [OpenAI says ChatGPT agent website blocking has halved](https://thenextweb.com/news/openai-chatgpt-agents-website-bot-blocking-halved), The Next Web, citing Bloomberg

- [Agent access for site owners](https://developers.openai.com/commerce/agent-access), OpenAI developer documentation
