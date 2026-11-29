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

Push a cup off a table and it falls. A ball that rolls behind a screen is still there. Push the table and the cup moves with it. People and animals pick that up by watching - a small world model, good enough to answer "what if?".

{{< wm-ladder >}}

## A dream of a game

In 2018 David Ha and Jürgen Schmidhuber trained an agent on a simple game. The agent learned a compressed picture of that world, then practiced inside its own dream of it. Nobody handed it a rule table. It learned a world it could roll forward - the same kind of "what if?" as the cup, only inside a machine.

## A board that appears from moves

Kenneth Li's Othello-GPT never saw a board. It only saw sequences of moves. A board still grew inside its activations - a usable picture of state from play alone. The model was predicting tokens. The structure underneath was a game world.

## Space and time from text

Gurnee and Tegmark found maps of space and time inside Llama-2. Cities and years arranged themselves in the network. No physics engine. No labeled globe. A world model forming from words.

{{< wm-x user="wesg52" id="1709551516577902782" author="Wes Gurnee (@wesg52)" date="5 October 2023" caption="Gurnee and Tegmark finding a map of the world inside Llama-2." >}}
Do language models have an internal world model? A sense of time? At multiple spatiotemporal scales? In a new paper with @tegmark we provide evidence that they do by finding a literal map of the world inside the activations of Llama-2!
{{< /wm-x >}}

## Worlds worth walking into

DeepMind's Genie 3 (August 2025) makes interactive worlds from a text prompt. Meta's V-JEPA 2 learns from a lot of video and can plan pick-and-place on robot arms in rooms it has not seen. The picture is no longer a board or a map of cities. It is a place that keeps going as someone moves through it.

The cup was a few objects and gravity. Genie and Marble are rooms with dynamics. Same idea. Bigger stage.

{{< wm-youtube id="PDKhUknuQDg" title="Genie 3: Creating dynamic worlds that you can navigate in real-time" caption="DeepMind's Genie 3: interactive worlds generated from a prompt." >}}

In November 2025 Fei-Fei Li wrote that language models remain "wordsmiths in the dark" and that spatial intelligence is the next frontier. Essay title: "From Words to Worlds." Words alone are a thin channel for rooms, tools and buildings.

{{< wm-x user="drfeifei" id="1987891210699379091" author="Fei-Fei Li (@drfeifei)" date="10 November 2025" caption="Fei-Fei Li on “From Words to Worlds” (10 Nov 2025)." >}}
AI’s next frontier is Spatial Intelligence, a technology that will turn seeing into reasoning, perception into action, and imagination into creation.
{{< /wm-x >}}

Two days later World Labs shipped Marble - a multimodal world model that builds editable 3D worlds from text, images, video or coarse layouts. The ladder has climbed from a cup to a navigable space.

{{< wm-x user="theworldlabs" id="1988653082872631738" author="World Labs (@theworldlabs)" date="12 November 2025" caption="World Labs introducing Marble (12 Nov 2025)." >}}
Introducing Marble by World Labs: a foundation for a spatially intelligent future.
{{< /wm-x >}}

## The pictures start to agree

Huh, Cheung, Wang and Isola (2024) found vision and language models agree more on similarity as they grow - the Platonic Representation Hypothesis. Later work translates embeddings across models. Stanford's "Plato's Key" (2026) maps one LLM's state into another with a rotation and a scale. A good world model looks less like a proprietary prize and more like shared equipment.

## Construction already has a model - a hand-built one

Before a building exists, someone has to price it. That early work is preconstruction. Estimators at general contractors (GCs - the firms that run the whole job) and specialty subcontractors (subs - one trade, like doors or drywall) measure from drawing sets - the plan pages, often hundreds of sheets. They count every door and measure every wall before the bid (the price offer) goes out. That measuring is takeoff. It is the cup question for a building that does not exist yet. What is here, and what happens to the price if this wall moves?

Construction has had BIM for decades - Building Information Modeling. A hand-built 3D model where every part is labeled, like writing a full encyclopedia of the building before anyone can ask a question. Usually authored in tools like Revit (the common software for drawing buildings in 3D). Close to a world model on paper. Built by people filling a fixed schema, not by learning from the sheets that already exist.

