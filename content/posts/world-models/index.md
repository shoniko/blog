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
description: "What they are, how AI learned to build them, and what that means for the way buildings get priced."
summary: "What they are, how AI learned to build them, and what that means for the way buildings get priced."
custom_css:
  - "css/world-models.scss"
---

People and animals build a quiet picture of how the world works. Push a cup off a table and it falls. A ball that rolls behind a screen is still there and should come out the other side. Push the table, and the cup on it moves too. That picture is not a recited list of facts. It comes from watching things happen, and it is used constantly to predict what comes next.

AI researchers call that kind of picture a world model: a learned map of how an environment behaves, good enough to forecast the next step and to answer "what if?" questions.

This post is about how machines started building world models, and why that matters for pricing a building before anyone builds it. Buildings come later. First, the machines.

## Machines that imagine

The idea is not new. In 2018, David Ha and Jürgen Schmidhuber published "World Models." Their agent learned a compressed picture of a video game and practiced inside its own "dream" of that game.

{{< wm-original src="original/ha2018_world_model_overview.svg" alt="World Models agent overview: Vision V, Memory M, and Controller C" credit="David Ha & Jürgen Schmidhuber" href="https://worldmodels.github.io" license="CC BY 4.0" >}}
Ha and Schmidhuber's agent overview: vision, memory, and controller looping through a learned model of the game.
{{< /wm-original >}}

The same idea now runs at much larger scale. Google DeepMind's Genie 3 (August 2025) generates interactive worlds from a text prompt. Meta's V-JEPA 2 learns from over a million hours of video and, with a little robot data, can plan pick-and-place actions in labs it has never seen.

{{< wm-youtube id="PDKhUknuQDg" title="Genie 3: Creating dynamic worlds that you can navigate in real-time" caption="DeepMind's Genie 3 demo: interactive worlds generated from a prompt." >}}

{{< wm-genie >}}

What these systems share with people is an internal picture of how a world works, one that can be queried.

## Learning a world from text alone

Here is the surprise. Large language models are trained to do one thing: predict the next word. Many serious researchers argued that this could never produce a real picture of the world. Three moments show how that argument played out.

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

None of those skeptics was simply wrong. GPT-4 was trained on images as well as text, and o3's top ARC score used 172 times more compute than its standard run. LeCun's lab later showed that a video model learns object permanence on tests where multimodal language models scored near chance. Vafa and colleagues showed that a model can pass world-model tests while its inner map is less coherent than it looks. Still, the direction tracks scale: more data and compute, more of the world picked up.

{{< wm-x user="keyonV" id="1803838591371555252" author="Keyon Vafa (@keyonV)" date="20 June 2024" caption="Vafa et al.: a reconstructed map of Manhattan that looks right until inspected more closely. The inner map can fool a test." >}}
Reconstructed map of Manhattan from a transformer trained on taxi rides.
{{< /wm-x >}}

{{< wm-perm >}}

{{< wm-x user="garridoq_" id="1891885225342390520" author="Quentin Garrido (@garridoq_)" date="18 February 2025" caption="Garrido et al.: prediction error spikes when a ball vanishes behind the screen. Object permanence as surprise." >}}
Intuitive physics understanding emerges from self-supervised pretraining on natural videos.
{{< /wm-x >}}

{{< wm-figure src="fig1_epoch_training_compute.png" alt="Training compute of notable AI models since 2010" >}}
Figure 1. Training compute for notable AI models, log scale. Dashed lines mark LeCun's "GPT-5000" remark and the release of GPT-4. Source: <a href="https://epoch.ai/data/notable-ai-models" target="_blank" rel="noopener">Epoch AI, Data on Notable AI Models</a>.
{{< /wm-figure >}}

## Different models, same picture

If many models each build a world model, do they each build a different one? So far, no.

In 2024, Minyoung Huh, Brian Cheung, Tongzhou Wang and Phillip Isola published "The Platonic Representation Hypothesis." As vision and language models get larger, they increasingly agree on which things are similar. The authors argue this is heading toward "a shared statistical model of reality."

