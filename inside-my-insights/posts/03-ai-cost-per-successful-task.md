---
title: "AI Tokens Got 84% Cheaper in 2026. Did Your AI Tasks Get Cheaper Too?"
seoTitle: "AI Tokens Got 84% Cheaper. Did Your AI Tasks?"
description: "OpenRouter’s 2026 data shows token prices fell 84%, mostly from caching. Learn why cost per verified success matters more than price per token."
slug: "ai-cost-per-successful-task"
order: 3
date: "2026-12-18"
updated: "2026-12-18"
author: "Anamika Nayak"
primaryKeyword: "AI cost per task"
keywords: ["prompt caching cost savings", "OpenRouter State of AI 2026", "LLM token price decline", "open-weight vs closed model cost"]
searchIntent: "Informational, for developers and AI product teams"
schema: "Article + FAQPage"
related: ["google-tpu-repurchase-guarantee", "ai-pull-requests-review-queue", "pjm-capacity-auction-data-centers"]
heroImageBrief: "Waterfall from $0.88 to $0.14 per million tokens, bars for caching, open-weight shift, input mix and new models"
supportingImageBrief: "Two prompt layouts side by side, stable block shaded as cached"
---

On OpenRouter, the average price of a million paid tokens fell from $0.88 in early January 2026 to $0.14 by late November, an 84% drop (roughly ₹82 to ₹13). Paid token volume grew 52 times. Paid spending grew only 8.4 times.

Most of that drop came from choices developers made, chiefly caching and switching to open-weight models. Model makers cutting list prices explains very little. So the question for anyone running AI agents in production is practical: is it cheaper to redesign how your agent reuses context, or to switch to a cheaper model? And does either one lower what you pay for a finished, correct job?

## Why did AI token prices fall 84% in 2026?

AI token prices on OpenRouter fell 84% in 2026 mostly because of how traffic was built. OpenRouter’s State of AI 2026 report, published December 8, attributes 33 percentage points of the decline to prompt caching, 28 to traffic shifting toward open-weight models, 16 to more input-heavy traffic and just 3 to cheaper successor models replacing older ones.

The caching numbers are the striking part. The cached share of paid input rose from 28% to 85% over the year, and on November 9, 91% of agent input was cached. OpenRouter says an uncached input token costs the end user nearly eight times a cached one, and an output token 28 times as much.

Open-weight models handled 78% of OpenRouter’s tokens by late November, up from 31% a year earlier, yet closed models still collected nearly three-quarters of spending. Agents sent 79% of tokens in November.

One caution: this is one platform’s traffic mix, which changes as its customers change. It is the best public decomposition available, but it describes OpenRouter, not the whole market.

## What is prompt caching and why does it cut AI costs?

Prompt caching stores the processed form of a prompt’s unchanging opening section, so later calls that start with the same text pay a much lower rate for it. An AI agent that rereads the same instructions, tool definitions and documents on every step can serve most of its input from cache. On OpenRouter, a cached input token costs roughly one-eighth of an uncached one.

Caching only works when the start of the prompt stays identical. That makes prompt layout a cost decision:

- **Stable content first.** System instructions, tool schemas and reference documents go at the top, in a fixed order.

- **Variable content last.** The user’s message, retrieved snippets and step-specific state go at the end.

- **Log cache behaviour.** Record cache hits and cache writes per call, because a cache write can cost more than an ordinary input token.

A single timestamp or user name near the top of a prompt can break the cache for everything after it.

## Is a cheaper AI model always cheaper per task?

A cheaper AI model is not always cheaper per completed task. An agent that fails more often triggers retries, longer reasoning chains and human corrections. Each one adds tokens, tool fees and staff minutes. A model at half the token price that needs twice the attempts, plus a human fix one time in five, can cost more per finished job than the expensive model.

The metric that settles this is **cost per verified success**: all spending on a workload, including failed runs, retries, tool fees and human intervention minutes, divided by the number of tasks that passed a fixed quality check.

