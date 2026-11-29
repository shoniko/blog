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
description: "I think world model interfaces are the future. Construction should ride that wave."
summary: "I think world model interfaces are the future. Construction should ride that wave."
custom_css:
  - "css/world-models.scss"
---

{{< wm-chrome >}}

People and animals build a picture of how the world works. Push a cup off a table and it falls. A ball that rolls behind a screen is still there and should come out the other side. Push the table and the cup on it moves too. That picture comes from watching things happen. It gets used constantly to predict what comes next.

AI researchers call that kind of picture a world model - a learned map of how an environment behaves, good enough to answer "what if?".

I work on AI that reads construction drawings at Togal.AI. Those drawings - "sheets" in the trade - are the plan pages for a building, often hundreds of them. Before a bid goes out (the price offer for the job), an estimator counts every door and measures every wall on those pages. That measuring is called takeoff. I think interfaces to world models are the future. More of these models keep showing up. Genie, V-JEPA, World Labs' Marble, the usual language models. Construction should ride that wave and put them to work on drawings, rather than try to own the model itself.

<div class="wm-thesis" data-wm-reveal>
<span class="wm-thesis__mark">Thesis</span>
<p>I think interfaces to world models are the future. Construction should ride that wave.</p>
</div>

## Machines that imagine

In 2018 David Ha and Jürgen Schmidhuber published "World Models." Their agent learned a compressed picture of a game and practiced inside its own dream of it.

{{< wm-original src="original/ha2018_world_model_overview.svg" alt="World Models agent overview: Vision V, Memory M, and Controller C" credit="David Ha & Jürgen Schmidhuber" href="https://worldmodels.github.io" license="CC BY 4.0" >}}
Ha and Schmidhuber's agent overview: vision, memory, and controller looping through a learned model of the game.
{{< /wm-original >}}

Same idea, bigger scale now. DeepMind's Genie 3 (August 2025) makes interactive worlds from a text prompt. Meta's V-JEPA 2 learns from a lot of video and can plan pick-and-place on robot arms in labs it has not seen. Cool demos. Also a reminder that the model layer is moving fast without waiting on construction to invent its own.

{{< wm-youtube id="PDKhUknuQDg" title="Genie 3: Creating dynamic worlds that you can navigate in real-time" caption="DeepMind's Genie 3 demo: interactive worlds generated from a prompt." >}}

{{< wm-genie >}}

## Spatial intelligence and World Labs

In November 2025 Fei-Fei Li wrote that language models remain "wordsmiths in the dark" and that spatial intelligence is the next frontier. Essay title: "From Words to Worlds." I think she is pointing at the right gap - words alone are a thin channel for buildings.

{{< wm-x user="drfeifei" id="1987891210699379091" author="Fei-Fei Li (@drfeifei)" date="10 November 2025" caption="Fei-Fei Li on “From Words to Worlds” (10 Nov 2025)." >}}
AI’s next frontier is Spatial Intelligence, a technology that will turn seeing into reasoning, perception into action, and imagination into creation.
{{< /wm-x >}}

Two days later World Labs shipped Marble - a multimodal world model that builds editable 3D worlds from text, images, video or coarse layouts.

{{< wm-x user="theworldlabs" id="1988653082872631738" author="World Labs (@theworldlabs)" date="12 November 2025" caption="World Labs introducing Marble (12 Nov 2025)." >}}
Introducing Marble by World Labs: a foundation for a spatially intelligent future.
{{< /wm-x >}}

Genie, V-JEPA, Marble and friends will keep improving outside construction. Autodesk Research already talks about twins that mirror current state and world models that help rehearse what could happen next. How timely for preconstruction - the phase before anyone builds, when the price still has to be figured out from drawings. I care less about which lab ships next. Can we connect whatever ships to drawings, bids and estimators?

## Skeptics were not wrong, and still...

Language models only predict the next word. Plenty of people said that could never make a real picture of the world. LeCun's 2022 line about the cup on the table is the cleanest version: no text explains it, so GPT-5000 never learns it.

{{< wm-quote class="wm-quote" >}}
"It's completely obvious to you that the object will be pushed with the table, right? Because it's sitting on it. Um, there's no text in the world, I believe, that explains this. And so if you train a machine as powerful as it could be, you know, your GPT-5000, or whatever it is, it's never gonna learn about this."

