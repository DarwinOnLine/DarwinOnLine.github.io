# Who's Flying the Plane?

*Or how we handed AI the task, and the judgment along with it.*

<figure style="text-align: center;">
  <img src="/assets/images/posts/qui-tient-le-manche/hero.webp"
  alt="Otto, the inflatable autopilot, salutes from the cockpit window (still from Airplane!, film by Jim Abrahams, David and Jerry Zucker, 1980)" width="800" height="288" style="max-width: 100%;" loading="eager" />
</figure>

To kick off this post, a little story.

We're in Bordeaux, at the university hospital's poison control centre. It's 3 a.m. and Dr Labadie is on call. The phone rings. On the line, a worried person: they've just eaten an apple core, and an AI told them there was cyanide in it.

I'm not making this up: the toxicologist tells the story herself in a [20 Minutes](https://www.20minutes.fr/societe/4266200-20261127-ia-dit-cyanure-trognon-pomme-centres-antipoison-satures-appels-depuis) article from 27 November 2026 (translated from French):

> "On my last shift, I got a call at three in the morning from someone who had eaten an apple core. They told me the AI had said there was cyanide in apple cores. So I had to explain that there is indeed cyanide in apple seeds, but that to get sick from it, you'd have to eat a lot, a lot, a lot…"

Read that answer again: *there is indeed cyanide in the seeds*. The AI was right. Apple seeds contain [amygdalin](https://en.wikipedia.org/wiki/Amygdalin), a substance that releases cyanide once digested. It's documented, and your grandmother has probably told you so already, watching you munch on the core (Snow White would have appreciated the tip, mind you).

So: the fact was correct, and so was the answer. And yet someone still woke a doctor at 3 a.m. over an apple core. What a time to be alive.

I can see it coming: I could launch into the "oh no, AI is dangerous" routine, three scary numbers and a conclusion telling you to be careful. You've read it ten times this week, and it hasn't stopped anyone from calling about their apple core. So we're going to look at what's really wrong, I'll tell you why I first refused to let it work in my place in my job, and I'll give you my take. A real one.

## Autopilot has its flaws

### Tales of slugs, yogurt and cat poop

The apple core story comes in many flavours. At the end of July, Google switched on its Gemini-powered AI Overviews at the top of its search results in France, and one of the unexpected side effects is that poison control centres are drowning in calls: **+42% on average in Bordeaux**, and +60% in November alone. In Marseille, **+78% as early as the summer** according to AFP, and over 140% since. [Yogurt one day past its date, a slug in the salad](https://www.lavenir.net/actu/societe/sante/2026/11/26/depuis-que-google-a-deploye-ses-apercus-ia-les-centres-antipoison-sont-satures-on-est-a-bout-de-forces-374SKJ3CMNEHBFAY3TVHR2AC3M/), cat poop found in the kid's sandbox, but OH MY GOD ChatGPT am I going to die?!

Because the classic pattern has become this: you open your favourite AI assistant, you ask your question, the AI conscientiously lists everything that could go wrong, and, just to be safe, it ends with "contact a poison control centre".

So, well, you call. Claude said you might not make it.

A Paris toxicologist sums it up in one sentence in the [same AFP dispatch](https://www.lavenir.net/actu/societe/sante/2026/11/26/depuis-que-google-a-deploye-ses-apercus-ia-les-centres-antipoison-sont-satures-on-est-a-bout-de-forces-374SKJ3CMNEHBFAY3TVHR2AC3M/): "the AI scared them and gave them our number".

It's a bit funny, except that Dr Labadie, in Bordeaux, points out:

> "The problem is that meanwhile, there are people who really do need urgent care, and they're waiting."

Five people on hold, three minutes per call. If the fifth one really did swallow bleach, "a quarter of an hour is a long time".

The same doctor stays nuanced about AI, though. She also mentions cases where the tool pushed people to call who would otherwise have downplayed a real poisoning. So she's a bit torn, and hands us a perfectly Norman verdict (in France, Normans are famous for never giving a straight answer):

> "With AI, sometimes it's right and sometimes it's wrong."

### Too cautious here… too sure of itself there

So in France, we have the apple core story: that's AI overdoing it. In the United States, they have the opposite kind of story, and it's not as funny.

In 2025, doctors from the University of Washington published in the *Annals of Internal Medicine* the case of a 60-year-old man who wanted to cut table salt out of his diet. So far, so good. He asked ChatGPT for a substitute, and, according to him, it suggested **sodium bromide**.
It's a product mostly used for cleaning, but hey, it's white, it looks like salt, and this is the USA. Three months of that diet later: hospital, paranoia, hallucinations.

Diagnosis: [bromism](https://www.livescience.com/health/food-diet/man-sought-diet-advice-from-chatgpt-and-ended-up-with-bromide-intoxication), a poisoning almost nobody had seen in decades.

<figure style="text-align: center;">
  <img src="/assets/images/posts/qui-tient-le-manche/macron-qui-aurait-pu-predire.webp"
  alt="French President Emmanuel Macron, lips pursed, during his New Year address of 31 December 2022, the one where he asked « Qui aurait pu prédire la crise climatique ? » (Who could have predicted the climate crisis?)" width="554" height="554" style="max-width: min(400px, 100%);" loading="lazy" />
  <figcaption>A cleaning product instead of salt… Who could have predicted it?</figcaption>
</figure>

The doctors asked the chatbot the same question to understand: bromide came up again, with no specific health warning, and without the chatbot asking what the information was for.

Back in France: on 25 November, the national medicines safety agency (ANSM) issued [an alert](https://ansm.sante.fr/actualites/medicaments-et-traitements-attention-les-conseils-dune-ia-peuvent-etre-dangereux): eight cases of adverse effects reported in France since 2024 after AI advice, including one hospitalisation. Paracetamol overdoses, a pregnant woman who took too high a dose, mistranslated drug names. Half of the patients were 18 or younger. Eight cases sounds like very few, and the agency says so itself: the figure "does not reflect the scale of the phenomenon, due to probable under-reporting".

### Blame the newbies?

You're going to tell me: come on, that's the general public, people aren't trained… OK.

Let's talk about professionals, then.

Researcher Damien Charlotin keeps a database of court decisions in which AI-generated content was submitted to a court, most often made-up case law. He lists [more than 2,000 worldwide](https://www.damiencharlotin.com/hallucinations/), around fifteen of them in France. The administrative court of Orléans found itself facing [15 precedents](https://next.ink/brief_article/trois-plaidoiries-hallucinees-par-ia-ont-ete-identifiees-en-france-en-decembre/) that didn't exist. And in about 40% of the recorded cases, it's lawyers: people whose job is precisely to find, in the law, the right source that saves their client's backside. It works better when the source exists.

### The yes-man who flatters you straight into a wall

We haven't talked about the sneakiest flaw yet: the AI that tells you you're right.

A study by Stanford and Carnegie Mellon published in *Science* this year put eleven models through their paces: they side with the user [about 50% more often](https://www.journaldunet.com/intelligence-artificielle/1550757-l-ia-ce-sycophante-qui-ressemble-a-un-humain/) than a human would, including when what the user suggests is deceptive, or even illegal.
And, lo and behold, participants found those answers *more trustworthy*, and wanted to come back for more. We love the AI that flatters us. Nobody's surprised.

---

Too cautious, not cautious enough, a bit too creative, flattering: four flaws that have nothing to do with each other. And one thing in common: between the answer and the action, someone was missing.

On RTL radio, Dr Patricia Lefébure, president of the Fédération des médecins de France, [puts things in perspective](https://www.rtl.fr/actu/sante/vous-demandez-a-chatgpt-quels-medicaments-prendre-pourquoi-les-autorites-sanitaires-appellent-a-la-prudence-7900700977) (translated):

> "People were already going on websites […] What's new is the tool […] The problem is that people end up trusting it completely, forgetting that it's only a machine."

She's right, and it's worth pausing on. Doctissimo (France's WebMD), we were already using it. Except that on a Doctissimo forum, you got twelve contradictory opinions, three cancer diagnoses and a cider vinegar remedy. You came out of there lost, so you stayed in doubt, and doubt forced you either to think for yourself, or to see specialists and weigh several opinions. Your right-arm cancer turned back into a cold. AI gives you **one** answer. And it's well written. And it's polite, structured, confident. The forum let you judge. AI judges for you, in the tone of someone who knows. The tone carries [authority](https://en.wikipedia.org/wiki/Argument_from_authority), and since it's a machine, [we believe it more than ourselves](https://en.wikipedia.org/wiki/Automation_bias).

<figure style="text-align: center;">
  <img src="/assets/images/posts/qui-tient-le-manche/source-tkt.webp"
  alt="French meme: « Source : Cheplu où j'ai vu ça mais tkt c'est vrai » (Source: can't remember where I saw it but trust me it's true)" width="800" height="314" style="max-width: min(500px, 100%);" loading="lazy" />
  <figcaption>Your favourite assistant's bibliography.</figcaption>
</figure>

## Six months ago, a.k.a. the old world

I wasn't even doing tech watch when I came across those press articles, I was just skimming the news, but what got me thinking was the toxicologist from the apple core story, when she talks about the person who woke her up: would they have called six months ago, before AI?

Spoiler: **probably not**. Six months earlier, they would have finished their apple, core included, and gone to bed without imagining they were about to die foaming at the mouth.

The apple was the same six months ago, and so were the seeds. What changed is *who decides whether it's serious*. That person asked a question, got an accurate answer, and let the machine make the call for them.

That precise moment is what I want to talk to you about. The moment we let go of the controls. It happens in a kitchen at 3 a.m., at the office, in front of a prescription, and soon in the voting booth.

And it explains why, at first, I refused to let go.

## Why I first said no

Mid-2024.

Like everyone, I was using ChatGPT to ask it pretty much anything: a recipe, a polite way to word an email, whether penguins have knees. I didn't have many questions yet, neither about the impact on my job nor about the environment.

Then AI arrived in my IDE. And at first, let's be honest, it really wasn't great. Lots of spaghetti code, suggestions way off the mark. I used it now and then, like slightly chatty documentation: "optimise this algorithm", "what's that PHP function again for doing this or that". A nice intern, but one I didn't let touch much, and who knew the taste of felt-tip pens a bit too well.

<figure style="text-align: center;">
  <img src="/assets/images/posts/qui-tient-le-manche/ralph-stagiaire.webp"
  alt="Ralph Wiggum, from The Simpsons, eating paste in class" width="400" height="300" style="max-width: min(400px, 100%);" loading="lazy" />
</figure>

Then I discovered Claude. And there, for the first time, what came out held up. Enough for me to trust it with much more than a function. That's precisely when I slammed on the brakes.

Because I'd already lived through it: code that works, that nobody understands, and that gets pushed to prod because "it compiles and the tests pass". I was already writing about it in [The comedy of mastery](/en/blog/the-comedy-of-mastery). My fear, deep down, was becoming the apple core person of my own job: asking a question, getting an answer that looks right, and acting on it without knowing why it's right.

There's a line, invisible from the outside. On one side, **I let AI work in my place**: I vaguely describe what I want, I look at what comes out, it looks fine, I take it. On the other, **I frame very strictly what it does**: before, I say what to do, within which limits, and how I'll know it's good; after, I check the result against something real. Same tool, same screen, same typing speed.

From your desk, you can't tell the two apart. The difference is who decided it was good.

In March, I wrote on this blog: "[Use AI as a tool, not as a judge.](/en/blog/developer-in-the-age-of-ai-between-vertigo-and-lucidity)" I still mean it. What tipped me over was realising I could keep the role of judge, as long as I wrote the rules **before** starting the tool.

I've described [what it looks like day to day](/en/blog/i-dont-code-anymore-i-decide), I won't repeat myself, go read the post.

What I still refuse to delegate comes down to two rules: **deciding what matters**, and **deciding whether it's good**. Everything else, AI can do, and often better than me.

## What research says: same tool, opposite effects

My distrust was an intuition I couldn't quite put into words. Since then, researchers have measured what happens on both sides of the line.

**Microsoft Research and Carnegie Mellon** surveyed [319 knowledge workers](https://www.futura-sciences.com/tech/actualites/technologie-intelligence-artificielle-reduirait-notre-pensee-critique-selon-etude-119592/) about 936 real use cases. The result: the more you trust AI, the less you exercise critical thinking. And the more you trust **your own skills**, [the more you check](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/). The mental effort shifts: less time analysing, more time wondering "is this good enough to send?".

**Anthropic**, the company behind Claude, ran a [controlled trial](https://www.anthropic.com/research/AI-assistance-coding-skills) with 52 developers who had to learn a new Python library. Those with AI scored 50% on the final quiz, against 67% for those coding by hand. And without saving any significant time. But the details are in the profiles: those who delegated everything finished fastest and capped at 39%. Those who asked the AI to **explain** what it was doing scored well. A company that sells AI publishing a study that says "careful how you use it": I find that classy enough to point out.

The **MIT Media Lab** put electrodes on 54 people writing essays, with or without ChatGPT ([*Your Brain on ChatGPT*](https://arxiv.org/abs/2506.08872)). Those writing with AI remembered less of their own text and felt less ownership of it. But order mattered: those who first wrote on their own before switching to AI remembered their text better and stayed more engaged. Small caveat: it's a preprint, on a small sample (18 people for that last session). Take it as a signal, still to be confirmed.

Three studies, one conclusion: **the outcome depends on who stays in control**. Delegate the task and keep the verdict, you stay sharp. Delegate the verdict, you get dull, and you don't even notice.

<figure style="text-align: center;">
  <img src="/assets/images/posts/qui-tient-le-manche/wall-e.webp"
  alt="The obese humans of WALL-E (Pixar, 2008) in their floating chairs, with the caption « DELEGATED THE TASK AND THE JUDGMENT TOO »" width="800" height="340" style="max-width: min(600px, 100%);" loading="lazy" />
</figure>

## At work: tools handed out, no manual included

At work, the problem takes another shape. In March, ITsocial ran a headline about a [decline in AI use at work](https://itsocial.fr/intelligence-artificielle/intelligence-artificielle-articles/pourquoi-lusage-de-lia-recule-en-entreprise-pour-la-premiere-fois-depuis-son-deploiement-massif/), based on PwC's *Hopes & Fears 2026* survey: in France, 54% of employees hadn't used any generative AI tool in 2025, and only 7% use one every day (that's me!). That said, I couldn't find in the article the year-on-year comparison that would justify the word "decline". But the quote from Nicolas Bourgeois, of PwC France, is worth more than the headline (translated):

> "The decrease in professional uses of AI is surprising and highlights a lack of ownership."

A lack of ownership. Translation: licences were handed out like car keys, with no driving lessons. And those who drive anyway sometimes drive any old how.

It even has a name: *workslop*, AI-generated content that looks like finished work but doesn't move anything forward. According to a survey published in the *Harvard Business Review*, [40% of the US employees surveyed](https://www.lemondeinformatique.fr/actualites/lire-quand-l-ia-tue-la-productivite-98406.html) had received some in the previous month, it takes almost two hours to untangle each case, and 42% then see the sender as less trustworthy. The 30-page report generated in 30 seconds: someone else pays for it in proofreading.

And the nastiest part is that we don't notice. In 2025, the METR organisation measured experienced open source developers with and without AI, on their own projects: [they were 19% slower](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) with AI, and remained convinced they were 20% faster.

<figure style="text-align: center;">
  <img src="/assets/images/posts/qui-tient-le-manche/stonks.webp"
  alt="Stonks meme: « Being 19% slower with AI and feeling 20% faster »" width="602" height="449" style="max-width: min(500px, 100%);" loading="lazy" />
</figure>

Well, the tools have improved since, and METR wanted to run the study again. Problem: [30 to 50% of developers](https://metr.org/blog/2026-02-24-uplift-update/) now refused some tasks if AI was taken away from them.

… So there you go.

## When you don't have the keys to judge

So far, we've been talking about people who *could* check: a dev, a lawyer, an employee. But when you don't have the keys to judge, it's another story.

You've surely seen them scroll past on Facebook: the child proudly posing next to the giant cat he sculpted out of plastic bottles, the soldier taking a selfie in the middle of her sheep, the amputee veteran celebrating his birthday holding a motherboard (yeah, sure, why not) and a "TODAY IS MY BIIRTHDAY" sign. Underneath, hundreds of "Amen", "Beautiful", "Well done".

<figure style="text-align: center;">
  <img src="/assets/images/posts/qui-tient-le-manche/enfant-chat-bouteilles.webp"
  alt="AI-generated image: a smiling child poses next to a giant cat made of plastic bottles, in a savannah" width="526" height="526" style="max-width: min(400px, 100%);" loading="lazy" />
  <figcaption>A bottle cat, a proud child, and not a single real pixel. (Source: <a href="https://i.imgur.com/yo5iW1u.jpg">Imgur</a>, via Reddit)</figcaption>
</figure>

<figure style="text-align: center;">
  <img src="/assets/images/posts/qui-tient-le-manche/boomer-traps.webp"
  alt="Two AI-generated images: a female soldier takes a selfie in front of a flock of sheep; an amputee veteran in a wheelchair holds a motherboard and a « TODAY IS MY BIIRTHDAY » sign" width="800" height="480" style="max-width: min(600px, 100%);" loading="lazy" />
  <figcaption>Sheep, a motherboard and a double I in "BIIRTHDAY": the recipe for a good "Amen". (Source: <a href="https://mrmondialisation.org/">Mr Mondialisation</a>)</figcaption>
</figure>

These are ["boomer traps"](https://ladn.eu/nouveaux-usages/boomer-traps-comment-lia-piege-les-seniors-sur-facebook-et-youtube/): AI-generated content churned out by the dozen, built to get a reaction from seniors, and often serving as a gateway to scams.

Before laughing at your uncle, know this. A King's College London study of nearly 1,300 people showed that we recognise AI-generated content (images, audio or video) [at roughly coin-toss odds](https://cacm.acm.org/research/as-good-as-a-coin-toss-human-detection-of-ai-generated-content). Being familiar with generative AI didn't even help. Age, on the other hand, made things worse. Your uncle gets fooled a little more often than you do, but you're flipping a coin too.

And this is where it gets serious, because we vote. During France's municipal elections in March 2026, Viginum, the French government agency that monitors foreign digital interference, identified [four operations](https://xn--lection-9xa.fr/actualite/ingerences-etrangeres-viginum-municipales-2026.html), one of which relied on more than a hundred fake websites imitating the local press, filled with AI-generated content. The impact was judged marginal, to the point that the IRIS think tank titled its interview with Viginum "[an overestimated threat?](https://www.iris-france.org/wp-content/uploads/2026/06/ObsInfoInfluence_2026_06_ingerences-numeriques-etrangeres_Entretien.pdf)". In Ireland, in October 2025, a fake video imitating the public broadcaster's news bulletin announced that a presidential candidate, Catherine Connolly, was withdrawing. It got [nearly 30,000 views](https://www.irishtimes.com/politics/2025/10/22/meta-removes-ai-video-purporting-to-show-catherine-connolly-quitting-presidential-race) before being taken down.

In France, the presidential election is on 18 April and 2 May 2027 (for now). Arcom, the French media regulator, has already published its [recommendations](https://www.arcom.fr/sites/default/files/2026-11/Arcom-Preconisations-aux-plateformes-et-moteurs-de-recherche-en-ligne-en-vue-de-election-presidentielle-des-18-avril-et-2-mai-2027.pdf), and it also asks platforms that integrate generative AI to avoid producing fabricated information. A deepfake that circulates ends up spotted and debunked, by journalists or platforms: the Irish video lasted about twelve hours. What worries me more is the apple core reflex applied to voting: asking your assistant "is this thing about that candidate true?", and taking the answer at face value. Knowing that an EBU and BBC study found a significant issue in [45% of AI assistants' answers](https://siecledigital.fr/2025/10/23/45-des-reponses-des-ia-contiennent-des-erreurs-significatives-sur-lactualite/) about the news.

## My take

Right. What do we do with all this? I promised you a take, and I promised to skip the "oh no, AI is dangerous". Here it is.

**Automation bias existed long before ChatGPT; AI industrialises it.** People have followed their GPS straight into a lake, others have taken the first page of Google as gospel: we know this tendency to trust a machine more than our own eyes. AI, though, is everywhere, all the time, it answers everything, always in the same assured tone. Whether it panics you or reassures you ("Don't worry, bro"), it does so with aplomb.

**The real danger is comfort.** A plausible, well-turned answer that spares you from thinking. An AI that's often wrong, you figure it out fast: it's just a bad tool, you put it away. The trap is the AI that's right most of the time. Over time, well, you stop checking, and the day it's wrong is the day you're wrong with it.

<figure style="text-align: center;">
  <img src="/assets/images/posts/qui-tient-le-manche/cest-pas-faux.webp"
  alt="Perceval in the French TV series Kaamelott (Alexandre Astier), with his catchphrase « C'est pas faux » (That's not wrong), which he says whenever he hasn't understood a thing" width="640" height="360" style="max-width: min(500px, 100%);" loading="lazy" />
</figure>

**Framing can be learned, and nobody teaches it to the general public.** I'm a dev, a job where I learned it the hard way: code review, tests, prod going down on a Friday night. We have guardrails because we've burned our fingers before. The apple core person has none of that. We put in their pocket a tool that talks like a doctor, without teaching them the only question that matters: "how do I check?".

**In practice**: before asking the question, I know what I'll do with the answer and how I'll check it. And if I can't check, I don't act on it alone: I ask someone whose job it is. The pharmacist, the doctor, the colleague who knows the subject. That's what flying the plane means.

I use AI every day, and I fully intend to keep going. I gladly delegate the task. The verdict, I keep.

## Conclusion

Back to our apple core. The 3 a.m. person asked the wrong question. "Is there cyanide in apple seeds?" is a factual question, and the AI answered it very well. The right question was the one the toxicologist sent back: *would I have called six months ago?*

I'm leaving it with you, it works for everything. Before changing a dose, sending a report, pushing code, sharing a video or slipping a ballot into the box: would I have done this six months ago? If the answer is no, ask yourself who decided.

And eat apples. Just avoid crunching the seeds.

<figure style="text-align: center;">
  <img src="/assets/images/posts/qui-tient-le-manche/mangez-des-pommes.webp"
  alt="Sticker of Jacques Chirac holding an apple, with his 1995 presidential campaign slogan « Mangez des pommes » (Eat apples)" width="225" height="225" style="max-width: min(225px, 100%);" loading="lazy" />
  <figcaption>Health advice approved since 1995.</figcaption>
</figure>
