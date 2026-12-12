---
layout: post
title: "Laws of AI Economics: Part 1 - Jevons Law"
date: 2026-12-12 09:37:00 +0100
categories: ["AI Economics", "FinOps"]
tags: ["jevons-paradox", "tokenomics", "ai-economics", "forensic-operations"]
description: "Jevons paradox explained AI spend for two years. The latest numbers suggest the law still holds, but the money has stopped following the volume."
published: true
---

In 1865, William Stanley Jevons looked at coal. Steam engines were getting more efficient, so Britain should have needed less of it. The opposite happened. Cheaper coal power made new uses worth doing, and total consumption went up, not down.

That observation has had a long second life in AI. For the last two years it has been the standard answer to anyone asking whether falling token prices would shrink the bill. No, the argument went. Cheaper inference means more inference. Every workflow that was too expensive to automate becomes viable, agents start reading their own context a hundred times over, and spend climbs even as the unit price falls. I have made that argument myself. For a while, the data backed it up.

OpenRouter's [State of AI 2026](https://openrouter.ai/state-of-ai/2026) shows the textbook version. For the first nine months of this year, prices fell, developers found new things to automate, and total spend rose alongside usage. Paid tokens grew 52 times between January and late November. Paid spend grew 8.4 times. That is Jevons, almost exactly as written: efficiency did not save money, it bought volume.

Then something changed. From early October, OpenRouter's weekly spend flattened for about six weeks while token growth stayed strong. And Citadel Securities and Ramp, [reported by TechCrunch](https://techcrunch.com/2026/12/09/ais-jevons-paradox-may-be-losing-steam/) this week, found the same shape in a completely different sample: token consumption up 89% since late July, total spending flat, average price per token down 47%. Two samples, different periods, so I am not adding them together. But they point the same way, and that is worth sitting with.

What I find more interesting than the headline is why the price fell. It was not mainly the labs cutting list prices. OpenRouter attributes most of the decline to the workload changing shape: prompt caching, migration to open-weight models, and traffic that became far more input-heavy. Agents now account for 79% of tokens on their platform, and an agent mostly re-reads context. Cached input is cheap. Output is not. So consumption can explode while the bill stands still, purely because of what the tokens are.

That is where Jevons gets complicated. The paradox still describes the volume. People really do use more when it gets cheaper. What it no longer guarantees is the money. Volume and spend have decoupled, and a law about consumption is being used to justify budgets as if it were a law about cost. Those are different claims, and only one of them is currently supported by evidence.

I want to be careful here, because the honest version cuts both ways. OpenRouter has seen this flattening before, twice, and both times spend later roughly quadrupled. Jevons may simply be taking a breath. Nobody knows the timeframe, and that is precisely my problem with how the paradox gets used in business cases. A law with an unknown timeframe is not a forecast. It is a story you tell while the meter runs.

So where does that leave us? Cheaper tokens will keep finding new work. I believe that part. But whether your bill grows, flattens or falls now depends on cache behaviour, model mix and what your agents actually do all day. That is measurable. It is also, in most organisations I see, unmeasured.

Coal took a century to prove him right. Tokens are moving faster, and the evidence is already in front of us, if we bother to read it properly.