> **Cost per verified success** = (token spend + tool fees + human minutes × hourly cost) ÷ verified successful tasks

Per-token price is one input to that number. Retry rate and human correction rate are the others, and they rarely show up on a pricing page.

## How to test cache redesign against model switching

You can test cache redesign against model switching with a two-by-two experiment: two models crossed with two prompt layouts, one with stable instructions first and one with variable content first. Run the same tasks through all four configurations, repeat each task three times, and rank them by cost per verified success with failures shown alongside cost.

A public version of this test could use 100 retail and airline tasks from Sierra’s open benchmark, which ships with code and pass criteria:

1.  Randomize the order of runs so cache warm-up does not favour one configuration.

2.  Isolate caches between configurations.

3.  Log cache hits, cache writes, retries, tool fees and human intervention minutes for every run.

4.  Divide all spend, including failed runs, by verified successes.

5.  Compare paired task results with confidence intervals, and set a latency limit before you start.

If the cheaper model wins in both layouts with comparable quality and speed, model price matters more for that workload. A test that records no cache hits is inconclusive, because it never tested the caching side.

## What this means for AI procurement by 2029

If context reuse turns out to dominate, procurement teams may negotiate cache retention periods, routing guarantees and prices per workload rather than per token by 2029 to 2031. If model switching wins, applications that can move between models easily gain leverage over suppliers.

The providers to watch are OpenRouter, Anthropic, OpenAI, Google and independent inference hosts. For the same cost logic applied to customer support agents, see [cost per durable resolution in Salesforce’s AI numbers](/insights/salesforce-agentic-work-units-growth).

## FAQ

### How much did AI token prices fall in 2026?

On OpenRouter, the blended price per million paid tokens fell 84% in 2026, from $0.88 in the week of January 5 to $0.14 in the week of November 23, roughly ₹82 to ₹13. Over the same period paid tokens grew 52 times and paid spending grew 8.4 times, according to OpenRouter’s State of AI 2026 report.

### What caused the drop in AI token prices?

OpenRouter attributes its 84% price drop mainly to prompt caching (33 percentage points), a shift to open-weight models (28 points) and more input-heavy traffic (16 points). Cheaper successor models replacing older ones contributed just 3 points. Most of the decline came from how developers built and routed traffic.

### How much cheaper is a cached token?

OpenRouter’s State of AI 2026 report says an uncached input token costs the end user nearly eight times as much as a cached one, and an output token costs 28 times as much. The cached share of paid input on the platform rose from 28% to 85% during 2026.

### How do you calculate the cost of an AI task?

Calculate the cost of an AI task as cost per verified success: total token spend, tool fees and human intervention time across all runs, including failures and retries, divided by the number of tasks that passed a fixed quality check. Per-token price alone misses retries and human corrections.

### Should I switch to an open-weight model to cut costs?

Switch to an open-weight model only after measuring cost per verified success on your own workload. Open-weight models were far cheaper per token on OpenRouter in 2026, but a model that fails more often can cost more per finished job. Fixing prompt layout for caching may save more with no quality risk.

## Sources

- [State of AI, 2026](https://openrouter.ai/state-of-ai/2026), OpenRouter, December 8, 2026

- [Tokens up 52x, spend up 8.4x: learnings from the OpenRouter report](https://saastr.com/tokens-up-52x-spend-up-just-8-4x-5-big-learnings-from-the-latest-openrouter-ai-report), SaaStr

- [OpenRouter report finds agents sent 79% of tokens by November](https://letsdatascience.com/news/openrouter-report-finds-agents-sent-79-of-tokens-by-november-1de0b84b), Let’s Data Science

- [Open-weight AI models handled 78% of OpenRouter tokens in 2026](https://cryptobriefing.com/open-weight-ai-models-openrouter-tokens/), Crypto Briefing