Adoption for takeoff stayed limited. At bid time the BIM model is often missing, late or too coarse. On most projects the signed drawings and specs are the contract. When a model and the sheets disagree, the sheets win. Mid-bid updates (addenda) keep landing on the PDFs. The encyclopedia is expensive. The deadline does not wait for it.

This is the same shape as symbolic AI vs connectionist AI. I wrote about that split in 2020 for ad blocking - rules people hand-write versus patterns learned from examples ([Intelligent content filtering](/posts/icf/)). Rich Sutton's bitter lesson says learning with more compute tends to beat hand-engineered knowledge over time. BIM sits on the ladder as the symbolic rung: authored, labeled, maintained by people. The learned rungs keep rising past it - models that pick up structure from drawings, specs, photos and addenda that already exist. Autodesk Research already talks about twins that mirror current state and world models that help rehearse what could happen next.

## The opportunity is the interface

Learned world models keep arriving from labs that do not wait on construction. Genie, Marble, V-JEPA, the usual language models. A learned model is closer to someone who has read thousands of drawing sets than to an encyclopedia written once by hand. I work on AI that reads those sheets at Togal.AI. I think interfaces to world models are the future. Construction should ride that wave and put them to work on drawings and takeoff, rather than try to own the model itself.

<div class="wm-thesis" data-wm-reveal>
<span class="wm-thesis__mark">Thesis</span>
<p>I think interfaces to world models are the future. Construction should ride that wave.</p>
</div>

What still needs solving is the layer that makes a number usable on a bid. Ask how much 5/8″ Type X is on level 2 (Type X is fire-rated drywall). Come back with a quantity, the sheets it came from and a confidence score. Ask what changed in Addendum 2. Show the delta. Estimators will not trust a quantity they cannot open. The model proposes. The estimator accepts, corrects or rejects. From the same drawings, a GC and a door sub need different numbers, and both can be right.

Dense PDFs, tiny symbols, schedules that disagree with the plan - that is the daily input. Scans are poor. Symbols vary by firm. The interface has to show sources and make review fast. That is why building the model by hand was never going to cover every bid, and why the scarce part is the asking layer around models that keep getting better from outside.

Do we need to own the world model - or just learn to ask it?

---

## Sources

**Quotes and posts**
- @drfeifei, 10 Nov 2025. https://x.com/drfeifei/status/1987891210699379091
- @theworldlabs, 12 Nov 2025. https://x.com/theworldlabs/status/1988653082872631738
- @wesg52, 5 Oct 2023. https://x.com/wesg52/status/1709551516577902782
- Paraska, O. (2020). "Intelligent content filtering." https://shoniko.com/posts/icf/

**Research and results**
- Ha, D. & Schmidhuber, J. (2018). "World Models." https://arxiv.org/abs/1803.10122
- Li, K. et al. (2023). "Emergent World Representations." https://arxiv.org/abs/2210.13382
- Gurnee, W. & Tegmark, M. (2023). "Language Models Represent Space and Time." https://arxiv.org/abs/2310.02207
- Google DeepMind (5 Aug 2025). "Genie 3." https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
- Meta FAIR (2025). "V-JEPA 2." https://arxiv.org/abs/2506.09985
- Li, F.-F. (10 Nov 2025). "From Words to Worlds." https://drfeifei.substack.com/p/from-words-to-worlds-spatial-intelligence
- World Labs (12 Nov 2025). "Marble: A Multimodal World Model." https://worldlabs.ai/blog/marble-world-model
- Huh, M. et al. (2024). "The Platonic Representation Hypothesis." https://arxiv.org/abs/2405.07987
- Cheng, V. et al. (25 Nov 2026). "Plato's Key." https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key
- Sutton, R. (2019). "The Bitter Lesson." http://www.incompleteideas.net/IncIdeas/BitterLesson.html
- Han, M. et al. (11 Sep 2026). "Why Construction Needs World Models." Autodesk Research. https://www.research.autodesk.com/blog/why-construction-needs-world-models/
