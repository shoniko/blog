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
description: "Construction already tried a world model once with BIM. Learned models are arriving. The opportunity is the interface that puts them to work."
summary: "Construction already tried a world model once with BIM. Learned models are arriving. The opportunity is the interface that puts them to work."
custom_css:
  - "css/world-models.scss"
---

{{< wm-chrome >}}

A cup leaves the edge of a table and falls. A ball that rolls behind a screen is still there. People and animals pick that up by watching. AI researchers call that kind of picture a world model - a learned map of how an environment behaves, good enough to answer "what if?".

## Construction already tried this once

Before a building exists, someone has to price it. That early work is preconstruction. Estimators at general contractors (GCs - the firms that run the whole job) and specialty subcontractors (subs - one trade, like doors or drywall) measure from drawing sets - the plan pages, often hundreds of sheets. They count every door and measure every wall before the bid (the price offer) goes out. That measuring is takeoff.

Construction has had BIM for decades - Building Information Modeling. A hand-built 3D model where every wall, door and pipe is a labeled object with properties. Length, material, type. Close to a world model of a building, written by people filling a fixed schema, usually in tools like Revit (the common software for drawing buildings in 3D).

The promise was a single shared picture of the job. In practice, takeoff still runs mostly from 2D PDF drawings and specs. At bid time a BIM model is often missing, late or too coarse. On most projects the signed sheets are the contract. When a model and the drawings disagree, the drawings win. Mid-bid updates (addenda) keep landing on the PDFs. Someone has to author and maintain the labeled model by hand. That cost lands on whoever builds it, while estimators wait on a handoff that often never comes.

This is the same shape as symbolic AI vs connectionist AI. I wrote about that split in 2020 for ad blocking - rules people hand-write versus patterns learned from examples ([Intelligent content filtering](/posts/icf/)). Rich Sutton's bitter lesson says learning with more compute tends to beat hand-engineered knowledge over time. BIM was the hand-built try. Construction already paid for that lesson.

## Learned models that build their own picture

Then the other kind of model started arriving - pictures learned from data, not authored wall by wall.

