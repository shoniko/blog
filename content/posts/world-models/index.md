---
title: "World Model Interfaces"
date: 2026-11-29
author: "Oleksandr Paraska"
draft: false
tags:
  - AI
  - world models
  - construction
  - BIM
description: "Construction already tried a world model once with BIM. Learned models are arriving from outside. Build the interfaces that put them to work."
summary: "Construction already tried a world model once with BIM. Learned models are arriving from outside. Build the interfaces that put them to work."
custom_css:
  - "css/world-models.scss"
---

{{< wm-chrome >}}

A cup leaves the edge of a table and falls. A ball that rolls behind a screen is still there. People and animals pick that up by watching. AI researchers call that kind of picture a world model - a learned map of how an environment behaves, good enough to answer "what if?".

I work on AI that reads construction drawings at Togal.AI. World models keep getting better, mostly in labs far removed from how buildings actually get priced and built. My take: construction should ride that wave and spend the hard work on the interfaces that get those models onto drawings, takeoff and bids. Trying to own the model underneath is a worse bet.

## Construction already tried this once

Before a building exists, someone has to price it. That early work is preconstruction. Estimators at general contractors (GCs - the firms that run the whole job) and specialty subcontractors (subs - one trade, like doors or drywall) measure from drawing sets - the plan pages, often hundreds of sheets. They count every door and measure every wall before the bid (the price offer) goes out. That measuring is takeoff.

Construction has had BIM for decades - Building Information Modeling. A hand-built 3D model where every wall, door and pipe is a labeled object with properties. Length, material, type. Close to a world model of a building, written by people filling a fixed schema, usually in tools like Revit (the common software for drawing buildings in 3D).

The promise was a single shared picture of the job. In practice, takeoff still runs mostly from 2D PDF drawings and specs. At bid time a BIM model is often missing, late or too coarse. On most projects the signed sheets are the contract. When a model and the drawings disagree, the drawings win. Mid-bid updates (addenda) keep landing on the PDFs. Someone has to author and maintain the labeled model by hand. That cost lands on whoever builds it, while estimators wait on a handoff that often never comes.

I wrote about the same shape in 2020 for ad blocking - rules people hand-write versus patterns learned from examples ([Intelligent content filtering](/posts/icf/)). Rich Sutton's bitter lesson says learning with more compute tends to beat hand-engineered knowledge over time. BIM was the hand-built try. Construction already paid for that lesson.

## Learned models that build their own picture

Then the other kind of model started arriving - pictures learned from data, not authored wall by wall.

Huh, Cheung, Wang and Isola (2024) found vision and language models agree more on similarity as they grow - the [Platonic Representation Hypothesis](https://arxiv.org/abs/2405.07987). Stanford's ["Plato's Key"](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key) (2026) maps one LLM's state into another with a rotation and a scale. Shared structure across models, and a pretty cheap map between them.

{{< wm-x user="phillip_isola" id="1790488967827108304" author="Phillip Isola (@phillip_isola)" date="15 May 2024" caption="Phillip Isola on the Platonic Representation Hypothesis." >}}
LLM performance vs alignment to DINOv2.
{{< /wm-x >}}

{{< wm-plato >}}

DeepMind's Genie 3 (August 2025) makes interactive worlds from a text prompt. Someone can walk around inside them in real time.

{{< wm-youtube id="PDKhUknuQDg" title="Genie 3: Creating dynamic worlds that you can navigate in real-time" caption="DeepMind's Genie 3: interactive worlds generated from a prompt. Blog: https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/" >}}

In November 2025 Fei-Fei Li argued that language models remain "wordsmiths in the dark" and that spatial intelligence is the next frontier ([From Words to Worlds](https://drfeifei.substack.com/p/from-words-to-worlds-spatial-intelligence)). Two days later World Labs shipped Marble - editable 3D worlds from text, images, video or coarse layouts. Blog: [Marble](https://worldlabs.ai/blog/marble-world-model).

{{< wm-x user="theworldlabs" id="1988653082872631738" author="World Labs (@theworldlabs)" date="12 November 2025" caption="World Labs introducing Marble (12 Nov 2025)." >}}
Introducing Marble by World Labs: a foundation for a spatially intelligent future.
{{< /wm-x >}}

These keep getting better outside construction. Estimators still open PDFs. That gap is the interesting part.

## Bodies, places and tools

Cognitive science has a useful phrase for something estimators already do: 4E cognition. Short version - minds think with bodies, places and tools, not only inside the head ([Clark and Chalmers, The Extended Mind](https://www.jstor.org/stable/3328150), 1998).

On a bid, the useful picture of the job lives in a loop. The estimator asks and checks. The sheets are PDFs. Photos and visits come from the site. A BIM file shows up when someone built one. A learned model reads the pile. The phone full of sheets is already part of the thinking. So is the labeled 3D, when it exists. We see the same loop in product work - models get drawings, estimators correct quantities, and the next revision of the set lands before anyone has time for a perfect hand-built BIM.

{{< wm-loop >}}

So BIM is a tool the learned model can open and check against the sheets. Drawings, photos, specs and video feed the same loop. Labs outside construction keep shipping better models into that stack. I would rather build the interface that puts a model on takeoff than try to own the model underneath.

## How people work with the model

What still needs inventing is the surface people use with a specialist world model of a building - how it presents a quantity, how someone walks through its reasoning, and how a correction gets back into the record. Asking is only one part of that work.

<div class="wm-thesis" data-wm-reveal>
<span class="wm-thesis__mark">Thesis</span>
<p>I think interfaces to world models are the future. Construction should ride that wave.</p>
</div>

Some of that will look familiar. An estimator asks how much 5/8″ Type X is on level 2 (Type X is fire-rated drywall), gets a quantity with the sheets it came from and a confidence score, then accepts, corrects or rejects. From the same drawings a GC and a door sub need different numbers, and both can be right. Dense PDFs and tiny symbols stay the daily input, so sources and fast review stay mandatory.

Some of it will look new - a 3D view of the job spoken to in plain language, or a model that redraws the building as it thinks. A correction that sticks into the next revision of the sheet set would already change how takeoff feels. Maybe interfaces nobody has named yet, because the models that make them useful are still getting better from outside.

I am curious which of those will feel obvious in a few years - and which ones we have not imagined.

---

## Sources

**Quotes and posts**
- @phillip_isola, 15 May 2024. https://x.com/phillip_isola/status/1790488967827108304
- @theworldlabs, 12 Nov 2025. https://x.com/theworldlabs/status/1988653082872631738
- Paraska, O. (2020). "Intelligent content filtering." https://shoniko.com/posts/icf/

**Research and results**
- Clark, A. & Chalmers, D. (1998). "The Extended Mind." https://www.jstor.org/stable/3328150
- Huh, M. et al. (2024). "The Platonic Representation Hypothesis." https://arxiv.org/abs/2405.07987
- Cheng, V. et al. (25 Nov 2026). "Plato's Key." https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key
- Google DeepMind (5 Aug 2025). "Genie 3." https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
- Li, F.-F. (10 Nov 2025). "From Words to Worlds." https://drfeifei.substack.com/p/from-words-to-worlds-spatial-intelligence
- World Labs (12 Nov 2025). "Marble: A Multimodal World Model." https://worldlabs.ai/blog/marble-world-model
- Sutton, R. (2019). "The Bitter Lesson." http://www.incompleteideas.net/IncIdeas/BitterLesson.html