{{< wm-x user="phillip_isola" id="1790488967827108304" author="Phillip Isola (@phillip_isola)" date="15 May 2024" caption="Phillip Isola on the Platonic Representation Hypothesis: as models scale, vision and language representations align." >}}
LLM performance vs alignment to DINOv2.
{{< /wm-x >}}

{{< wm-plato >}}

{{< wm-illus-cap >}}
Illustration (conceptual, not data). As models grow, concepts from a vision model and a language model settle into more similar arrangements. Based on the idea in Huh et al. (2024).
{{< /wm-illus-cap >}}

Follow-ups are concrete. In 2025, researchers translated text embeddings between models with no paired data. In November 2026, Stanford's Hazy Research published "Plato's Key": a single rotation and one scale factor let one large language model use another's internal state as its own. They tested 12 models from eight families.

So models keep building world models from data alone, and the strong ones seem to converge. A good world model is becoming standard equipment, not a secret any one company owns.

## Construction's first world model

Now to buildings.

Before anything gets built, someone has to work out what it will cost. That phase is preconstruction. Estimators do it at general contractors and at specialty subcontractors (drywall, flooring, doors, concrete, and so on). A core part of the job is takeoff: measuring every quantity on the drawings that has to be bought and installed. They work under bid deadlines, mostly from 2D PDF drawing sets.

Construction has had its own version of a world model for decades: BIM, or Building Information Modeling. A BIM model is a digital 3D model where every element is an object that knows what it is: a wall knows it is a wall, what it is made of, and how long it is. The promise was a single source of truth, with quantities pulled from the model instead of measured by hand.

That is close to what AI researchers mean by a world model. Adoption in preconstruction still stayed limited, lowest where takeoff happens: at the subcontractors.

{{< wm-figure src="fig2_hk_cic_2025_bim_uses.png" alt="BIM adoption by stakeholder in Hong Kong" >}}
Figure 2. In Hong Kong's 2025 survey, 36% of subcontractors reported active BIM use, versus more than 70% of developers, main contractors, and consultants. BIM for cost estimation trails coordination in every group. Source: <a href="https://km.hkacid.com/assets/bim-adoption-survey-2025.pdf" target="_blank" rel="noopener">Construction Industry Council (Hong Kong), BIM Adoption Survey 2025</a>.
{{< /wm-figure >}}

{{< wm-figure src="fig3_nz_bim_projects_2020_2021.png" alt="BIM use on projects in New Zealand" >}}
Figure 3. New Zealand shows the same gap: about half of subcontractor projects used BIM in 2021, against 70% for the wider industry. Source: <a href="https://www.eboss.co.nz/assets/BIM-Benchmark-Survey_2021.pdf" target="_blank" rel="noopener">EBOSS / BIM Acceleration Committee, BIM in New Zealand 2021</a>.
{{< /wm-figure >}}

These are regional surveys, so treat them as indicative. The reason is simple: BIM had the right idea, and it asked people to build the model by hand.

## Hand-built vs builds itself

A world model in the AI sense builds itself from what already exists. For a building, that means the drawings, the specs, and the addenda (official changes issued during bidding). That flips the four things that held BIM back.

| | BIM | Construction world model |
|---|---|---|
| **Who builds it** | A designer authors it in modeling software. The cost lands on someone other than the estimator. | Inferred from the drawings the bidder already has. |
| **When it exists** | At bid time it is often missing, late, or too coarse. | The day the drawings arrive. |
| **What it is grounded in** | Its own geometry, which can drift as changes come in. The 2D drawings are the contract. | The contract documents themselves. Every number points back to a sheet. |
| **How it is used** | A 3D object tree, plus a tool someone has to learn. | Ask in plain job language, see confidence, correct it. |

A few details matter. A BIM model exists because a designer made it in Revit or similar; the drywall or flooring estimator gets whatever falls out of that, if anything. Even when a model exists, it is often not detailed enough to price from. In a 2019 New Zealand survey of subcontractors, over half said they generally discard the design model and remodel it themselves, and only 5% agreed its detail was sufficient for construction.

