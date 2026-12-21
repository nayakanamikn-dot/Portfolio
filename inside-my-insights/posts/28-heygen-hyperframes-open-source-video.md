---
title: "Why HeyGen Gave Away a Video Editor Built for AI Agents"
seoTitle: "HeyGen HyperFrames: Open Source Video for AI Agents"
description: "HeyGen open-sourced HyperFrames, which defines video as HTML so coding agents can edit it. A case study in open-core distribution when agents are the users."
slug: "heygen-hyperframes-open-source-video"
order: 28
date: "2026-12-19"
updated: "2026-12-19"
author: "Anamika Nayak"
primaryKeyword: "HeyGen HyperFrames"
keywords: ["HTML to video", "open source AI video editor", "open core business model", "AI agents as users", "video as code"]
searchIntent: "Informational and case study, for product managers and founders"
schema: "Article + FAQPage"
related: ["adobe-generative-ai-off-switch", "chatgpt-agents-website-access", "local-6gb-assistant-model"]
heroImageBrief: "Split view: an HTML composition with data-start and data-duration attributes on the left, the rendered video frame on the right"
supportingImageBrief: "Open-core diagram: free framework and agent skills at the base, paid cloud render and Studio Pro above"
---

HeyGen, a company that sells AI video tools, open-sourced a framework called HyperFrames in April 2026. It turns HTML, CSS and JavaScript into MP4 video, which means the coding agents developers already use, such as Claude Code, Codex and Cursor, can write and edit videos the same way they edit web pages. By mid-December the GitHub repository showed about 109,700 stars and 10,200 forks.

Giving away a core tool looks odd for a company that charges for video. It makes more sense once you notice who HeyGen designed it for. The first user of HyperFrames is often not a person. It is an agent.

## What is HyperFrames?

HyperFrames is an Apache 2.0 open-source framework from HeyGen that renders HTML compositions to MP4 video. A video is written as an HTML page, with data attributes such as data-start, data-duration and data-track-index setting timing and layers. Animation can come from GSAP, CSS, Lottie, Three.js and other libraries. The renderer steps through each frame in headless Chrome and encodes it with FFmpeg, so the same input always produces the same output.

It can render locally, in Docker, on AWS Lambda or through HeyGen’s cloud render. HeyGen says there are no per-render fees for the open-source framework.

## Why define video as HTML?

Defining video as HTML lets AI coding agents work on video without learning a new format, because language models have read enormous amounts of web code. HeyGen’s April release post sums it up as "Video is now code." Code brings version control, code review, automated tests and repeatable builds, which video editing tools have rarely offered.

HeyGen ships ready-made skills for Claude Code, Codex, Cursor, Gemini CLI and other agents, plus a beta connector for Claude, ChatGPT and Grok. The install pattern is shared with its other agent tools, the HeyGen CLI and HeyGen Skills, launched in the same 12-day release.

## How does HeyGen make money from a free video editor?

HeyGen makes money around the free framework rather than from it. The README lists a HyperFrames Studio app with a free plan that includes a built-in agent, and a Pro plan at $25 a month with premium models and more credits. HeyGen also offers hosted cloud rendering and connects HyperFrames to its wider Studio product, including a visual timeline editor and community remixing.

This is a classic open-core model: free, open infrastructure for adoption, and paid convenience, scale and quality on top.

## Why open source works as distribution when agents are users

Analysis: when an agent chooses a tool for a user, it picks what it can find, install and use without friction. An open-source framework with a permissive licence, clear documentation and agent skills is easy for an agent to recommend and run. A closed editor behind a sign-up wall is not. Open source here is less about community goodwill and more about being the default option inside AI workflows.

The risk is the usual open-core one. A permissive licence lets others host the same framework and compete on rendering. HeyGen’s defence is its hosted products, its models and its brand among creators.

## What should founders take from HyperFrames?

Founders can take three questions from this case:

1. **Can an agent use your product today?** If your product only works through a visual interface, agents route around it.
2. **What is the free layer, and what is the paid one?** Make the free part useful on its own, and charge for what is costly to run, such as rendering, storage or premium models.
3. **Which metric proves it?** Stars measure attention, not use. Track renders, active projects and conversion from free to paid.

For the other side of agent access, where websites decide whether to let agents in, read [what ChatGPT agents on your website mean for product teams](/insights/chatgpt-agents-website-access).

## FAQ

### What is HeyGen HyperFrames?

HyperFrames is an open-source framework from HeyGen that turns HTML, CSS and JavaScript compositions into MP4 videos. It is designed so AI coding agents such as Claude Code, Codex and Cursor can create and edit videos as code. It is licensed under Apache 2.0.

### Is HyperFrames free?

The HyperFrames framework is free and open source under Apache 2.0, with no per-render fees for self-hosted rendering. HeyGen also offers HyperFrames Studio, which has a free plan and a Pro plan at $25 a month, plus paid cloud rendering.

### Can AI agents edit videos?

Yes. Frameworks like HyperFrames let AI coding agents create and edit video by writing HTML, which is then rendered to MP4. HeyGen provides skills for agents including Claude Code, Codex, Cursor and Gemini CLI.

### What is an open-core business model?

An open-core business model gives away a core product as open source to drive adoption, and charges for added features, hosting, scale or support. HeyGen’s HyperFrames follows this model with a free framework and paid Studio and cloud rendering.

## Sources

- [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes), GitHub

- [HeyGen April 2026 release](https://www.heygen.com/blog/heygen-april-2026-release), HeyGen Blog
