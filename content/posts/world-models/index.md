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
description: "Construction already has a world model of buildings - BIM. What that history proves is that the interface matters more than the model."
summary: "Construction already has a world model of buildings - BIM. What that history proves is that the interface matters more than the model."
custom_css:
  - "css/world-models.scss"
---

{{< wm-chrome >}}

A cup leaves the edge of a table and falls. A ball that rolls behind a screen is still there. People and animals pick that up by watching. AI researchers call that kind of picture a world model - a learned map of how an environment behaves, good enough to answer "what if?".

I work on AI that reads construction drawings at Togal.AI. My thesis is plainer than the current chatter. Construction already has a world model of buildings. It is called BIM - Building Information Modeling. A 3D model where every wall, door and pipe is a labeled object with properties. Length, material, type. So world models arriving is not news for construction. What construction proves is that the interface matters more than the model. BIM is the case in point.

## BIM already showed this

Before a building exists, someone has to price it. That early work is preconstruction. Estimators at general contractors (GCs - the firms that run the whole job) and specialty subcontractors (subs - one trade, like doors or drywall) measure from drawing sets - the plan pages, often hundreds of sheets. They count every door and measure every wall before the bid (the price offer) goes out. That measuring is takeoff.

BIM has been around for decades, usually authored in tools like Revit (the common software for drawing buildings in 3D). When someone has built and kept it current, it is a rich, correct picture of the job. In practice, takeoff still runs mostly from 2D PDF drawings and specs. At bid time a BIM model is often missing, late or too coarse. On most projects the signed sheets are the contract. When a model and the drawings disagree, the drawings win. Mid-bid updates (addenda) keep landing on the PDFs. Feeding the labeled model by hand is slow. Using it mid-bid is often harder than measuring the sheets again. So a correct model can sit next to the estimator and still lose to a PDF workflow that is ugly, familiar and ready.

I wrote about a related split in 2020 for ad blocking - rules people hand-write versus patterns learned from examples ([Intelligent content filtering](/posts/icf/)). BIM is the hand-built schema. Construction has lived with a real world model for years, and most daily estimating still happens on PDFs. The model was never the only missing piece. Getting it filled, kept current and put in front of the estimator is where the work stalls.

## A second wave of world models

Now a different kind of model is arriving - pictures learned from data, not authored wall by wall.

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

These models bring multimodality and fast progress along for free. They may learn to open a BIM file as a tool, check it against the sheets, and use the parts that help. Cool. BIM's history still says a better model alone will not change how people work. The interface will.

Cognitive science has a useful aside here. Minds already think with tools and places, not only inside the head ([Clark and Chalmers, The Extended Mind](https://www.jstor.org/stable/3328150), 1998). The phone full of sheets, the PDFs and a BIM file when one exists are part of how an estimator thinks about the job. So the interface is part of the model in use.

{{< wm-loop >}}

## How people work with the model

What still needs inventing is the surface people use with a specialist world model of a building - how it presents a quantity, how someone walks through its reasoning, and how a correction gets back into the record. Asking is only one part of that work.

<div class="wm-thesis" data-wm-reveal>
<span class="wm-thesis__mark">Thesis</span>
<p>Construction already has a world model. BIM shows the interface is the hard part.</p>
</div>

Some of that will look familiar. An estimator asks how much 5/8″ Type X is on level 2 (Type X is fire-rated drywall), gets a quantity with the sheets it came from and a confidence score, then accepts, corrects or rejects. From the same drawings a GC and a door sub need different numbers, and both can be right. Dense PDFs and tiny symbols stay the daily input, so sources and fast review stay mandatory.

Some of it will look new - a 3D view of the job spoken to in plain language, or a model that redraws the building as it thinks. A correction that sticks into the next revision of the sheet set would already change how takeoff feels. Maybe interfaces nobody has named yet, for models that still keep changing under them.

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
