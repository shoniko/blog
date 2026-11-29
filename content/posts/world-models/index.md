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

You carry a model of the world around in your head. You know that if you push a cup off the edge of a table, it will fall. You know that a ball that rolls behind a screen is still there, and that it should come out the other side. You know that if you push the table, the cup on it moves too. Nobody taught you these as facts. You picked them up by watching the world, and now you use them all day without thinking.

That internal picture is what AI researchers call a world model: a learned representation of how an environment works, good enough to predict what happens next and to answer "what if?" questions about it.

This post is about how machines started building world models, and why that matters for work most people never think about: figuring out what a building will cost before anyone builds it. I'll get to buildings. First, the machines.

## Machines that imagine

The idea of giving a machine a world model is not new. In 2018, David Ha and Jürgen Schmidhuber published a paper simply called "World Models." Their agent learned a compressed picture of a video game and could practice inside its own "dream" of it.

{{< wm-original src="original/ha2018_world_model_overview.svg" alt="World Models agent overview: Vision V, Memory M, and Controller C" credit="David Ha & Jürgen Schmidhuber" href="https://worldmodels.github.io" license="CC BY 4.0" >}}
Ha and Schmidhuber's agent overview — vision, memory, and controller looping through a learned model of the game.
{{< /wm-original >}}

Today this works at a much larger scale. Google DeepMind's Genie 3 (August 2025) generates interactive worlds from a text prompt that you can move around in. Meta's V-JEPA 2 learns from over a million hours of video and, with a small amount of robot data, can plan pick-and-place actions on robot arms in labs it has never seen.

{{< wm-youtube id="PDKhUknuQDg" title="Genie 3: Creating dynamic worlds that you can navigate in real-time" caption="DeepMind's Genie 3 demo — interactive worlds generated from a prompt." >}}

{{< wm-genie >}}

What these systems share with you is an internal picture of how a world works, which you can ask questions of.

## Learning a world from text alone

Here is where it gets surprising. Large language models, the systems behind chatbots, are trained to do one thing: predict the next word. Many serious researchers argued that this could never add up to a real picture of the world. Three moments show how that argument went.

**"Your GPT-5000 … is never gonna learn about this."** In January 2022, Yann LeCun described putting an object on a table and pushing the table:

{{< wm-quote class="wm-quote" >}}
"It's completely obvious to you that the object will be pushed with the table, right? Because it's sitting on it. Um, there's no text in the world, I believe, that explains this. And so if you train a machine as powerful as it could be, you know, your GPT-5000, or whatever it is, it's never gonna learn about this."

<footer>Yann LeCun, Lex Fridman Podcast #258, 22 January 2022 (<a href="https://lexfridman.com/yann-lecun-2/" target="_blank" rel="noopener">episode</a>, <a href="https://en.wikiquote.org/wiki/Yann_LeCun" target="_blank" rel="noopener">transcription</a>)</footer>
{{< /wm-quote >}}

Fourteen months later, Microsoft researchers asked GPT-4 how to stack a book, 9 eggs, a laptop, a bottle and a nail "in a stable manner." It put the book down as the base, arranged the eggs "in a 3 by 3 square" on top, and laid the closed laptop over them as a flat platform.

{{< wm-table >}}

**"No way to learn meaning."** In 2020, the linguists Emily Bender and Alexander Koller argued that "a system trained only on form has a priori no way to learn meaning." In 2023, Kenneth Li and colleagues trained a small GPT-style model on nothing but lists of Othello moves. It never saw a board. Yet researchers could read the board out of its internal state, and when they edited that internal board, the model's next moves changed to match. The same year, Wes Gurnee and Max Tegmark found internal maps of space and time inside Llama-2.

{{< wm-x user="wesg52" id="1709551516577902782" author="Wes Gurnee (@wesg52)" date="5 October 2023" caption="Gurnee &amp; Tegmark's map of world cities, read out of Llama-2's activations." >}}
Do language models have an internal world model? A sense of time? At multiple spatiotemporal scales? In a new paper with @tegmark we provide evidence that they do by finding a literal map of the world inside the activations of Llama-2!
{{< /wm-x >}}

{{< wm-x user="ke_li_2021" id="1584988721627430913" author="Kenneth Li (@ke_li_2021)" date="26 October 2022" caption="Kenneth Li's probe geometry for Othello-GPT — the board structure that shows up inside the network." >}}
Othello-GPT probe geometry from the author's thread.
{{< /wm-x >}}

