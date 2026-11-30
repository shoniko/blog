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
description: "Learned world models keep getting richer. Construction already has a hand-built one in BIM. The opportunity is the interface."
summary: "Learned world models keep getting richer. Construction already has a hand-built one in BIM. The opportunity is the interface."
custom_css:
  - "css/world-models.scss"
---

{{< wm-chrome >}}

A cup leaves the edge of a table and falls. A ball that rolls behind a screen is still there. People and animals pick that up in stages. First they notice patterns - cups fall when they leave the edge. Then they try things. Nudge the table and watch what rides along. Later they can imagine a nudge that never happened. What would have moved if the table had stayed still?

That last question needs a picture of how the world behaves. AI researchers call that kind of picture a world model - a learned map good enough to answer "what if?". The test is whether the picture still works when someone intervenes, or when the question is about a path not taken.

Judea Pearl drew the same climb as three rungs of causation in [The Book of Why](https://bayes.cs.ucla.edu/WHY/) (2018). Rung 1 is association - seeing that cups fall with the edge. Rung 2 is intervention - doing something and watching what changes. Rung 3 is counterfactuals - imagining what would have happened. A short technical account is [The Seven Tools of Causal Inference](https://arxiv.org/abs/1801.04016). A useful world model has to climb that ladder too. The rest of this post climbs with it - seeing, then doing, then imagining - until the question lands on buildings. The order is about capability, not publication year.

{{< wm-ladder >}}

## Space and time from text

This is Pearl's first rung - seeing, association from observation.

Gurnee and Tegmark found maps of space and time inside Llama-2. Cities and years arranged themselves in the network. No physics engine. No labeled globe. A picture of the world forming from words alone. Paper: [Language Models Represent Space and Time](https://arxiv.org/abs/2310.02207).

{{< wm-x user="wesg52" id="1709551516577902782" author="Wes Gurnee (@wesg52)" date="5 October 2023" caption="Gurnee and Tegmark finding a map of the world inside Llama-2." >}}
Do language models have an internal world model? A sense of time? At multiple spatiotemporal scales? In a new paper with @tegmark we provide evidence that they do by finding a literal map of the world inside the activations of Llama-2!
{{< /wm-x >}}

## The pictures start to agree

Still Pearl's first rung - shared pictures from observation, as models scale.

Huh, Cheung, Wang and Isola (2024) found vision and language models agree more on similarity as they grow - the [Platonic Representation Hypothesis](https://arxiv.org/abs/2405.07987). Stanford's ["Plato's Key"](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key) (2026) maps one LLM's state into another with a rotation and a scale. A good world model is looking more like shared equipment.

{{< wm-x user="phillip_isola" id="1790488967827108304" author="Phillip Isola (@phillip_isola)" date="15 May 2024" caption="Phillip Isola on the Platonic Representation Hypothesis." >}}
LLM performance vs alignment to DINOv2.
{{< /wm-x >}}

{{< wm-plato >}}

## Worlds worth walking into

This is Pearl's second rung - doing. The model answers what happens if someone acts.

DeepMind's Genie 3 (August 2025) makes interactive worlds from a text prompt. Meta's [V-JEPA 2](https://arxiv.org/abs/2506.09985) learns from video and plans pick-and-place on robot arms in rooms it has not seen - action-conditioned prediction. The picture is a place that keeps going as someone moves through it.

{{< wm-youtube id="PDKhUknuQDg" title="Genie 3: Creating dynamic worlds that you can navigate in real-time" caption="DeepMind's Genie 3: interactive worlds generated from a prompt. Blog: https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/" >}}

In November 2025 Fei-Fei Li wrote that language models remain "wordsmiths in the dark" and that spatial intelligence is the next frontier. Essay: ["From Words to Worlds."](https://drfeifei.substack.com/p/from-words-to-worlds-spatial-intelligence)

{{< wm-x user="drfeifei" id="1987891210699379091" author="Fei-Fei Li (@drfeifei)" date="10 November 2025" caption="Fei-Fei Li on “From Words to Worlds” (10 Nov 2025)." >}}
AI’s next frontier is Spatial Intelligence, a technology that will turn seeing into reasoning, perception into action, and imagination into creation.
{{< /wm-x >}}

Two days later World Labs shipped Marble - editable 3D worlds from text, images, video or coarse layouts. Blog: [Marble](https://worldlabs.ai/blog/marble-world-model).

{{< wm-x user="theworldlabs" id="1988653082872631738" author="World Labs (@theworldlabs)" date="12 November 2025" caption="World Labs introducing Marble (12 Nov 2025)." >}}
Introducing Marble by World Labs: a foundation for a spatially intelligent future.
{{< /wm-x >}}

## A dream of a game

This is Pearl's third rung - imagining. The agent practices paths that never happened in the real game.

In 2018 David Ha and Jürgen Schmidhuber trained an agent on a simple game. The agent learned a compressed picture of that world, then practiced inside its own dream of it. Nobody handed it a rule table. It rolled the world forward in imagination. The date is earlier than Genie. The capability sits higher on Pearl's ladder. Paper and interactive write-up: [World Models](https://worldmodels.github.io).

{{< wm-original src="original/ha2018_world_model_overview.svg" alt="World Models agent overview: Vision V, Memory M, and Controller C" credit="David Ha & Jürgen Schmidhuber" href="https://worldmodels.github.io" license="CC BY 4.0" >}}
Ha and Schmidhuber's agent overview: vision, memory, and controller looping through a learned model of the game.
{{< /wm-original >}}

## Construction already has a model - a hand-built one

Construction meets Pearl's third rung with a symbolic model - what-if answers from rules people wrote by hand.

Before a building exists, someone has to price it. That early work is preconstruction. Estimators at general contractors (GCs - the firms that run the whole job) and specialty subcontractors (subs - one trade, like doors or drywall) measure from drawing sets - the plan pages, often hundreds of sheets. They count every door and measure every wall before the bid (the price offer) goes out. That measuring is takeoff. It asks the same kind of question as the cup. What is here, and what would the price have been if this wall moved?

Construction has had BIM for decades - Building Information Modeling. A hand-built 3D model where every part is labeled, like writing a full encyclopedia of the building before anyone can ask a question. Usually authored in tools like Revit (the common software for drawing buildings in 3D). Built by people filling a fixed schema. It answers many what-if questions by explicit rules.

Adoption for takeoff stayed limited. At bid time the BIM model is often missing, late or too coarse. On most projects the signed drawings and specs are the contract. When a model and the sheets disagree, the sheets win. Mid-bid updates (addenda) keep landing on the PDFs. The encyclopedia is expensive. The deadline does not wait for it.

This is the same shape as symbolic AI vs connectionist AI. I wrote about that split in 2020 for ad blocking - rules people hand-write versus patterns learned from examples ([Intelligent content filtering](/posts/icf/)). Rich Sutton's bitter lesson says learning with more compute tends to beat hand-engineered knowledge over time. BIM sits aside on the ladder as the symbolic rung. The learned rungs keep rising past it.

Learned models also get multimodality for free - drawings, photos, specs, video and text in one picture - and they improve because labs outside construction keep shipping. That does not erase symbolic models. A learned model may well learn to operate BIM as a tool, the way people already open a Revit file when one exists, instead of replacing it overnight.

## How people work with the model

Learned world models keep arriving from labs that do not wait on construction. Genie, Marble, V-JEPA, the usual language models. A learned model is closer to someone who has read thousands of drawing sets than to an encyclopedia written once by hand. I work on AI that reads those sheets at Togal.AI. Construction should put them to work on drawings and takeoff, rather than try to own the model itself.

<div class="wm-thesis" data-wm-reveal>
<span class="wm-thesis__mark">Thesis</span>
<p>I think interfaces to world models are the future. Construction should ride that wave.</p>
</div>

What still needs inventing is the surface people use with a specialist world model of a building - presentation, walking through its reasoning, and putting corrections back into the record. Asking is only one part of that work.

Some of that will look familiar. An estimator asks how much 5/8″ Type X is on level 2 (Type X is fire-rated drywall), gets a quantity with the sheets it came from and a confidence score, then accepts, corrects or rejects. From the same drawings a GC and a door sub need different numbers, and both can be right. Dense PDFs and tiny symbols stay the daily input, so sources and fast review stay mandatory.

Some of it will look new. A 3D view of the job spoken to in plain language. A model that redraws the building as it thinks. Interfaces nobody has named yet, because the models that make them useful are still climbing both ladders.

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
- Pearl, J. & Mackenzie, D. (2018). "The Book of Why." https://bayes.cs.ucla.edu/WHY/
- Pearl, J. (2018). "The Seven Tools of Causal Inference." https://arxiv.org/abs/1801.04016
- Gurnee, W. & Tegmark, M. (2023). "Language Models Represent Space and Time." https://arxiv.org/abs/2310.02207
- Huh, M. et al. (2024). "The Platonic Representation Hypothesis." https://arxiv.org/abs/2405.07987
- Cheng, V. et al. (25 Nov 2026). "Plato's Key." https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key
- Google DeepMind (5 Aug 2025). "Genie 3." https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
- Meta FAIR (2025). "V-JEPA 2." https://arxiv.org/abs/2506.09985
- Li, F.-F. (10 Nov 2025). "From Words to Worlds." https://drfeifei.substack.com/p/from-words-to-worlds-spatial-intelligence
- World Labs (12 Nov 2025). "Marble: A Multimodal World Model." https://worldlabs.ai/blog/marble-world-model
- Ha, D. & Schmidhuber, J. (2018). "World Models." https://worldmodels.github.io · https://arxiv.org/abs/1803.10122
- Sutton, R. (2019). "The Bitter Lesson." http://www.incompleteideas.net/IncIdeas/BitterLesson.html