Gurnee and Tegmark found maps of space and time inside Llama-2. Cities and years arranged themselves in the network. No physics engine. No labeled globe. A world forming from words. Paper: [Language Models Represent Space and Time](https://arxiv.org/abs/2310.02207).

{{< wm-x user="wesg52" id="1709551516577902782" author="Wes Gurnee (@wesg52)" date="5 October 2023" caption="Gurnee and Tegmark finding a map of the world inside Llama-2." >}}
Do language models have an internal world model? A sense of time? At multiple spatiotemporal scales? In a new paper with @tegmark we provide evidence that they do by finding a literal map of the world inside the activations of Llama-2!
{{< /wm-x >}}

Huh, Cheung, Wang and Isola (2024) found vision and language models agree more on similarity as they grow - the [Platonic Representation Hypothesis](https://arxiv.org/abs/2405.07987). Stanford's ["Plato's Key"](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key) (2026) maps one LLM's state into another with a rotation and a scale. Shared pictures, not a private prize.

{{< wm-x user="phillip_isola" id="1790488967827108304" author="Phillip Isola (@phillip_isola)" date="15 May 2024" caption="Phillip Isola on the Platonic Representation Hypothesis." >}}
LLM performance vs alignment to DINOv2.
{{< /wm-x >}}

{{< wm-plato >}}

DeepMind's Genie 3 (August 2025) makes interactive worlds from a text prompt. Meta's [V-JEPA 2](https://arxiv.org/abs/2506.09985) learns from video and plans pick-and-place on robot arms in rooms it has not seen. In November 2025 Fei-Fei Li wrote that language models remain "wordsmiths in the dark" and that spatial intelligence is the next frontier. Essay: ["From Words to Worlds."](https://drfeifei.substack.com/p/from-words-to-worlds-spatial-intelligence)

{{< wm-youtube id="PDKhUknuQDg" title="Genie 3: Creating dynamic worlds that you can navigate in real-time" caption="DeepMind's Genie 3: interactive worlds generated from a prompt. Blog: https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/" >}}

{{< wm-x user="drfeifei" id="1987891210699379091" author="Fei-Fei Li (@drfeifei)" date="10 November 2025" caption="Fei-Fei Li on “From Words to Worlds” (10 Nov 2025)." >}}
AI’s next frontier is Spatial Intelligence, a technology that will turn seeing into reasoning, perception into action, and imagination into creation.
{{< /wm-x >}}

Two days later World Labs shipped Marble - editable 3D worlds from text, images, video or coarse layouts. Blog: [Marble](https://worldlabs.ai/blog/marble-world-model).

{{< wm-x user="theworldlabs" id="1988653082872631738" author="World Labs (@theworldlabs)" date="12 November 2025" caption="World Labs introducing Marble (12 Nov 2025)." >}}
Introducing Marble by World Labs: a foundation for a spatially intelligent future.
{{< /wm-x >}}

In 2018 Ha and Schmidhuber already had an agent that practiced inside its own dream of a game - a small learned world rolled forward without a hand-authored rule table. Paper: [World Models](https://worldmodels.github.io). Same idea, much larger stage now.

These models keep improving outside construction. The scarce part is connecting them to drawings, bids and estimators.

## Bodies, places and tools

Here is the turn. Cognitive science has a name for why a sealed picture in the head is a thin story of mind: 4E cognition - embodied, embedded, enacted and extended. Embodied means a body that moves and senses. Embedded means a place with constraints. Enacted means knowing by doing. Extended means tools and records outside the skull count as part of thinking. Classic sources include Varela, Thompson and Rosch's [The Embodied Mind](https://mitpress.mit.edu/9780262720212/the-embodied-mind/) (1991) and Clark and Chalmers's [The Extended Mind](https://www.jstor.org/stable/3328150) (1998).

Apply that to a building job. The useful picture of the project does not live only in one network's weights. It lives in a loop - the estimator asking and checking, the PDF sheets, visits and photos from the site, a BIM file when one exists, and a learned model that reads the pile. An estimator walking a floor with a phone full of sheets is already doing embodied, embedded work. The phone and the PDFs are already extended mind.

{{< wm-loop >}}

BIM becomes an extended tool the learned model can reach for when the labeled 3D is there - open it, check against the sheets, use the parts that help. Multimodality feeds the same loop from the other side. Drawings, photos, specs, video and text arrive together. Labs outside construction keep shipping better models into that stack. The model gets richer because the world of the job is richer than any single file. Ownership of the underlying model is the wrong goal. The loop that puts a model to work on takeoff is the right one.

## How people work with the model

I work on AI that reads those sheets at Togal.AI. Learned world models keep arriving - Genie, Marble, V-JEPA, the usual language models. Construction should put them to work on drawings and takeoff, rather than try to own the model itself.

<div class="wm-thesis" data-wm-reveal>
<span class="wm-thesis__mark">Thesis</span>
<p>I think interfaces to world models are the future. Construction should ride that wave.</p>
</div>

What still needs inventing is the surface people use with a specialist world model of a building - presentation, walking through its reasoning, and putting corrections back into the record. Asking is only one part of that work.

Some of that will look familiar. An estimator asks how much 5/8″ Type X is on level 2 (Type X is fire-rated drywall), gets a quantity with the sheets it came from and a confidence score, then accepts, corrects or rejects. From the same drawings a GC and a door sub need different numbers, and both can be right. Dense PDFs and tiny symbols stay the daily input, so sources and fast review stay mandatory.

Some of it will look new. A 3D view of the job spoken to in plain language. A model that redraws the building as it thinks. A correction that sticks into the next revision of the sheet set. Interfaces nobody has named yet, because the models that make them useful are still getting better from outside.

I am curious which of those will feel obvious in a few years - and which ones we have not imagined.

---

## Sources

**Quotes and posts**
- @wesg52, 5 Oct 2023. https://x.com/wesg52/status/1709551516577902782
- @phillip_isola, 15 May 2024. https://x.com/phillip_isola/status/1790488967827108304
- @drfeifei, 10 Nov 2025. https://x.com/drfeifei/status/1987891210699379091
- @theworldlabs, 12 Nov 2025. https://x.com/theworldlabs/status/1988653082872631738
- Paraska, O. (2020). "Intelligent content filtering." https://shoniko.com/posts/icf/

**Research and results**
- Varela, F., Thompson, E. & Rosch, E. (1991). "The Embodied Mind." https://mitpress.mit.edu/9780262720212/the-embodied-mind/
- Clark, A. & Chalmers, D. (1998). "The Extended Mind." https://www.jstor.org/stable/3328150
- Gurnee, W. & Tegmark, M. (2023). "Language Models Represent Space and Time." https://arxiv.org/abs/2310.02207
- Huh, M. et al. (2024). "The Platonic Representation Hypothesis." https://arxiv.org/abs/2405.07987
- Cheng, V. et al. (25 Nov 2026). "Plato's Key." https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key
- Google DeepMind (5 Aug 2025). "Genie 3." https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
- Meta FAIR (2025). "V-JEPA 2." https://arxiv.org/abs/2506.09985
- Li, F.-F. (10 Nov 2025). "From Words to Worlds." https://drfeifei.substack.com/p/from-words-to-worlds-spatial-intelligence
- World Labs (12 Nov 2025). "Marble: A Multimodal World Model." https://worldlabs.ai/blog/marble-world-model
- Sutton, R. (2019). "The Bitter Lesson." http://www.incompleteideas.net/IncIdeas/BitterLesson.html