{{< wm-othello >}}

{{< wm-illus-cap >}}
Illustration (conceptual). A model sees only a list of moves, yet a board can be read out of its internal state. Based on Li et al. (2023).
{{< /wm-illus-cap >}}

**"100% memorization."** In February 2024, François Chollet posted: "LLMs = 100% memorization. There is no other mechanism at work." His ARC-AGI puzzles were built so memorization would not help, and GPT-family models scored in the single digits. In December 2024, OpenAI's o3 scored 75.7% on ARC-AGI-1's semi-private set, and 87.5% with far more compute. Chollet called it "a surprising and important step-function increase in AI capabilities."

None of them was simply wrong. GPT-4 was trained on images as well as text, and o3's top ARC score used 172 times the compute of its standard run. LeCun's own lab later showed that a video model learns object permanence, the ball-behind-the-screen idea, on tests where multimodal language models scored close to chance. And Vafa and colleagues showed that a model can pass world-model tests while its inner map is far less coherent than it looks. Still, the direction tracks scale: more data and compute, more of the world picked up.

{{< wm-x user="keyonV" id="1803838591371555252" author="Keyon Vafa (@keyonV)" date="20 June 2024" caption="Vafa et al.: a reconstructed map of Manhattan that looks right until you look closer — the 'inner map' can fool a test." >}}
Reconstructed map of Manhattan from a transformer trained on taxi rides.
{{< /wm-x >}}

{{< wm-perm >}}

{{< wm-x user="garridoq_" id="1891885225342390520" author="Quentin Garrido (@garridoq_)" date="18 February 2025" caption="Garrido et al.: prediction error spikes when a ball vanishes behind the screen — object permanence as surprise." >}}
Intuitive physics understanding emerges from self-supervised pretraining on natural videos.
{{< /wm-x >}}

{{< wm-figure src="fig1_epoch_training_compute.png" alt="Training compute of notable AI models since 2010" >}}
Figure 1. Training compute for notable AI models, log scale. Dashed lines mark LeCun's "GPT-5000" remark and the release of GPT-4. Source: <a href="https://epoch.ai/data/notable-ai-models" target="_blank" rel="noopener">Epoch AI, Data on Notable AI Models</a>.
{{< /wm-figure >}}

## Different models, same picture

If many different models each build a world model, do they each build a different one? The evidence so far points the other way.

In 2024, Minyoung Huh, Brian Cheung, Tongzhou Wang and Phillip Isola published "The Platonic Representation Hypothesis." They found that as vision models and language models get larger, they increasingly agree on which things are similar to which. They argue this is heading toward "a shared statistical model of reality," a nod to Plato's idea of ideal forms behind the shadows on the cave wall.

The follow-ups are concrete. In 2025, Rishi Jha, John Morris and colleagues translated text embeddings (the internal number codes models use for meaning) between different models with no paired data at all. In November 2026, Hazy Research at Stanford published "Plato's Key": a single rotation and one scale factor let one LLM use another LLM's internal state as its own. Swap a donor model's "France" into a recipient prompted with "The capital of Germany is," and the recipient answers "Paris." They tested 12 models from eight families. My reaction at the time:

{{< wm-quote class="wm-quote wm-quote--tweet" >}}
"So is Neuralese like art for LLMs then?"

<footer><a href="https://x.com/shoniko/status/2125705518123553066" target="_blank" rel="noopener">@shoniko, 25 November 2026</a>, quoting Hazy Research's "Plato's Key"</footer>
{{< /wm-quote >}}

{{< wm-x user="phillip_isola" id="1790488967827108304" author="Phillip Isola (@phillip_isola)" date="15 May 2024" caption="Phillip Isola on the Platonic Representation Hypothesis — as models scale, vision and language representations align." >}}
LLM performance vs alignment to DINOv2.
{{< /wm-x >}}

{{< wm-plato >}}

{{< wm-illus-cap >}}
Illustration (conceptual, not data). As models grow, concepts from a vision model and a language model settle into more similar arrangements. Based on the idea in Huh et al. (2024).
{{< /wm-illus-cap >}}

Put together: models keep building world models from data alone, and the strong ones seem to converge on the same picture. A good world model is on its way to becoming a standard part of every frontier model, not a secret any one company owns.

