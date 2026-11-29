---
title: "World Models"
date: 2026-11-29
author: "Oleksandr Paraska"
draft: false
tags:
  - AI
  - world models
  - construction
  - BIM
description: "More world models are coming. Construction should ride that wave by building interfaces, not by trying to own the model."
summary: "More world models are coming. Construction should ride that wave by building interfaces, not by trying to own the model."
custom_css:
  - "css/world-models.scss"
---

People and animals build a quiet picture of how the world works. Push a cup off a table and it falls. A ball that rolls behind a screen is still there and should come out the other side. Push the table, and the cup on it moves too. That picture is not a recited list of facts. It comes from watching things happen, and it is used constantly to predict what comes next.

AI researchers call that kind of picture a **world model**: a learned map of how an environment behaves, good enough to forecast the next step and to answer "what if?" questions.

I am the CTO of Togal.AI. We work on AI for construction takeoff and preconstruction: the phase where estimators measure quantities from drawings and figure out what a building will cost before anyone builds it. My view is simple. **Interfaces to world models are the future.** More and more capable world models are arriving (language models, Genie, V-JEPA, World Labs' Marble, and others). Construction should ride that wave and learn how to put them to work, rather than trying to build or own the underlying model.

## Machines that imagine

The idea of giving a machine a world model is not new. In 2018, David Ha and Jürgen Schmidhuber published "World Models." Their agent learned a compressed picture of a video game and practiced inside its own "dream" of that game.

{{< wm-original src="original/ha2018_world_model_overview.svg" alt="World Models agent overview: Vision V, Memory M, and Controller C" credit="David Ha & Jürgen Schmidhuber" href="https://worldmodels.github.io" license="CC BY 4.0" >}}
Ha and Schmidhuber's agent overview: vision, memory, and controller looping through a learned model of the game.
{{< /wm-original >}}

The same idea now runs at much larger scale. Google DeepMind's Genie 3 (August 2025) generates interactive worlds from a text prompt. Meta's V-JEPA 2 learns from over a million hours of video and, with a little robot data, can plan pick-and-place actions in labs it has never seen.

{{< wm-youtube id="PDKhUknuQDg" title="Genie 3: Creating dynamic worlds that you can navigate in real-time" caption="DeepMind's Genie 3 demo: interactive worlds generated from a prompt." >}}

{{< wm-genie >}}

These systems share an internal picture of how a world works, one that can be queried. That picture is becoming a commodity layer. The differentiation, for most industries, will sit above it.

## Spatial intelligence, Fei-Fei Li, and World Labs

In November 2025, Fei-Fei Li argued that language models remain "wordsmiths in the dark; eloquent but inexperienced, knowledgeable but ungrounded," and that spatial intelligence (understanding, generating, and acting in three-dimensional space) is AI's next frontier. She laid this out in her essay "From Words to Worlds."

{{< wm-x user="drfeifei" id="1987891210699379091" author="Fei-Fei Li (@drfeifei)" date="10 November 2025" caption="Fei-Fei Li introducing “From Words to Worlds: Spatial Intelligence is AI’s Next Frontier” (10 Nov 2025)." >}}
AI’s next frontier is Spatial Intelligence, a technology that will turn seeing into reasoning, perception into action, and imagination into creation.
{{< /wm-x >}}

Two days later, her company World Labs released Marble, a multimodal world model that creates persistent, editable 3D worlds from text, images, video, or coarse 3D layouts, with exports as Gaussian splats, meshes, or video.

{{< wm-x user="theworldlabs" id="1988653082872631738" author="World Labs (@theworldlabs)" date="12 November 2025" caption="World Labs introducing Marble, its multimodal 3D world-generation model (12 Nov 2025)." >}}
Introducing Marble by World Labs: a foundation for a spatially intelligent future.
{{< /wm-x >}}

Genie, V-JEPA, Marble, and others will keep improving. Autodesk Research has already framed the same shift for construction: digital twins describe current state; world models aim to help teams rehearse what could happen next. The pattern I care about is not which lab wins. It is that strong world models will keep arriving from outside construction. The job for our industry is to connect them to drawings, bids, and estimators.

## Learning a world from text alone

Large language models are trained to predict the next word. Many serious researchers argued that this could never produce a real picture of the world. Three moments show how that argument played out, and why the skeptics still matter.

**"Your GPT-5000 … is never gonna learn about this."** In January 2022, Yann LeCun described putting an object on a table and pushing the table:

{{< wm-quote class="wm-quote" >}}
"It's completely obvious to you that the object will be pushed with the table, right? Because it's sitting on it. Um, there's no text in the world, I believe, that explains this. And so if you train a machine as powerful as it could be, you know, your GPT-5000, or whatever it is, it's never gonna learn about this."

<footer>Yann LeCun, Lex Fridman Podcast #258, 22 January 2022 (<a href="https://lexfridman.com/yann-lecun-2/" target="_blank" rel="noopener">episode</a>, <a href="https://en.wikiquote.org/wiki/Yann_LeCun" target="_blank" rel="noopener">transcription</a>)</footer>
{{< /wm-quote >}}

Fourteen months later, Microsoft researchers asked GPT-4 how to stack a book, 9 eggs, a laptop, a bottle and a nail "in a stable manner." It used the book as a base, arranged the eggs in a grid, and laid the closed laptop on top as a platform.

{{< wm-table >}}

**"No way to learn meaning."** In 2020, Emily Bender and Alexander Koller argued that "a system trained only on form has a priori no way to learn meaning." In 2023, Kenneth Li and colleagues trained a small GPT-style model on nothing but lists of Othello moves. It never saw a board. Researchers could still read the board out of its internal state, and editing that board changed its next moves. The same year, Wes Gurnee and Max Tegmark found maps of space and time inside Llama-2.

{{< wm-x user="wesg52" id="1709551516577902782" author="Wes Gurnee (@wesg52)" date="5 October 2023" caption="Gurnee and Tegmark's map of world cities, read out of Llama-2's activations." >}}
Do language models have an internal world model? A sense of time? At multiple spatiotemporal scales? In a new paper with @tegmark we provide evidence that they do by finding a literal map of the world inside the activations of Llama-2!
{{< /wm-x >}}

{{< wm-x user="ke_li_2021" id="1584988721627430913" author="Kenneth Li (@ke_li_2021)" date="26 October 2022" caption="Kenneth Li's probe geometry for Othello-GPT: the board structure that shows up inside the network." >}}
Othello-GPT probe geometry from the author's thread.
{{< /wm-x >}}

**"100% memorization."** In February 2024, François Chollet posted: "LLMs = 100% memorization. There is no other mechanism at work." His ARC-AGI puzzles were built so memorization would not help, and GPT-family models scored in the single digits. In December 2024, OpenAI's o3 scored 75.7% on ARC-AGI-1's semi-private set, and 87.5% with far more compute. Chollet called it "a surprising and important step-function increase in AI capabilities."

None of those skeptics was simply wrong. GPT-4 was trained on images as well as text. o3's top ARC score used far more compute than its standard run. LeCun's lab later showed that a video model learns object permanence on tests where multimodal language models scored near chance. Vafa and colleagues showed that a model can pass world-model tests while its inner map is less coherent than it looks. The fair lesson is not that language models already *are* complete world models. It is that scale keeps picking up more structure than skeptics expected, while grounding and checking still matter.

{{< wm-perm >}}

{{< wm-x user="garridoq_" id="1891885225342390520" author="Quentin Garrido (@garridoq_)" date="18 February 2025" caption="Garrido et al.: prediction error spikes when a ball vanishes behind the screen. Object permanence as surprise." >}}
Intuitive physics understanding emerges from self-supervised pretraining on natural videos.
{{< /wm-x >}}

## Different models, same picture

If many models each build a world model, do they each build a different one? So far, the evidence points toward convergence.

In 2024, Minyoung Huh, Brian Cheung, Tongzhou Wang and Phillip Isola published "The Platonic Representation Hypothesis." As vision and language models get larger, they increasingly agree on which things are similar. The authors argue this is heading toward "a shared statistical model of reality."

{{< wm-x user="phillip_isola" id="1790488967827108304" author="Phillip Isola (@phillip_isola)" date="15 May 2024" caption="Phillip Isola on the Platonic Representation Hypothesis: as models scale, vision and language representations align." >}}
LLM performance vs alignment to DINOv2.
{{< /wm-x >}}

{{< wm-plato >}}

{{< wm-illus-cap >}}
Illustration (conceptual, not data). As models grow, concepts from a vision model and a language model settle into more similar arrangements. Based on the idea in Huh et al. (2024).
{{< /wm-illus-cap >}}

Follow-ups are concrete. In 2025, researchers translated text embeddings between models with no paired data. In November 2026, Stanford's Hazy Research published "Plato's Key": a single rotation and one scale factor let one large language model use another's internal state as its own.

That is why I am not interested in owning "the" building world model as a moat. If representations converge, a good world model becomes standard equipment. The scarce skill is asking it the right questions, grounding answers in contract documents, and fitting the answer to who is bidding.

## Construction already tried a hand-built world model

Before anything gets built, someone has to work out what it will cost. Estimators do that work at general contractors and at specialty subcontractors (drywall, flooring, doors, concrete, and so on). A core part of the job is takeoff: measuring every quantity on the drawings that has to be bought and installed, usually from 2D PDF drawing sets under a bid deadline.

Construction has had its own version of a world model for decades: **BIM**, or Building Information Modeling. A BIM model is a digital 3D model where every element is an object that knows what it is: a wall knows it is a wall, what it is made of, and how long it is. The promise was a single source of truth, with quantities pulled from the model instead of measured by hand.

That idea is close to what AI researchers mean by a world model. Adoption for takeoff still stayed limited. The reason is not a mystery. BIM asked people to build the model by hand, usually for design and coordination, and the result was often missing, late, or too coarse when estimators needed it. On most projects the signed 2D drawings and specs remain the legal contract. When a model and the sheets disagree, the sheets win.

## Hand-authored models vs models that learn

Rich Sutton's "bitter lesson" is that methods which lean on more compute and learning tend to beat carefully hand-engineered knowledge over time. BIM, digital twins, and other explicit schemas are valuable. They are also expensive to keep alive. Autodesk Research draws a related line for construction: a twin can mirror current state; a world model aims to help people explore what could happen next. Architecture writers at CTS make a parallel point: BIM records an outcome, while a world model would learn how environments change.

The contrast that matters for preconstruction looks like this.

{{< wm-contrast >}}

On the left, people author the model from a fixed schema, before and during design. The model goes stale or stays missing on many projects. On the right, the model is learned from whatever already exists (drawings, photos, specs, past projects). It can be available on any project that has documents. The human role shifts from authoring geometry to asking questions and checking answers.

That does not mean BIM disappears. Where a good BIM model already exists, it becomes one more source to check against the sheets. It means construction should stop waiting for every project to arrive with a perfect hand-built model before AI can help.

## What a world-model interface looks like in preconstruction

Here is the part I want to be concrete about. If foundation models keep getting better at buildings, the durable product work is the interface layer around them:

- **Ask the drawing set.** "How much 5/8″ Type X on level 2?" (Type X is fire-rated drywall.) The answer should come with a quantity, the sheets it came from, and a confidence score.
- **What-if on scope.** "What changed in Addendum 2?" or "If we switch this corridor to Type X, what moves in the takeoff?" The interface should show the delta, not a blank slate.
- **Traceability.** Every number points back to a sheet, schedule, or spec section. Estimators will not trust a quantity they cannot open.
- **Review, not authorship.** The model proposes. The estimator accepts, corrects, or rejects. Corrections become part of the record.
- **Fit to the bidder.** From the same drawings, a general contractor and a door sub need different numbers, and both can be right. The interface has to know whose bid it is working on.

Today, general models still stumble on dense sheets, tiny symbols, scale, and cross-references. Scaffolding that gets them through a drawing set is still necessary. Over time, more of that scaffolding will move into the models themselves. What will not arrive off the shelf is trustworthiness for a bid: grounding, change tracking, confidence, review, and customer fit.

## The honest limits

Any construction world model will be wrong sometimes. Drawings are inconsistent, scans are poor, symbols vary by firm. Show confidence and sources, and make review fast. Trust is earned one bid at a time.

## Where this leaves us

More world models are coming. Language, video, and spatial systems will keep improving, often outside construction. Construction already tried the hand-authored version with BIM. The next move is not to rebuild that moat. It is to put learned models to work on the documents estimators already have, and to build interfaces that make answers checkable.

At Togal, we started with AI takeoff: detecting and measuring what is on the sheet. We are building toward that interface: grounded in the drawings, honest about confidence, aware of every revision, and correctable by the estimator who owns the number.

---

## Sources

**Quotes and posts**
- Yann LeCun on Lex Fridman Podcast #258, 22 Jan 2022. https://lexfridman.com/yann-lecun-2/ ; transcription: https://en.wikiquote.org/wiki/Yann_LeCun
- @fchollet, 7 Feb 2024. https://x.com/fchollet/status/1755270681359716611
- Bender, E. M. & Koller, A. (2020). "Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data." ACL 2020. https://aclanthology.org/2020.acl-main.463/
- @drfeifei, 10 Nov 2025. https://x.com/drfeifei/status/1987891210699379091
- @theworldlabs, 12 Nov 2025. https://x.com/theworldlabs/status/1988653082872631738

**Research and results**
- Ha, D. & Schmidhuber, J. (2018). "World Models." https://arxiv.org/abs/1803.10122
- Google DeepMind (5 Aug 2025). "Genie 3: A new frontier for world models." https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
- Meta FAIR (2025). "V-JEPA 2." https://arxiv.org/abs/2506.09985
- Bubeck, S. et al. (2023). "Sparks of Artificial General Intelligence: Early experiments with GPT-4." https://arxiv.org/abs/2303.12712
- Li, K. et al. (2023). "Emergent World Representations." ICLR 2023. https://arxiv.org/abs/2210.13382
- Gurnee, W. & Tegmark, M. (2023). "Language Models Represent Space and Time." https://arxiv.org/abs/2310.02207
- Chollet, F. (20 Dec 2024). "OpenAI o3 Breakthrough High Score on ARC-AGI-Pub." https://arcprize.org/blog/oai-o3-pub-breakthrough
- Garrido, Q. et al. (2025). "Intuitive physics understanding emerges from self-supervised pretraining on natural videos." https://arxiv.org/abs/2502.11831
- Vafa, K. et al. (2024). "Evaluating the World Model Implicit in a Generative Model." NeurIPS 2024. https://arxiv.org/abs/2406.03689
- Huh, M., Cheung, B., Wang, T. & Isola, P. (2024). "The Platonic Representation Hypothesis." ICML 2024. https://arxiv.org/abs/2405.07987
- Jha, R., Zhang, C., Shmatikov, V. & Morris, J. X. (2025). "Harnessing the Universal Geometry of Embeddings." https://arxiv.org/abs/2505.12540
- Cheng, V., Liu, J., Yau, M. & Ré, C. (25 Nov 2026). "Plato's Key." Hazy Research. https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key
- Li, F.-F. (10 Nov 2025). "From Words to Worlds: Spatial Intelligence is AI's Next Frontier." https://drfeifei.substack.com/p/from-words-to-worlds-spatial-intelligence
- World Labs (12 Nov 2025). "Marble: A Multimodal World Model." https://worldlabs.ai/blog/marble-world-model
- Sutton, R. (2019). "The Bitter Lesson." http://www.incompleteideas.net/IncIdeas/BitterLesson.html
- Han, M., Lau, D., Yang, X. & Bartzis, Y. (11 Sep 2026). "Why Construction Needs World Models." Autodesk Research. https://www.research.autodesk.com/blog/why-construction-needs-world-models/
- CTS (Oxford). "Predicting Buildings That Don't Exist Yet: World Models and Architecture." https://www.cts-oxford.org/insights/predicting-buildings-world-models/