<footer>Yann LeCun, Lex Fridman Podcast #258, 22 January 2022 (<a href="https://lexfridman.com/yann-lecun-2/" target="_blank" rel="noopener">episode</a>, <a href="https://en.wikiquote.org/wiki/Yann_LeCun" target="_blank" rel="noopener">transcription</a>)</footer>
{{< /wm-quote >}}

{{< wm-table >}}

Fourteen months later GPT-4 stacked eggs under a laptop in words. Kenneth Li's Othello-GPT never saw a board and still grew one inside its activations. Gurnee and Tegmark found maps of space and time in Llama-2. Chollet called LLMs "100% memorization" - then o3 jumped on ARC. Sure, GPT-4 had images, and o3 burned a lot of compute. LeCun's lab still shows video models beat multimodal LLMs on object permanence. Scale keeps picking up structure. Grounding still lags. That gap is where interface work lives.

{{< wm-x user="wesg52" id="1709551516577902782" author="Wes Gurnee (@wesg52)" date="5 October 2023" caption="Gurnee and Tegmark's map of world cities inside Llama-2." >}}
Do language models have an internal world model? A sense of time? At multiple spatiotemporal scales? In a new paper with @tegmark we provide evidence that they do by finding a literal map of the world inside the activations of Llama-2!
{{< /wm-x >}}

{{< wm-perm >}}

## Models start to agree

Huh, Cheung, Wang and Isola (2024) found vision and language models agree more on similarity as they grow - the Platonic Representation Hypothesis. Later work translates embeddings across models. Stanford's "Plato's Key" (2026) maps one LLM's state into another with a rotation and a scale. I read that as: a good world model is heading toward standard equipment. Owning one is a weird goal. Asking it well is the harder part.

{{< wm-x user="phillip_isola" id="1790488967827108304" author="Phillip Isola (@phillip_isola)" date="15 May 2024" caption="Phillip Isola on the Platonic Representation Hypothesis." >}}
LLM performance vs alignment to DINOv2.
{{< /wm-x >}}

## Construction already tried the hand-built version

Before anything gets built, someone prices it. Estimators at general contractors (GCs - the firms that run the whole job) and specialty subcontractors (subs - the firms that do one trade, like doors or drywall) sit with those drawing sets under a bid deadline. Linear feet of wall. Door counts. Square feet of flooring. The usual grind across hundreds of pages.

Construction has had BIM for decades - Building Information Modeling. Think of a hand-built 3D model where every part is labeled, like writing a full encyclopedia of the building before you can ask a question. Every wall knows it is a wall, what it is made of, how long it is. Close to a world model on paper. A learned model is closer to someone who has read thousands of drawing sets and can answer from that experience.

Adoption for takeoff stayed limited. BIM asked people to author the model by hand, usually in tools like Revit (the common software for drawing buildings in 3D), for design and coordination. At bid time the model is often missing, late or too coarse. On most projects the signed drawings and specs are the contract. When a model and the sheets disagree, the sheets win.

This is the same shape as symbolic AI vs connectionist AI, if you squint. I wrote about that split years ago for ad blocking - rules you hand-write versus patterns you learn from examples ([Intelligent content filtering](/posts/icf/)). Are you familiar with Rich Sutton's bitter lesson? Learning with more compute tends to beat hand-engineered knowledge over time. I can't claim I live in a Revit file all day, but from the product side we see the cost of keeping an explicit schema alive. BIM and digital twins are useful. They are also expensive to maintain. Autodesk Research talks about twins that mirror current state and world models that help rehearse what could happen next. Architecture writers at CTS put it bluntly: BIM records an outcome. A world model would learn how environments change.

{{< wm-contrast >}}

On the left, people fill a fixed schema before and during design. The model goes stale or never shows up. On the right, the model is learned from drawings, specs, addenda (mid-bid document updates), photos - whatever already exists. It can show up the day the sheets land. The human job shifts to asking and checking.

Where a good BIM model already exists, treat it as one more source against the sheets. No need to wait for every project to arrive with a perfect hand-built model.

## What still needs solving

