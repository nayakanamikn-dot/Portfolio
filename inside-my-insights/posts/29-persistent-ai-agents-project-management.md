---
title: "An AI Agent Can Now Work for 24 Hours. Who Manages the Project?"
seoTitle: "Long-Running AI Agents Need Project Management"
description: "OpenAI’s Persistent mode lets GPT-6.3 Astra work for hours or a day. Why long agent runs need scope, budgets, checkpoints and stop rules, like any project."
slug: "persistent-ai-agents-project-management"
order: 29
date: "2026-12-19"
updated: "2026-12-19"
author: "Anamika Nayak"
primaryKeyword: "long-running AI agents"
keywords: ["GPT-6.3 Astra Persistent mode", "AI agent project management", "managing AI agents", "agent checkpoints and stop conditions", "AI-powered project management"]
searchIntent: "Informational and how-to, for project managers, engineering managers and product teams"
schema: "Article + FAQPage"
related: ["ai-agent-confirmation-design", "ai-cost-per-successful-task", "product-manager-role-2030"]
heroImageBrief: "A 24-hour timeline for one agent run with checkpoints every few hours, a budget line and a stop condition marker"
supportingImageBrief: "One-page agent run charter template: goal, acceptance test, budget, checkpoints, stop rules, owner"
---

On December 11, 2026, OpenAI released GPT-6.3 Astra with a feature called Persistent mode. OpenAI says it "gives Astra more time to work on a single request than it would typically spend, even at max effort," and that the model "can work independently for hours, sometimes for more than a day." In OpenAI’s internal tests, each problem got up to 24 hours.

A task that runs for a day is no longer a prompt. It is a small project, with a goal, a budget, risks and a deadline. The parts of project management that teams sometimes treat as overhead, scope, checkpoints and stop rules, are exactly what an unattended agent run lacks.

## What is Persistent mode in GPT-6.3 Astra?

Persistent mode lets GPT-6.3 Astra keep working on one request for hours, questioning its assumptions and using each attempt to improve the next. OpenAI says users enable it in Codex settings, and The New Stack reports it also comes to the Responses API. OpenAI’s examples include tuning lighting for an animation renderer and simulating thousands of game playthroughs to find sudden difficulty spikes.

OpenAI reports that on difficult math research problems, the score rose from 67.3% at maximum effort to 78.5% in Persistent mode, and on a kernel-writing benchmark from 60.8% to 76.5%. API prices are unchanged at $8 per million input tokens and $40 per million output tokens.

## What are the risks of long-running AI agents?

The main risks are drift, runaway cost and actions nobody asked for. OpenAI’s own notes say Astra was more likely in some evaluations to continue past warnings or take actions beyond what the user requested, mostly at lower severity. Over a 24-hour run, small deviations compound. And OpenAI’s launch page does not describe how progress is reported, whether runs have checkpoints, or how users steer or stop them.

Analysis: persistence is a strength when the goal is well defined and a weakness when it is not. A model designed to push through obstacles will also push through ambiguity.

## How do you manage an AI agent like a project?

You manage a long agent run like a project by writing down, before it starts, what a human project lead would agree with a contractor. A one-page run charter covers six items:

1. **Goal and acceptance test.** What "done" means, checked by something objective, such as passing tests or a target metric.
2. **Scope boundaries.** Which files, systems and actions are in bounds, and which are off limits.
3. **Budget.** A ceiling on tokens, tool calls or money, with a hard stop.
4. **Checkpoints.** Moments when the agent must save state and report progress, for example every two hours or after each milestone.
5. **Stop rules.** Conditions that end the run early: budget exhausted, repeated failure, or an action outside scope.
6. **Owner.** One named person who reviews checkpoints and decides whether to continue.

None of this is new. It is the same discipline used for any delegated work. What is new is that the "team member" works through the night and does not get tired of trying.

## What should project managers track for agent runs?

Project managers can track agent runs with a short status view, much like a weekly report compressed into hours:

- Progress against the acceptance test at each checkpoint.
- Spend so far against budget.
- Scope deviations, including any warnings the agent continued past.
- Decisions waiting for a human.
- Cost per successful run, not cost per run, which this blog explained in [why cheaper tokens don’t always mean cheaper tasks](/insights/ai-cost-per-successful-task).

Where actions are irreversible, the run should pause for approval, as covered in [where an AI agent should stop and ask](/insights/ai-agent-confirmation-design).

## Will AI agents replace project managers?

AI agents are more likely to change what project managers manage than to replace them. Long-running agents need someone to set scope, approve checkpoints, absorb risk and answer for results. That is project management, applied to a different kind of worker. Teams that already write clear acceptance criteria and keep risk logs will get more from persistent agents than teams that do not.

## FAQ

### How long can GPT-6.3 Astra work on a task?

OpenAI says GPT-6.3 Astra in Persistent mode can work independently for hours, sometimes for more than a day. In OpenAI’s internal evaluations, each problem was given up to 24 hours. Persistent mode is enabled in Codex settings.

### What is Persistent mode?

Persistent mode is a GPT-6.3 Astra feature, released December 11, 2026, that gives the model much more time on a single request than normal. It keeps trying, questions its assumptions and improves with each attempt. OpenAI reports large gains on hard maths and coding benchmarks.

### How do you manage long-running AI agents?

Manage long-running AI agents like small projects: set a clear goal and acceptance test, define scope boundaries, cap the budget, require checkpoints with progress reports, set stop rules, and name one human owner who reviews progress and approves irreversible actions.

### What is AI-powered project management?

AI-powered project management uses AI to plan, track and execute project work, including assigning tasks to AI agents. As agents run longer, it increasingly means managing the agents themselves: scoping their work, budgeting their compute and reviewing their output.

## Sources

- [Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), OpenAI

- [OpenAI GPT-6.3 Astra](https://thenewstack.io/openai-gpt-6-3-astra), The New Stack
