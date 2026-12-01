# I Don't Code Anymore, I Decide

*Or how my job changed its name without changing its title.*

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/hero.webp"
  alt="La Cité de la peur: « Chérie, ça va trancher » (still from Alain Berbérian's 1994 film)" width="800" height="353" style="max-width: 100%;" loading="eager" />
</figure>

These past months, I haven't had much time to write here. On paper, my title is still **Developer**. Same title, then, and yet I've never felt like I was doing such a different job. I barely code anymore. I decide.

So, **doom and gloom**, as the kids say? Not at all.

> **Disclaimer**: this blog is personal: I share my way of working and my view of the craft. What I write here is my own opinion and does not represent my employer.

Before: I opened my editor, I coded, I tested (yes yes, tests written first, you get the idea), I committed, I pushed.

Now: I open an orchestration Claude session, it reads a handover file, it checks where the work stands, I **settle** (my new favourite word, since I use it constantly) two or three decisions, I launch "batch" sessions, I answer scoping questions, I validate more decisions, and sometimes I write an explanatory paragraph.
I hand-fix very little code, I audit differently. And I ship several times a day.

Sounds like buzzword bingo? Maybe, but stick around, because I'm going to explain how I work, and there's nothing magical about it. Let's see why my job changed its name without changing its title, and what "deciding" means when you work with agents.

## The context, in one sentence

When people ask me "So, what are you up to these days?", I was never very comfortable answering, because the answer is:

> I'm building software with AI agents doing most of the work, and me steering. I frame everything, and the code follows strict processes.

There.

Why uncomfortable? Because in that sentence, I literally say that AI codes in my place. And it's true. But I also say that I decide and I frame. That's what matters: that's where my job lives now.

## I'm the bottleneck