General models are catching up fast. Even so, they still stumble on dense sheets, tiny symbols, scale and cross-references from plan to schedule to spec. We still need scaffolding through a drawing set. More of that will move into the models over time. Purpose-built can be cheaper, faster or more compliant - but not necessarily better forever.

What does not arrive off the shelf is the layer that makes a number usable on a bid.

Ask the drawing set: how much 5/8″ Type X on level 2? (Type X is fire-rated drywall.) Come back with a quantity, the sheets it came from and a confidence score. Ask what changed in Addendum 2 and show the delta. Estimators will not trust a quantity they cannot open. The model proposes. The estimator accepts, corrects or rejects. Corrections stay in the record for the next revision. From the same drawings, a general contractor and a door sub need different numbers, and both can be right.

PDFs are still a strong adversary. Dense sheets, tiny symbols, arrows pointing at things, schedules that disagree with the plan - that is the daily input. Drawings are inconsistent. Scans are poor. Symbols vary by firm. That is why the interface has to show sources and make review fast - and why building the model by hand was never going to cover every bid.

At Togal we started with AI takeoff: detect and measure what is on the sheet. The interesting work now is the asking and checking layer around models that keep getting better from outside. Not a bet I would make that purpose-built beats general models forever.

Do we need to own the world model - or just learn to ask it?

---

## Sources

**Quotes and posts**
- Yann LeCun on Lex Fridman Podcast #258, 22 Jan 2022. https://lexfridman.com/yann-lecun-2/ ; transcription: https://en.wikiquote.org/wiki/Yann_LeCun
- @fchollet, 7 Feb 2024. https://x.com/fchollet/status/1755270681359716611
- Bender, E. M. & Koller, A. (2020). "Climbing towards NLU." ACL 2020. https://aclanthology.org/2020.acl-main.463/
- @drfeifei, 10 Nov 2025. https://x.com/drfeifei/status/1987891210699379091
- @theworldlabs, 12 Nov 2025. https://x.com/theworldlabs/status/1988653082872631738

**Research and results**
- Ha, D. & Schmidhuber, J. (2018). "World Models." https://arxiv.org/abs/1803.10122
- Google DeepMind (5 Aug 2025). "Genie 3." https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
- Meta FAIR (2025). "V-JEPA 2." https://arxiv.org/abs/2506.09985
- Bubeck, S. et al. (2023). "Sparks of AGI." https://arxiv.org/abs/2303.12712
- Li, K. et al. (2023). "Emergent World Representations." https://arxiv.org/abs/2210.13382
- Gurnee, W. & Tegmark, M. (2023). "Language Models Represent Space and Time." https://arxiv.org/abs/2310.02207
- Chollet, F. (20 Dec 2024). "OpenAI o3 Breakthrough High Score on ARC-AGI-Pub." https://arcprize.org/blog/oai-o3-pub-breakthrough
- Garrido, Q. et al. (2025). "Intuitive physics understanding emerges from self-supervised pretraining on natural videos." https://arxiv.org/abs/2502.11831
- Vafa, K. et al. (2024). "Evaluating the World Model Implicit in a Generative Model." https://arxiv.org/abs/2406.03689
- Huh, M. et al. (2024). "The Platonic Representation Hypothesis." https://arxiv.org/abs/2405.07987
- Jha, R. et al. (2025). "Harnessing the Universal Geometry of Embeddings." https://arxiv.org/abs/2505.12540
- Cheng, V. et al. (25 Nov 2026). "Plato's Key." https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key
- Li, F.-F. (10 Nov 2025). "From Words to Worlds." https://drfeifei.substack.com/p/from-words-to-worlds-spatial-intelligence
- World Labs (12 Nov 2025). "Marble: A Multimodal World Model." https://worldlabs.ai/blog/marble-world-model
- Sutton, R. (2019). "The Bitter Lesson." http://www.incompleteideas.net/IncIdeas/BitterLesson.html
- Han, M. et al. (11 Sep 2026). "Why Construction Needs World Models." Autodesk Research. https://www.research.autodesk.com/blog/why-construction-needs-world-models/
- CTS (Oxford). "Predicting Buildings That Don't Exist Yet." https://www.cts-oxford.org/insights/predicting-buildings-world-models/
