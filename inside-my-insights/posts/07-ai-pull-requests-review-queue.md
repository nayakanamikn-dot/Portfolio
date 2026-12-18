---
title: "AI Agents Now Start 40% of GitHub Pull Requests. Are Human Contributors Waiting Longer?"
seoTitle: "AI Agents Start 40% of GitHub PRs. Who Waits Longer?"
description: "GitHub’s Octoverse 2026 says agents started 40%+ of pull requests. Are human contributors waiting longer for review? How to measure it and what to do."
slug: "ai-pull-requests-review-queue"
order: 7
date: "2026-12-18"
updated: "2026-12-18"
author: "Anamika Nayak"
primaryKeyword: "AI pull requests code review"
keywords: ["GitHub Octoverse 2026", "agent-generated pull requests", "open source maintainers AI", "first-time contributor review time"]
searchIntent: "Informational, for engineering leads and maintainers"
schema: "Article + FAQPage"
related: ["salesforce-agentic-work-units-growth", "ai-app-churn-project-pricing", "google-tpu-repurchase-guarantee"]
heroImageBrief: "Bar from 17% (March) to 40%+ (September) of pull requests started by agents"
supportingImageBrief: "Queue illustration: agent PRs and a first-time contributor’s PR waiting for one reviewer"
---

In March 2026, 17% of pull requests on GitHub started with an AI agent’s first draft. By September, more than 40% did: about 110 million agent-started pull requests in a single month, according to GitHub’s Octoverse 2026 report.

Agents made code cheap to produce, but every review still costs a maintainer’s time, and maintainers have the same number of hours they had in March, and every agent pull request joins the same queue as a first-time contributor’s typo fix. The question this post asks is whether the arrival of agent code is making everyone else wait longer.

## How many GitHub pull requests are started by AI agents?

More than 40% of GitHub pull requests in September 2026 started with an AI agent’s first draft, up from 17% in March, according to GitHub’s Octoverse 2026 report published October 28. That was about 110 million agent-started pull requests in September, roughly six times March’s volume. GitHub says its figures are a floor, because not all agent use is detected.

The platform grew around them. Over the 12 months to September 30, 2026, GitHub recorded 34.3 billion commits, 17.9 billion pushes and 1.3 billion merged pull requests, an average of 3.5 million merges a day. About 87% of agent-started pull requests changed multiple files, against 79% of pull requests without detected agent involvement.

## Do AI pull requests get merged faster?

Agent-started pull requests on GitHub now merge at least as reliably as others. By September 2026, 90% of agent-involved pull requests merged within two weeks, up from 83% in February, while pull requests without detected agent involvement held around 86%. These figures measure time to merge, not code quality or the review effort behind each merge.

A separate preprint following 400 repeat reviewers found higher approval rates and a 22% fall in inline review comments, across experience levels. Fewer comments could mean better code. It could also mean reviewers skimming larger diffs under time pressure. Merge statistics cannot tell these apart.

## Are AI pull requests slowing down human contributors?

Nobody has measured yet whether AI pull requests slow down human contributors. Earlier studies compare agent and human submissions directly. The missing question concerns everyone else in the queue: when a project suddenly receives far more agent code, do unrelated human contributions, especially from first-time contributors, wait longer for a first substantive review?

I call this **review queue displacement**. Reviewer attention is fixed in the short run. If agent submissions absorb it, a team can merge more code than ever while losing the outside contributors who give up waiting for feedback. That loss never shows up in merge counts, because an abandoned pull request is simply closed or ignored.

Maintainers are already debating new contribution rules in public. The risk is highest in open-source projects, where first-time contributors are the pipeline for future maintainers.

## How to measure the effect of AI code on review queues

Measuring the effect of AI code on review queues needs a before-and-after comparison around a sustained surge in agent submissions. Track three outcomes for human contributions: time to first substantive human review, closure without any review, and whether first-time contributors return within 90 days. Compare projects that saw a surge with matched projects that did not.

A public version can start from the AIDev dataset, which labels nearly 933,000 agent-authored pull requests from five agents, and refresh public events for 100 to 200 active repositories:

1.  Define a sustained increase in labelled agent submissions before looking at any outcomes.

2.  Match each surging project to projects with similar prior trends.

3.  Control for project size, maintainer count, release weeks and change size.

4.  Track first human review, closure without review and 90-day contributor return.

5.  Repeat with manually validated authorship and placebo dates.

The thesis weakens if review times and contributor return rates hold steady after volume jumps. Two cautions apply: unlabelled work may include AI assistance, and a rush before a release can affect agent and human submissions at once.

## What maintainers can do now

Maintainers can protect human contributors by reserving review capacity for them. Practical options include a weekly review slot for first-time contributors, a label that separates agent pull requests in the queue, and a rule that agent pull requests must pass tests and include a summary before entering review. Each one costs little and keeps the pipeline of new maintainers open.

By 2029 to 2031, open-source projects may routinely reserve review capacity for new contributors or require automated evidence before a pull request enters the queue. Tool vendors could then compete on reviewer time saved and contributor retention, not code volume. The companies to watch are GitHub, GitLab, Cursor, OpenAI, Anthropic and Cognition.

For the cost side of running these agents, read [why cheaper AI tokens do not always mean cheaper tasks](/insights/ai-cost-per-successful-task).

## FAQ

### What percentage of GitHub pull requests are AI-generated?

More than 40% of GitHub pull requests in September 2026 started with an AI agent’s first draft, up from 17% in March 2026, according to GitHub’s Octoverse 2026 report. That was about 110 million agent-started pull requests in one month. GitHub describes its detection as a floor.

### What did GitHub Octoverse 2026 report?

GitHub’s Octoverse 2026, published October 28, 2026, reported 34.3 billion commits, 17.9 billion pushes and 1.3 billion merged pull requests in the 12 months to September 30. It found agents started more than 40% of pull requests by September, and 90% of agent pull requests merged within two weeks.

### Do AI pull requests get approved more easily?

A 2026 preprint following 400 repeat reviewers found higher approval rates and a 22% fall in inline review comments. GitHub reports 90% of agent pull requests merged within two weeks by September 2026, against about 86% for others. Neither measures code quality directly.

### What is review queue displacement?

Review queue displacement is the idea that a surge of AI-generated pull requests absorbs limited reviewer attention, so unrelated human contributions wait longer for review. It matters most for first-time open-source contributors, who may give up and not return. It can be measured with time to first review and 90-day contributor return.

### How should open-source maintainers handle AI pull requests?

Open-source maintainers can handle AI pull requests by labelling them separately, requiring passing tests and a summary before review, and reserving review time for first-time human contributors. Tracking time to first review and contributor return rates shows whether agent volume is crowding out people.

## Sources

- [GitHub Octoverse: agents started more than 40% of September pull requests](https://visualstudiomagazine.com/articles/2026/10/29/github-octoverse-agents-started-more-than-40-percent-of-september-pull-requests.aspx), Visual Studio Magazine

- [GitHub AI agents pull requests](https://www.developer-tech.com/news/github-ai-agents-pull-requests/), Developer Tech, on merge rates

- [GitHub says agents now start over 40% of its pull requests](https://fourweekmba.com/ai-github-says-agents-now-start-over-40-of-its-pull-requests/), FourWeekMBA, on platform totals and methodology

- [AIDev: agent-authored pull requests dataset](https://arxiv.org/pdf/2602.09185v1), arXiv