On most projects the signed 2D drawings and specs are the legal contract. When a model and the sheets disagree, the sheets win. Estimators price the sheets and do not trust quantities they cannot trace. A world model is read from those documents, so every number can point back to a sheet, schedule, or spec. And instead of navigating a 3D object tree, estimators can ask in job language: how much 5/8″ Type X on level 2, and what changed in rev C? (Type X is fire-rated drywall; rev C is a later sheet revision.) The answer comes with a quantity, sources, and a confidence score they can correct.

{{< wm-iface >}}

{{< wm-illus-cap >}}
Illustration (conceptual). BIM: someone authors a model and a specialist queries it. World model interface: the model is inferred from the sheets, and a question comes back with a quantity, a source sheet, and a confidence.
{{< /wm-illus-cap >}}

So the bottleneck moves. With BIM, the hard part was building the model. With a world model, the hard part is asking the right questions and checking the answers.

## Why the interface is the part that matters

Here is the bet, and it is a bet: foundation models (large general-purpose AI models) will soon build decent world models of buildings off the shelf.

Today they still need help. Construction documents are dense, symbols are tiny, and cross-references from plan to schedule to spec are where general models stumble. Part of the job today is scaffolding that gets models through a drawing set. Over time, more of that will come from the models themselves.

What will not come off the shelf is the layer that makes a building world model trustworthy for preconstruction:

- **Grounding.** Every quantity traced to the sheet, schedule, or spec it came from.
- **Change tracking.** What a revision or addendum actually moved, in quantities.
- **Confidence.** Ambiguity surfaced, not hidden.
- **Review and correction.** Fast, inside the estimator's workflow, with the estimator making the final call.
- **Fit to the customer.** From the same drawings, a general contractor and a door sub need different numbers, and both can be right. The layer that adapts to who is asking matters more than a generic benchmark score.

A shared picture of reality does not know whose bid it is working on. The interface does. Where a good BIM model already exists, it becomes one more source to check against the sheets, not a competitor.

## The honest limits

Any construction world model will be wrong sometimes. Drawings are inconsistent, scans are poor, symbols vary by firm. Show confidence and sources, and make review fast. The model proposes, the estimator decides, and trust is earned one bid at a time.

## Where we're focused

People pick up world models by watching. Machines now do something similar from data, and the strong ones seem to converge. Construction tried to get there early with BIM, but asked people to build the model by hand, so it rarely existed when estimators needed it.

At Togal, we started with AI takeoff: detecting and measuring what is on the sheet. Now we are building the world model interface for preconstruction: grounded in the drawings, honest about confidence, aware of every revision, and correctable by the estimator who owns the number.

Construction had a world model for years. It just had to be built by hand. That is the part that is changing, and the interface is what we are working on.

---

## Sources

**Quotes and posts**
- Yann LeCun on Lex Fridman Podcast #258, 22 Jan 2022. https://lexfridman.com/yann-lecun-2/ ; transcription: https://en.wikiquote.org/wiki/Yann_LeCun
- @fchollet, 7 Feb 2024. https://x.com/fchollet/status/1755270681359716611
- Bender, E. M. & Koller, A. (2020). "Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data." ACL 2020. https://aclanthology.org/2020.acl-main.463/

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

**Data and surveys (figures)**
- Epoch AI. "Data on Notable AI Models," accessed 28 Nov 2026. https://epoch.ai/data/notable-ai-models
- Construction Industry Council (Hong Kong). "BIM Adoption Survey 2025." https://km.hkacid.com/assets/bim-adoption-survey-2025.pdf
- EBOSS / BIM Acceleration Committee. "BIM in New Zealand: an industry-wide view 2021." https://www.eboss.co.nz/assets/BIM-Benchmark-Survey_2021.pdf
- EBOSS / BIM Acceleration Committee. "BIM Subcontractor Survey 2019." https://www.eboss.co.nz/assets/Uploads/BIM-Subcontractor-Survey-2019.pdf
