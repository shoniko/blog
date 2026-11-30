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

When a cup slides off the edge of a table, it falls. A ball that rolls behind a screen is still there. People and animals pick that up by watching. AI researchers call that kind of picture a world model - a learned map of how an environment behaves, good enough to answer "what if?".

I work on AI that reads construction drawings at Togal.AI. My thesis is plainer than the current chatter. Construction already has a world model of buildings. It is called BIM - Building Information Modeling. A 3D model where every wall, door and pipe is a labeled object with properties. So world models arriving is not news for construction. What construction proves is that the interface matters more than the model. BIM is the case in point.

## BIM already showed this

Before a building exists, estimators measure from drawing sets - often hundreds of PDF sheets - to price the job. That measuring is takeoff. General contractors (GCs) and specialty subcontractors (subs) both do it before the bid goes out.

BIM has been around for decades, usually in tools like Revit. When it is current, it is a rich, correct picture of the job. At bid time it is often missing, late or too coarse. The signed sheets are the contract. Feeding the labeled model by hand is slow, and using it mid-bid is often harder than measuring the PDFs again.

I wrote about a related split in 2020 - rules people hand-write versus patterns learned from examples ([Intelligent content filtering](/posts/icf/)). BIM is the hand-built schema. Construction has lived with a real world model for years, and most daily estimating still happens on PDFs.

## A second wave of world models

Now a different kind of model is arriving - pictures learned from data, not authored wall by wall.

Large language models are trained to guess the next word. To do that well on ordinary text, they have to keep track of what the passage is about - who is in the room, where the story is set, what already happened. Finishing a line like "The cup left the edge of the table and..." needs a small picture of objects and gravity, beyond spelling. That picture forms as a side effect of next-word prediction.

Gurnee and Tegmark found maps of space and time inside Llama-2 - cities and years arranged in the network with no physics engine and no labeled globe. Paper: [Language Models Represent Space and Time](https://arxiv.org/abs/2310.02207).

{{< wm-x user="wesg52" id="1709551516577902782" author="Wes Gurnee (@wesg52)" date="5 October 2023" caption="Gurnee and Tegmark finding a map of the world inside Llama-2." >}}
Do language models have an internal world model? A sense of time? At multiple spatiotemporal scales? In a new paper with @tegmark we provide evidence that they do by finding a literal map of the world inside the activations of Llama-2!
{{< /wm-x >}}

Huh, Cheung, Wang and Isola (2024) found vision and language models agree more on similarity as they grow - the [Platonic Representation Hypothesis](https://arxiv.org/abs/2405.07987). Stanford's ["Plato's Key"](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key) (2026) maps one LLM's state into another with a rotation and a scale. Shared structure across models, and a pretty cheap map between them.

{{< wm-x user="phillip_isola" id="1790488967827108304" author="Phillip Isola (@phillip_isola)" date="15 May 2024" caption="Phillip Isola on the Platonic Representation Hypothesis." >}}
LLM performance vs alignment to DINOv2.
{{< /wm-x >}}

{{< wm-plato >}}

DeepMind's Genie 3 (August 2025) makes interactive worlds from a text prompt. Someone can walk around inside them in real time.

{{< wm-youtube id="PDKhUknuQDg" title="Genie 3: Creating dynamic worlds that you can navigate in real-time" caption="DeepMind's Genie 3: interactive worlds generated from a prompt. Blog: https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/" >}}

Spatial intelligence matters when it sits with language. In November 2025 Fei-Fei Li called language models "wordsmiths in the dark" and argued for spatial intelligence as the next frontier ([From Words to Worlds](https://drfeifei.substack.com/p/from-words-to-worlds-spatial-intelligence)). Two days later World Labs shipped Marble - editable 3D worlds from text, images, video or coarse layouts ([Marble](https://worldlabs.ai/blog/marble-world-model)). Language models need grounding in what can be seen and moved. Spatial models need language so someone can ask, steer and check them. The two meet in one picture. A building is that same mix - drawings and 3D on one side, notes and specs on the other. BIM stalled where people still had to stitch those together by hand instead of working through them in one place.

{{< wm-x user="theworldlabs" id="1988653082872631738" author="World Labs (@theworldlabs)" date="12 November 2025" caption="World Labs introducing Marble (12 Nov 2025)." >}}
Introducing Marble by World Labs: a foundation for a spatially intelligent future.
{{< /wm-x >}}

These models bring multimodality and fast progress along for free. They may learn to open a BIM file as a tool, check it against the sheets, and use the parts that help.

## How people work with the model

<div class="wm-thesis" data-wm-reveal>
<span class="wm-thesis__mark">Thesis</span>
<p>Construction already has a world model. BIM shows the interface is the hard part.</p>
</div>

BIM showed the model was never the bottleneck. A rich picture of the building still loses when people cannot use it day to day.

The new learned models will hit the same wall unless someone figures out how people actually see them and put them to work. That open question is the exciting part.

---

## Sources

**Quotes and posts**
- @wesg52, 5 Oct 2023. https://x.com/wesg52/status/1709551516577902782
- @phillip_isola, 15 May 2024. https://x.com/phillip_isola/status/1790488967827108304
- @theworldlabs, 12 Nov 2025. https://x.com/theworldlabs/status/1988653082872631738
- Paraska, O. (2020). "Intelligent content filtering." https://shoniko.com/posts/icf/

**Research and results**
- Gurnee, W. & Tegmark, M. (2023). "Language Models Represent Space and Time." https://arxiv.org/abs/2310.02207
- Huh, M. et al. (2024). "The Platonic Representation Hypothesis." https://arxiv.org/abs/2405.07987
- Cheng, V. et al. (25 Nov 2026). "Plato's Key." https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key
- Google DeepMind (5 Aug 2025). "Genie 3." https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
- Li, F.-F. (10 Nov 2025). "From Words to Worlds." https://drfeifei.substack.com/p/from-words-to-worlds-spatial-intelligence
- World Labs (12 Nov 2025). "Marble: A Multimodal World Model." https://worldlabs.ai/blog/marble-world-model
