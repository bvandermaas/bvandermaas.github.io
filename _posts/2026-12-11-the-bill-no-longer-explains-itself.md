---
layout: post
title: "The bill no longer explains itself"
date: 2026-12-11 10:42:00 +0100
categories: ["AI Economics", "FinOps"]
tags: ["tokenomics", "finops", "ai-economics", "forensic-operations"]
description: "Two datasets, same direction: token consumption is exploding, price per token is collapsing, and a flat AI bill proves very little on its own."
published: false
---

Two datasets, same direction.

Citadel Securities and Ramp, [reported by TechCrunch](https://techcrunch.com/2026/12/09/ais-jevons-paradox-may-be-losing-steam/): token consumption up 89% since late July, spending flat, average price per token down 47%.

OpenRouter, in its [State of AI 2026](https://openrouter.ai/state-of-ai/2026), over a longer window: paid tokens up 52 times from January to late November, paid spend up 8.4 times, average price per token down 84%. Since early October, spend has lagged token growth.

Different samples, different periods, so do not add them together.

> Token consumption up 89% since late July, spending flat, average price per token down 47%. Over a longer window: paid tokens up 52 times, paid spend up 8.4 times, average price per token down 84%.
>
> Sources: Citadel Securities / Ramp via TechCrunch, 9 December 2026; OpenRouter State of AI 2026.
{: .evidence}
 One is card spend across businesses on Ramp. The other is traffic through a single API that routes to dozens of labs. Neither is the whole market. But when two independent samples point the same way, it is worth asking what is actually moving underneath.

## Jevons is doing a lot of heavy lifting

Jevons paradox has become the default justification for AI infrastructure spend: make inference cheaper and demand will more than make up for it. The Citadel and Ramp data suggests demand is growing, but not fast enough to offset the price collapse. At least not yet, and not in that sample.

OpenRouter complicates the story in a useful way. For the first nine months of 2026, its data looked like a textbook Jevons case: prices fell, developers found new workflows to automate, and aggregate spend climbed alongside usage. Then weekly spend flattened for about six weeks from early October, even as token growth stayed strong.

That wobble has happened before, and both times spend later roughly quadrupled. So the honest reading is not that Jevons is dead. It is that nobody knows the timeframe, and a business case built on an assumed timeframe is not evidence. It is a bet wearing a paradox as a costume.

## The decomposition is the interesting part

OpenRouter attributes most of the price decline not to list-price cuts, but to three structural shifts in the traffic itself. Prompt caching accounted for 33 percentage points of the decline, as the cached share of paid input jumped from 28% to 85%. Migration to open-weight models accounted for 28 points. A more input-heavy traffic mix accounted for 16 points. Newer models launching at lower prices shaved off just 3 points.

Read that again. The labs did not mainly cut prices. The workload changed shape.

Agents are the reason. Agentic API keys went from 19% of OpenRouter tokens in December 2025 to 79% by November 2026. The average agentic request carried about 86,200 tokens in October, roughly 24 times a human request, because agents re-read their own context again and again. Input tokens made up 99% of agentic usage. Cache rates for agentic traffic rose from 55% to 91%.

That matters because the token types are not priced alike. An uncached input token costs nearly 8 times a cached one. An output token costs about 28 times as much. So a workload can consume vastly more tokens and cost the same, purely because the mix shifted toward cached input.

Open-weight models tell the same story from the other side. They reached 78% of tokens by late November, up from 31% a year earlier. Closed-weight models still take nearly three-quarters of every dollar spent. Volume and money have decoupled.

## A flat bill proves very little

That is the FinOps problem in one line: the bill no longer explains itself.

A flat AI bill could mean efficiency. It could mean cheaper models. It could mean better cache behaviour. Or it could mean consumption nobody has governed yet, quietly absorbed by falling unit prices. If you only track spend, all four look identical. If you track tokens, model mix, cache behaviour and unit price separately, they do not.

This is the forensic work. Separate price from volume. Separate volume from model mix. Separate model mix from value. Then ask what the extra tokens actually bought.

It also changes what good looks like. Rightsizing model usage is no longer only about sending a simple request to a cheaper model. It is about knowing your cache hit rate by model, your input-to-output ratio by workload, which principal and which credential generated the spend, and whether the expensive output tokens are buying decisions or just verbosity.

None of that is visible in a total. All of it is visible in evidence, if the evidence is labelled well enough to query.

## Cheaper tokens are not a strategy

Cheaper tokens are a variable. They can fund real automation, or they can subsidise waste that nobody notices until prices stop falling. The organisations that come out of this well will not be the ones that consumed the most tokens while they were cheap. They will be the ones that can show, workload by workload, what the consumption bought.

Transparency over dashboards. Evidence over advocacy.

Show me the decomposition.