The first mistake when you think "I work with AI" is imagining that launching several sessions in parallel divides your time by two, three, ten. It's exactly [Brooks's law](https://en.wikipedia.org/wiki/Brooks%27s_law) and the apocryphal quote attributed to Wernher von Braun that often goes with it:

> Software fails because it's based on the theory that with nine pregnant women you can have a baby in one month.

And spoiler: in practice, no. My time is lost to **interruptions**, my own. Every session eventually asks a question, waits for a GO, or asks for a screen test to validate a behaviour, which only a human can do.

The critical path goes through me. I'm the bottleneck.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/le-goulot-cest-moi.webp"
  alt="Jean-Luc Mélenchon: « Le goulot, c'est moi ! »" width="360" height="186" style="max-width: min(360px, 100%);" loading="lazy" />
  <figcaption>Scoping meeting, 10:02 am. All the sessions are looking at me.</figcaption>
</figure>

So my work became a matter of **decision throughput**: asking closed questions, with a recommendation first and the consequence of each option. A session that writes me a novel and asks "so, what do you think?" costs me ten times more than one that asks "A, B or C, and here's why I recommend A".

The real gain of parallelism is that while I manually test session 1's screen, session 2 keeps moving. **A manual test slot becomes useful time for the others.**

## What orchestrating actually means

Several sessions run at once, each with its own isolated workspace. It's a hygiene rule, exactly like in the old world: when three of you worked on a project, it was one branch each, one machine each, and nobody touched the dev / main branch except to merge.

What serialises the work is the mutation of the tree. Which brings me to worktrees.

### What's a worktree?

Normally, a Git repository is **one working directory**, and only one: when you `git checkout` another branch, your files change to match it. You can't have two branches open at the same time without cloning the repository a second time. Not great.

A **worktree** (`git worktree add ../my-batch -b my-branch`) fixes that: it's a **second working directory** attached to the same repository. Each worktree has its own files, its own index (the commit staging area) and its own branch, but they all **share the same history** (the `.git` directory).
That's the difference from a fresh clone: no duplicate download, and a commit made in one worktree is immediately visible from the others, no fetch needed.

A handy safeguard to keep in mind: Git refuses to check out the *same* branch in two worktrees at once. For me, that's exactly the constraint I need when several agents work in parallel.

Commands to remember: `git worktree add` (create), `git worktree list` (list), `git worktree remove` (clean up). Master those and you're a Git king.

I won't digress any longer, so if you want to dig deeper, here's the doc: <https://git-scm.com/docs/git-worktree>.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/worktree.webp"
  alt="Loki on his throne, surrounded by the branches of the multiverse: “One timeline per agent that's the multiverse” (image from the series Loki, season 2, Marvel Studios)" width="800" height="400" style="max-width: min(600px, 100%);" loading="lazy" />
  <figcaption>`git worktree add`, TVA edition.</figcaption>
</figure>

Back to my orchestration. In my daily routine, each AI session gets **its own** worktree and branch. That way they don't step on each other's toes, and when a batch is ready, the orchestration merges its branch into the main workspace, which only ever receives merges.

Like before, really? Yep.

There are roles, like in a kitchen:

- **me**, who decides, steers, plays the screen tests and launches the most sensitive reviews (code and security). I'm the head chef.
- **an orchestration session**, which consolidates, merges, keeps the queue of pending decisions and rewrites the journal. My sous-chef.
- **batch sessions**, which do the work, each in its own corner. The station chefs.
- **review subagents**, started cold, without the context of whoever wrote the code. The kitchen hands, basically.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/etchebest-cauchemar-en-cuisine.webp"
  alt="Chef Philippe Etchebest tasting a dessert in the French TV show Cauchemar en cuisine (M6), subtitled: “Un truc comme ça, ma chienne en fait un tous les matins dans la pelouse.” (My dog makes one of those every morning on the lawn.)" width="589" height="334" style="max-width: min(500px, 100%);" loading="lazy" />
  <figcaption>"Everything's green," he said. (Subtitle: "My dog makes one of those every morning on the lawn.")</figcaption>
</figure>

And a ritual: the **handover journal**. The orchestration rewrites it at the end of the day, and progress documents are regenerated continuously, at every commit. As soon as I restart the machine, it's the first thing the orchestration reads, or rather its beginning and its latest entries: it runs to thousands of lines, reading it all would be pointless. It recalls the current goal, what's settled, what's ruled out, and above all *why*. The figures live elsewhere, kept apart and generated continuously. Here, I trace my decisions. Well, the AI does :)

## The workflow: a pick-and-mix pipeline, not a factory

To move all this forward I need some tooling, otherwise I start from zero every day. That's why I rely on a dev workflow: a small set of skills chained according to intent: specify, build the back end, build the front end, QA, review the code, review security, ship. A router reads what I want to do, **announces the sequence before acting**, then plays it phase by phase, and at each boundary asks me: approve, fix, rerun, or stop.

The principle never changes: **AI proposes and does, the human decides**. Nothing is ever merged on its own.

### What's a skill?

You may not be familiar with the concept, and I'll use the word a lot, so in case you're my mom, let's spell it out. A **skill** is like **a manual Claude Code loads when it needs it**. Concretely, say I ask it for a very specific task: starting from zero, I'd have to re-supply context, instructions, warnings. And since I'm a dev, let's have a dev reflex: I write them once and for all, in a folder with a `SKILL.md` file: a small header (a name, a `description`) then instructions in Markdown, possibly accompanied by scripts. Text, versioned in Git like everything else. A sort of function, but in natural language.

Two ways to run it: you type `/skill-name`, or Claude loads it by itself when the `description` matches your request. That's the difference with the `CLAUDE.md` file: it is **always** in the context, while a skill's content only enters when it's needed. Standing instructions go in the first, procedures in the second.

For me, it's the basic brick of the workflow: one phase = one skill (specify, build, review, ship…). If you want to dig deeper, the doc is here: <https://code.claude.com/docs/en/skills>.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/i-know-kung-fu.webp"
  alt="Neo in The Matrix, right after the download: “I know kung fu”" width="625" height="344" style="max-width: min(500px, 100%);" loading="lazy" />
  <figcaption>Black belt in 40 lines of Markdown.</figcaption>
</figure>

Back to the pipeline. Two important concepts here:

1. **The surface.** A "surface" is what you commit and what someone must run before accepting it. Think of it as a "part" of a batch that has to be delivered. The end-of-surface deliverable is a review, a manual test plan and a GO. It's due *before the next surface*, not at the end of the batch.
When I was at school, the lab joke was "it's fine if it compiles"; my new slogan is: **"green doesn't mean delivered"**. Why am I telling you this? Because we reason in "doors": one surface = one door, you chain doors to get out of the building and say "I delivered the batch". The reason: one big review pass at the end of a project is a promise to actually do several, because you find bugs and security holes, and each repair costs you another partial pass. One door per surface is the peace of mind of reaching the last one knowing you've already validated all the previous ones.

2. **The naming trap.** Two doors lead to a review: Claude Code's built-in command, and a home-made skill that wraps it. Both run the same review. But only the skill leaves a trace in the feature's trail: date, reviewed commit, scope, verdict, findings. At delivery time, an automatic check reads those traces and refuses the merge request if one is missing, stale, or leaves a gap in the review chain. Typing the built-in command by hand means doing the review without being able to prove it. The rule: you enter through the skill, the built-in is only the engine. It's my machine-readable guarantee of "it's reviewed", and it saves me from being taken at my word three weeks later.

None of this happened at once, and early on I had some nice blunders. For example on a batch where, out of six review passes, four had not *executed* anything (missing environment, unable to bring up a concurrent stack). Their report was reading, presented as a review. The sixth, the only one to really run the tests, the static analysis and some mutations, found the problem the other five had missed. Since then, **the review request names the act**: read, or execute.

An agent that tells you "all good" without having run anything is mostly telling you it doesn't know. Never take your AI at its word, ask for proof.

Like in real life? Yep, that too.

## Convoys: one build for all

At first, when the project was still a little fellow, each batch played its own full build. Several ready batches, several identical builds retesting the same things. A waste of machine time, but above all of **my attention**, spent watching lights turn green.
But I let it be, because a full build took a few seconds, a few minutes at most, so it was fine. Each batch did its own thing and that was OK.

Then the build started taking much longer. Because there's a lot of code, a lot of tests. That's the price of the quality bar. So what I tolerated three times per batch became harder to manage.

Hence the **convoy**: all ready batches are merged into a throwaway branch, and **one** full build runs on it, before the push. Meanwhile, each batch only runs targeted tests. Everything CI checks is replayed there, from the same list, extended the same day a job is added.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/thomas-le-train.webp"
  alt="Thomas the Tank Engine (Thomas &amp; Friends, Mattel) with “Thomas” crossed out and replaced by “Claude”: “He's a really useful engine”" width="800" height="450" style="max-width: min(500px, 100%);" loading="lazy" />
  <figcaption>The 5:42 pm convoy to production is announced with a slight delay (a build).</figcaption>
</figure>

You'll think the vocabulary has drifted to logistics. In truth, it's Claude who proposed the word "convoy" when I challenged it a bit on solutions, and since I like trains, it stuck. And since we have a train in the station, I set up a small [mod](https://code.claude.com/docs/en/plugins/mods/overview) to get a departures board: from the orchestration I can see where the batches are, and also a convoy in progress. Convoy tracking goes through it exclusively, showing progress and the verdict of each step. That board doesn't watch the build live: it **reads a state written by the convoy script** (proof, always proof!). It avoids the catastrophe scenario of a build launched by hand, outside the script, with no way to measure that everything is fine before the merge GO.

That gives a rule: **a trace is only worth something if the only way to produce the fact is also the only way to produce its trace.** For the convoy it applies to the letter: the script runs the build and writes the state, in the same gesture. For code review, it's more nuanced, I'll come back to it below.

## The autonomous session: moving forward without me, without deciding for me

As I said, parallel sessions have a flaw: they stop as soon as they need me. If I go to a meeting, the batches queue up politely in front of my desk.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/gaston-courrier-en-retard.webp"
  alt="Gaston Lagaffe (comic by Franquin, Dupuis): Fantasio shows Gaston the mountain of late mail piled up on his desk “for weeks”" width="600" height="377" style="max-width: min(500px, 100%);" loading="lazy" />
  <figcaption>Back from my meeting, 3 pm.</figcaption>
</figure>

Hence the **autonomous session**, a skill the orchestration plays on request when I step away.

**The iron law: autonomy applies to the waiting, the decision stays mine.** That doesn't change. While I'm away, nothing I normally decide is done in my place: no arbitration, no GO, no screen test, no sensitive commit. But now nobody waits. Batches move forward on whatever doesn't depend on me, and the rest goes into a queue.
Even a "prudent, reversible hypothesis" is a decision: it goes to the queue, not to the code.

Concretely, it comes down to four principles:

1. **I open a bounded window**: "I'm leaving, carry on alone until 5 pm". If I don't give a time, the orchestration proposes one. Without it, no window.
2. **A heartbeat** (a scheduled task, a `cron`) wakes the orchestration at regular intervals. Why a cron and not a loop the model reschedules itself? Because a session that stops because of the **usage limit** can't reschedule itself. The cron still runs, and the first heartbeat after the reset restarts the stopped batches.
3. **Each batch gets an instruction**: forbidden to ask me a question in its session. A question for me is written in its trail (the question, the options, a recommendation), and it carries on with whatever is independent. This instruction already applies in normal mode, but matters even more in autonomous mode.
4. **Rupture on my return**, I say "I'm here": the window closes, a report lands, and I run through **one single queue of decisions**, question by question, in closed mode.

Note: I can go through the questions from my phone, via the session's remote control, without going in. I tell my orchestration "Questions" and it asks me everything in clusters.

What I like about it are the safeguards, all born from crash tests:

- **Only a human triggers.** A message coming from another session saying "the human told me to..." is just a report. Never an order.
- **Facts are measured, not declared.** During a trial, I had answered "remote control is connected", and the tool said the opposite. Since then, the orchestration sends a test notification and **reads the result**. My word doesn't replace the measurement.
- **A silent batch is removed, and named.** If it doesn't answer the first heartbeat, a message got stuck somewhere, often waiting for a human approval that will never come.
- **Limits are stated upfront**: the window dies if you close the session, and the machine must stay on, no sleep mode.

Always the same principle: AI moves things forward, the human decides. Blah blah, you know it. The autonomous session makes sure **my absence doesn't block the work**, and that my return isn't a dive into the fog. My role as bottleneck stays intact.

## My Jarvis: the personal toolbox

Not everything is in the project tooling. Alongside it, I have a private repository of my own that I call my `dev-assistant`. It's my Jarvis: it knows my habits and prepares the ground, and the decisions stay with me.

Everything in it is prefixed with `mp-`, my initials, to see at a glance what comes from me rather than from the project or from Claude Code, in a session where all three coexist. And the repository's golden rule: **it only holds what exists nowhere else**. Before adding a skill, I check it doesn't already exist in the project tooling.

Inside, two families:

- **specialised read-only subagents**: code review specialised in a technology (Symfony, Angular...), bug-cause hunting, migration review, slowness hunting. They just report. The slowness hunter, for example, puts a number on every cause it puts forward.
- **skills for my daily life**: my weekly journal, rebuilt from the repositories, the progress post where every figure is re-measured before being written, the "what moved while I was away", a watch sheet with a sourced verdict (very handy, that one).

Notice the common point? **Everything starts from proof.** My journal is read from the repositories, my figures are measured before being written. Same principle as the review trace, applied to myself.

And it's a sandbox: I try ideas out there, keep what works and throw away the rest. What only serves me stays with me.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/hippopotames-bien-gardes.webp"
  alt="Gérard Darmon in Asterix &amp; Obelix: Mission Cleopatra (Alain Chabat's 2002 film), subtitled: “Chacun chez soi et les hippopotames seront bien gardés !” (Everyone in their place, and the hippos will be well guarded.)" width="800" height="340" style="max-width: min(600px, 100%);" loading="lazy" />
  <figcaption>My Jarvis, when I hand it a skill. (Subtitle: "Everyone in their place, and the hippos will be well guarded.")</figcaption>
</figure>

## Documentation became my knowledge base

In early October, I went to [Volcamp](https://www.volcamp.io), and one of the talks was titled **Documentation, the new programming language** (in French, *La documentation, ce nouveau langage de programmation*). It validated what I'd been doing on my own for several months. I measured on my current project: **most of my commits are documentation**. Notes, decisions, reports, test plans.

What I produce there is the **project's knowledge base**. It grows commit after commit: what we decided, why, what we ruled out, what's left to do. It helps me **keep my bearings without drifting**.

Drifting is the normal risk of parallel work. Each agent session, taken alone, is reasonable. Put end to end without a common reference, they drift: a name here, a rule there, an already-rejected choice coming back through the window (the sneaky devil). The base is the fixed point. When a session proposes something, we confront it with what's decided. When I settle something, it gets written down, and a settled question stays settled. Done.

A majority of doc commits, sounds huge? To me too, at first. But look at the mechanism:

- an agent has **only what's written**. It's not your colleague Reggie you bump into in the hallway or at the coffee machine, you won't spend your time telling him "remember, we talked about it 2-3 weeks ago, but yes". If it's not in the repo, it won't exist for the next session. Scoping must be finished before code rolls out
- target docs (what we're building) are separated from archive material (what existed). That's a bit specific to my project, but the principle holds: forbidden to "fix" an old dated document: fixing it means rewriting history, so no, you write in the right deliverable: the one that prepares the future
- decisions are **numbered and traced**, with their rationale. The rule stays in the instruction file, the rationale is stored elsewhere, never the reverse: a notion used without being defined gets reinterpreted downward
- derived documents (progress, for instance) aren't written: they are **regenerated**, in the same commit as the code

The flip side: you end up with an obese instruction file, a monster loaded in full at every session. I spend a huge amount of time slimming it down, moving the rationales out.

**Docs need gardening.** Otherwise they eat your context, and the AI ends up forgetting half of what it reads.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/honest-work.webp"
  alt="A smiling farmer in front of his field: “It ain't much, but it's honest work”" width="600" height="399" style="max-width: min(300px, 100%);" loading="lazy" />
  <figcaption>Weeding your instruction file.</figcaption>
</figure>

## The agreements: what holds is what's tooled

Project after project, I set about twenty working agreements, by capitalisation. Often they followed a traced incident. The preamble says roughly this: *on the previous project, everything left at the "we agree" stage was forgotten. What held lived in a template, a checklist or a mandatory status.*

For example: **a review loop stops on a criterion, not on fatigue.** Three passes where the blocker is caused by the previous fix: back to the plan. Three independent blockers: bound it, ship it. That's decision hygiene, and having something written down to apply at 6 pm is a luxury (otherwise at 3 am you're still crying to Claude to finish that damn batch).

Another: **measure what a gesture will reach before playing it.** Some commands have a harmless name and a scope that is nowhere to be read in the invocation. The agent types them without flinching and does wild things if you're not careful.

## What it costs me

So, my article is a nice yes-man piece telling you everything goes smoothly? That's because so far I've only told the good side. Now let's talk friction a bit, and what I learned while trying to contradict myself.

For this article, I had Claude introspect several metrics, so fair warning: there will be figures and context, I'll just lay it out.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/we-need-to-talk.webp"
  alt="A grey cat with a stern look, captioned: “We need to talk”" width="511" height="391" style="max-width: min(400px, 100%);" loading="lazy" />
  <figcaption>No more laughing: figures ahead.</figcaption>
</figure>

### Tracing isn't proving

I kept telling myself **"Everything is traced, so everything is proven"**. Then I finally went to look, and my own check script had beaten me to it: its header says it prevents forgetting, going stale and gaps, not lying. It checks that a review took place, on this code, with no gap in the chain. It doesn't know whether anyone executed anything.

And in fact I was mixing two regimes:

- **proof**: tests, build, convoy state. A script executes and writes, the fact and its trace come out of the same gesture
- **attestation**: code review, security review. An agent judges, writes its trace, and the system checks the form

My six-pass batch I mentioned earlier shows it well: five reading passes missed a defect, and the only one that executed found it. Six agents from the same model family: a fresh context isolates the context, it doesn't change the blind spot. What broke the correlation was the confrontation with reality.

Yes, like in real life, yes.

I amused myself by searching my histories for any reviewer who had claimed to execute without doing so. Out of several hundred review and QA subagents, no case. My histories only go back a month, but the material is enough to judge. Plenty of confessions, though (agents say "read, I did not execute it"). The false claims I found came from the code authors and from the orchestration, caught by fresh reviewers. And that's the whole point, because what protects is that separation of roles, much more than the trace.

My corrected formula: **The trace guarantees that the judgment took place. Only execution proves anything.**

### What I validate fast

Again according to my little report, I follow my agents' recommendation about nine times out of ten, over thousands of questions in a month. I had bet on roughly that, because I'm aware of it. That doesn't mean I don't read: I read, and very often. But two families of questions explain most of it. First, the GO or commit requests, which I accept almost every time: they are behaviour validations, the decision work took place before. Then the agent's analysis, which is very often good: I read it, find it right, accept it. When it isn't, I don't just pick another option: I answer in free text to clarify or open the discussion, which happens for about one question in twenty.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/bruce-tout-puissant.webp"
  alt="Jim Carrey in Bruce Almighty (Tom Shadyac's 2003 film) typing on his keyboard with one hand, the other hand raised, granting the prayers" width="480" height="272" style="max-width: min(480px, 100%);" loading="lazy" />
  <figcaption>Me, facing the decision queue, at nine out of ten acceptance.</figcaption>
</figure>

My real work is in the remaining tenth. The rest is useful padding, because it extends a decision I understood. The known trap is the reflex GO, the one you give out of habit, like merging a PR on a Friday evening without reading it all. It's fought the same way as in a classic team: with a rule rather than good will. The screen test, for example, is never delegated.

### My knowledge base, between memory and journal

I had bet that 50 to 60% of my documents were read by an agent; my Cloclo, who likes a challenge, dared me by predicting under 40% before the measurement. It's nearly two thirds over the last month (more counting `grep` searches). Scoping documents are read massively: nearly all epics, retrospectives and feature sheets. Reconnaissance and review material sleeps, and that's its role as archive.

Read doesn't mean useful: this measurement says what's opened, not what changed a decision. So I looked for decisions, architecture references and agreements cited as a **rationale**: a refusal, a reorientation, a blocking defect. There are dozens, in review reports as well as in blocking defects. In the agents' messages, I found clear cases: a question that isn't asked because a written rule settles it, an option dropped because a decision contradicts it. A settled question stays settled.

Two caveats. These uses come mostly from my method rules, my way of working, much more than from product decisions. And the base is concentrated: a few pillars are cited dozens of times, many decisions never are in the window I could measure. I can't say how many actions would have differed without it, for lack of a control group, and I have only one confirmed case of a changed action, the others are plausible.

My "majority of doc commits" measures something other than what I thought. In lines, docs weigh about half of additions. Many of its commits are tiny, and a good share is steering: coordination, follow-up, handover. My handover journal is touched by a large share of the repository's commits. It has become huge and nobody reads it end to end: a session goes through a tiny fraction of it, by ranges, or digs through it by search. It behaves like a database you query.

On the rot side, good news: out of more than a hundred decisions and architecture references cited, none is cited without being defined, and the broken links are archive links. The real cost is space. My instruction file is the vegetable patch watered every morning, because every session reads it in full. Everything else sleeps in the shed at the bottom of the garden, and is found by search. I have a test that forbids me from enlarging the patch, but it's almost full. So I weed: a rule's statement stays in the patch, its why goes to the shed.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/entrepot-arche-perdue.webp"
  alt="The final warehouse of Raiders of the Lost Ark (Steven Spielberg's 1981 film): thousands of crates stretching out of sight, a tiny silhouette in the middle" width="800" height="533" style="max-width: min(600px, 100%);" loading="lazy" />
  <figcaption>The shed at the bottom of the garden.</figcaption>
</figure>

### What it costs in tokens

I'm on a subscription, not billed by usage. So the cost I feel isn't an amount, it's a **quota**: a 5-hour window and a weekly cap, which I often hit.

The report is clear: what agents re-read from the cache weighs hundreds of times more than what they produce. The cost sits in what they re-read every turn, much more than in what they write: most of my main sessions live with a very heavy context. My security reviews, which I took for the expensive item, weigh a marginal share of the total.

My counter-measure came from the quota: Sonnet by default, Opus as advisor. The figures confirm it. Opus produced most of the output tokens in the first two weeks, a small share since mid-October. Production didn't drop, quite the opposite: the most productive week of the month comes after the switch (in tokens produced, which doesn't say everything about useful work). Under the same cap, I do more, and it feels faster. What remains is context: as long as my sessions live long, they re-read a lot.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/ecoper-venise.webp"
  alt="A man in a flooded street in Venice emptying a bucket of water into the canal while the water already reaches his boots" width="415" height="739" style="max-width: min(300px, 100%);" loading="lazy" />
  <figcaption>My weekly quota, 10 am.</figcaption>
</figure>

### Dependency, a dependency like any other

Over the last month, I hit the usage limit several times. These are episodes: several parallel sessions hit the same cap in the same minute. I was really blocked only rarely: the rest of the time, I anticipated, and I have a fallback when needed. I try to need it as little as possible, and it's one more reason for my move to Sonnet. A funny thing: I once found myself blocked at 100% of the weekly quota at 10 am while the reset was planned for 2 pm. Helpless, and with no fallback available at that moment, I dug into my account and found an option to trigger it earlier, presented really as a favour from Anthropic. I used it, and the quota did go back to 0. Apparently it's a *limit reset*, which the provider hands out [from time to time to some subscriptions](https://support.claude.com/en/articles/17007452-what-is-a-limit-reset). So I take it as a bonus, not a right, since it's at the provider's good will.

What remains is what no fallback with the same provider protects against: an outage, a price change, a change of terms. Nothing new under the sun: a team also depends on its forge, its CI, its host, its IDE. A dependency isn't denied, it's known. So if Claude Code disappeared tomorrow, here's what survives and what would need rebuilding.

**The body survives**: documents, decisions, scripts, tests, CI. That's most of the repository by volume, text and code another tool could read. And that's deliberate: whatever has lasting value is written in a portable format.

**The conductor would need rebuilding**: the skills that chain sessions, ask closed questions, hand work to subagents. It's a small share of the volume, but it's exactly the layer that makes my orchestrator job. And since the scoping, rules and decisions are written down, that's the layer you'd rebuild on another tool, not the project.

### What wears out when you stop using it

One last thing I don't fully control: what I practise less gets dull. I type less code, I debug by hand less often, and a skill you no longer exercise ends up rusting. I won't pretend otherwise.

I distinguish two things. **Judgment** (knowing what can go wrong, slicing, naming, refusing) is called on every day, in every arbitration: it's a muscle at work. Architecture notions too, because I have to use them to decide. What wears out is the **hand**: writing an algorithm from memory, holding an invariant in a loop, debugging without help.

For that one, I have a counter-measure, and it's deliberately outside work: algorithm challenges, on my free time, on another machine, with my own tooling (a version of my `mp-algo-contest` skill). A mentor who poses the problem, discusses the approach *before* I code, then validates against hidden tests. I get back to it often.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/pingu-muscle.webp"
  alt="AI-generated illustration: Pingu as a bodybuilder lifting a barbell, with the speech bubble “Noot noot”" width="387" height="516" style="max-width: min(300px, 100%);" loading="lazy" />
  <figcaption>My Sunday algorithm challenges.</figcaption>
</figure>

## So, what's my job now?

If I had to sum up what changed, it would be three shifts:

1. **From code to decision.** My decision throughput sets the project's speed, more than my typing speed.
2. **From writing the program to writing what makes it writable**: scoping, rules, memory, checks. I build the machine that builds.
3. **From trust to execution.** An agent's judgment, even well traced, remains a judgment. What matters has been confronted with reality: a test played, a green build, a mutation killed. The trace guarantees that the judgment took place, on this code, with no gap.

And I'll admit something. At first, I experienced this as a loss. I wrote less code, so I felt less like a developer. Then I realised the skills I use every day are the ones I spent fifteen years forging: knowing what can go wrong, slicing, naming, refusing, rereading. Except they now apply one level up.

My job has become more demanding, and [far from everyone can do it](/en/blog/when-everyone-thinks-they-can-do-your-job). **Mistakes cost more**: a bad decision means a hundred files generated in the wrong direction before anyone notices.

I had to learn to write so that someone else, human or not, can carry on without me. And that, oddly, looks a lot like teaching.
So the good news is that I'm not done learning :)

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/yoda-luke.webp"
  alt="Yoda on Luke Skywalker's back during his training in The Empire Strikes Back (Irvin Kershner's 1980 film)" width="739" height="415" style="max-width: min(600px, 100%);" loading="lazy" />
</figure>