## Construction's first world model

Now to buildings.

Before anything gets built, someone has to work out what it will cost. That phase is called preconstruction. The people who do it are estimators, at general contractors and at the specialty subcontractors who do drywall, flooring, doors, concrete and so on. A core part of their job is takeoff: going through the drawings and measuring every quantity that has to be bought and installed, from linear feet of wall to the number of doors to square feet of flooring to tons of rebar. They do it under bid deadlines, mostly from 2D PDF drawing sets.

Construction has had its own version of a world model for decades. It's called BIM, short for Building Information Modeling. A BIM model is a digital 3D model of the building where every element is an object that knows what it is: a wall knows it's a wall, what it's made of, and how long it is. The promise was a single source of truth for everyone on the project, and quantities you could pull straight out of the model instead of measuring them by hand.

That is close to what AI researchers mean by a world model. And yet adoption in preconstruction stayed limited. As I put it on X:

{{< wm-quote class="wm-quote wm-quote--tweet" >}}
"Construction had BIM which is kind of a world model for years now, with very limited adoption. World model interfaces will be a thing IMHO"

<footer><a href="https://x.com/shoniko/status/2126652850663272789" target="_blank" rel="noopener">@shoniko, 28 November 2026</a></footer>
{{< /wm-quote >}}

Adoption is lowest exactly where takeoff happens, at the subcontractors.

{{< wm-figure src="fig2_hk_cic_2025_bim_uses.png" alt="BIM adoption by stakeholder in Hong Kong" >}}
Figure 2. In Hong Kong's 2025 survey, 36% of subcontractors reported active BIM use, versus more than 70% of developers, main contractors, and consultants. BIM for cost estimation trails coordination in every group. Source: <a href="https://km.hkacid.com/assets/bim-adoption-survey-2025.pdf" target="_blank" rel="noopener">Construction Industry Council (Hong Kong), BIM Adoption Survey 2025</a>.
{{< /wm-figure >}}

{{< wm-figure src="fig3_nz_bim_projects_2020_2021.png" alt="BIM use on projects in New Zealand" >}}
Figure 3. New Zealand shows the same gap: about half of subcontractor projects used BIM in 2021, against 70% for the wider industry. Source: <a href="https://www.eboss.co.nz/assets/BIM-Benchmark-Survey_2021.pdf" target="_blank" rel="noopener">EBOSS / BIM Acceleration Committee, BIM in New Zealand 2021</a>.
{{< /wm-figure >}}

These are regional surveys, so treat them as indicative. But the reason behind them is simple. BIM had the right idea, and it asked people to build the model by hand.

## Hand-built vs builds itself

A world model in the AI sense builds itself from what already exists. For a building, that means the drawings, the specs, and the addenda (the official changes issued during bidding). That flips the four things that held BIM back.

| | BIM | Construction world model |
|---|---|---|
| **Who builds it** | A designer authors it in modeling software. The cost lands on someone other than the estimator. | Inferred from the drawings the bidder already has. |
| **When it exists** | At bid time it's often missing, late, or too coarse. | The day the drawings arrive. |
| **What it's grounded in** | Its own geometry, which can drift as changes come in. The 2D drawings are the contract. | The contract documents themselves. Every number points back to a sheet. |
| **How you use it** | A 3D object tree, plus a tool someone has to learn. | Ask in plain job language, see confidence, correct it. |

**Who builds it.** A BIM model exists because a designer made it in software like Revit, for their own purposes: design, coordination, producing drawings. The estimator at a drywall or flooring sub gets whatever falls out of that, if anything. A world model is read from documents the bidder already holds.

**When it exists.** Even when a model exists, it's often not detailed enough to price from. The industry calls this level of detail, or LOD. In a 2019 New Zealand survey of subcontractors, over half said they generally discard the design model and re-model it themselves, and only 5% agreed its level of detail was sufficient for construction. A world model can exist the day the drawing set lands.

**What it's grounded in.** On most projects the signed 2D drawings and specs are the legal contract. When a model and the sheets disagree, the sheets win. Addenda and revisions arrive as new sheets, and the model isn't always updated to match. So estimators price the sheets and don't trust quantities they can't trace. A world model is read from the contract documents, so every number can point back to the sheet, schedule, or spec section it came from.

**How you use it.** Using BIM means navigating a 3D tree of objects in specialist software, then exporting quantities. A world model can be asked in the language of the job: "How much 5/8″ Type X on level 2, and what changed in rev C?" (Type X is a fire-rated drywall board; rev C is a later revision of a sheet.) The answer comes back with a quantity, the sheets it came from, and how confident the system is. If it's wrong, the estimator corrects it, and the correction becomes part of the record.

{{< wm-iface >}}

{{< wm-illus-cap >}}
Illustration (conceptual). BIM: someone authors a model and a specialist queries it. World model interface: the model is inferred from the sheets, and a question comes back with a quantity, a source sheet, and a confidence.
{{< /wm-illus-cap >}}

So the bottleneck moves. With BIM, the hard part was building the model. With a world model, the hard part is asking it the right questions and checking its answers.

## Why the interface is the part that matters

Here is our bet, and I want to be clear it is a bet: foundation models, the large general-purpose AI models, will soon build decent world models of buildings off the shelf.

Today they still need a lot of help. In late 2023 I wrote on X: "We work with construction documents and it is not able to understand any technical drawings. Localize particular symbols, segment semantically meaningful parts, reason on arrows pointing at things and more." It's better now, but I'm still skeptical of headline claims. When a model was recently said to understand "the physical 3D world" based on drawing floor plans from apartment photos, my question was: "Can it run measurements for a construction bid?" Dense sheets, tiny symbols, scale, and cross-references from a plan to a schedule to a spec section are still where general models stumble. So part of the job today is scaffolding that gets models through a drawing set; over time, more of that will come from the models themselves.

What won't come off the shelf is the layer that makes a building world model trustworthy and usable for preconstruction:

- **Grounding.** Every quantity traced to the sheet, schedule, or spec it came from.
- **Change tracking.** What a revision or addendum actually moved, in quantities.
- **Confidence.** "Very likely a 2-hour rated wall, based on the life safety plan and partition schedule." Ambiguity surfaced, not hidden.
- **Review and correction.** Fast, inside the estimator's workflow, with the estimator making the final call.
- **Fit to the customer.** As I wrote about a recent benchmark: "in construction, 'correct' depends on who's asking. From the same drawings, the GC and the door sub need different numbers, and both are right." And: "The layer that adapts to the customer matters more than the model's score."

A shared picture of reality doesn't know whose bid it's working on. The interface does. And where a good BIM model exists, it becomes one more source to check against the sheets, not a competitor.

## The honest limits

Any construction world model will be wrong sometimes. Drawings are inconsistent, scans are poor, symbols vary by firm. The answer is to show confidence and sources and make review fast. The model proposes, the estimator decides, and trust gets earned one bid at a time.

## Where we're focused

You and I build world models just by watching. Machines now do something similar from data, and the strong ones seem to be converging on the same picture of reality. Construction tried to get there early with BIM, but asked people to build the model by hand, so it rarely existed when estimators needed it.

At Togal, we started with AI takeoff, detecting and measuring what's on the sheet. Now we're building the world model interface for preconstruction: grounded in the drawings, honest about confidence, aware of every revision, and correctable by the estimator who owns the number.

Construction had a world model for years. It just had to be built by hand. That's the part that's changing, and the interface is the part we're working on.

---

## Sources

**Quotes and posts**
- Yann LeCun on Lex Fridman Podcast #258, 22 Jan 2022. https://lexfridman.com/yann-lecun-2/ ; transcription: https://en.wikiquote.org/wiki/Yann_LeCun
- @fchollet, 7 Feb 2024. https://x.com/fchollet/status/1755270681359716611
- Bender, E. M. & Koller, A. (2020). "Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data." ACL 2020. https://aclanthology.org/2020.acl-main.463/
- @shoniko, 28 Nov 2026. https://x.com/shoniko/status/2126652850663272789
- @shoniko, 25 Nov 2026 (quoting Hazy Research). https://x.com/shoniko/status/2125705518123553066
- @shoniko, 11 Nov 2026. https://x.com/shoniko/status/2120630177164124243
- @shoniko, 11 Nov 2026 (thread). https://x.com/shoniko/status/2120444468012741061 and https://x.com/shoniko/status/2120446497598665080
- @shoniko, 29 Nov 2023. https://x.com/shoniko/status/1729782225569223055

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
