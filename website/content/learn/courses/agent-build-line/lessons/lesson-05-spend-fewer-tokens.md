---
module: 1
lesson_number: 5
course: agent-build-line
template: v3
checked: 2026-12
needs: agent-build-line/4, t3-code/3
pairs: t3-code/4, agent-skills/1
---

# Lesson 5: Spend Fewer Tokens

:::video
id: bl-l5-overview
kind: overview
status: paused
src: /learn/video/agent-build-line/bl-l5-overview.mp4
captions: /learn/video/agent-build-line/bl-l5-overview.vtt
poster: /learn/video/agent-build-line/bl-l5-overview.jpg
transcript: Every time an agent starts a job, it reads. It opens files to find its way around, and it reads long logs and test output line by line. All of that counts against your plan, and on a busy day it's most of what you spend. Two free tools cut it down. Graphify builds a map of your project once, so the agent asks the map before it opens a dozen files. Headroom shrinks the long, repetitive stuff, like logs and JSON, before it reaches the model. In this lesson you'll install both, and then do the part most people skip: measure what they actually save on your project.
:::

:::key-concept
A **token** is the unit your plan counts. One token is about three-quarters of a word. AI builders spend most of their tokens **reading**, not writing. **Graphify** turns your project into a map of what connects to what. The builder asks the map and skips opening files one by one. **Headroom** shrinks what the builder reads, such as long logs, before it is sent. Both make claims. **Your own before-and-after numbers** decide whether you keep them.
:::

:::figure
id: map
kind: lessonmap
eyebrow: The Agent Build Line · Lesson 5 of 6
title: From three agents reading everything to a cheaper job you measured
alt: With three agents in parallel, reading costs three times as much, and agents spend most tokens reading. The lesson shows where tokens go, installs Graphify to build a project map the agent queries instead of opening files, installs Headroom to compress logs and JSON, and runs one real job with and without each tool to keep only what your own numbers justify.
start:
  title: Reading everything
  text: Three agents, three times the cost.
steps:
  - title: Graphify
    text: A map, not every file
  - title: Headroom
    text: Smaller logs and JSON
  - title: Measure
    text: With and without
end:
  big: Your numbers
  text: Keep a tool only if it saves a fifth or more.
source: The Agent Build Line, Lesson 5
:::

## What you'll be able to do

- Say where a builder's tokens go
- Install Graphify, build a map of your project and ask it questions
- Install Headroom and run Claude Code through it
- Measure the same job with and without each tool
- Decide from your numbers whether to keep each one

## Before you start

You need:

- A project with more than a handful of files, such as the portal
- Claude Code, and one job you do often
- About an hour

If you rarely hit your plan's limits, skip this lesson. These tools only pay off on bigger projects and heavy use.

## Why this matters

In the T3 Code course you stretched your limits by sending each job to the right plan. This is the other half: making each job cheaper.

With three builders running side by side, reading costs three times as much. A 30% cut there is like an extra morning of work every week.

The catch is that savings depend on your project. Both tools publish honest tests. Both say where they do not help much. So this lesson ends with a test, not a promise.

:::figure
id: where
kind: table
eyebrow: Where tokens go
title: Where tokens go, and which tool helps
alt: An agent job spends tokens in three places. Finding its way around the code, which Graphify cuts with a queryable map. Reading logs, test output and search results, which Headroom compresses. And writing the change, which stays about the same with either tool.
columns: Where tokens go | Tool that helps
rows:
  - Finding its way around the code | Graphify
  - Reading logs, tests, search results | Headroom
  - Writing the change | Neither
takeaway: Agents spend most tokens reading, not writing.
source: Lesson 5, Where tokens go
:::

## Step 1: Map your project with Graphify

Graphify is a free Claude Code skill. It reads your project, works out what connects to what and saves a map your builder can use for weeks.

1. Ask Claude Code to run the install. It needs Python 3.10 or later:

```bash
pip install graphifyy && graphify install
```

The package name has two y's.

2. Open Claude Code in your project and type:

```text
/graphify .
```

You should see a new `graphify-out/` folder. Inside, `GRAPH_REPORT.md` is a plain summary of the main parts. `graph.html` is a map you can open in a browser.

3. Ask questions through it:

```text
/graphify query "what happens between a receipt upload and the monthly summary?"
/graphify path "uploadReceipt" "monthlyTotals"
```

You should see an answer that names the files involved, without the builder opening them all.

Each link in the map is tagged. **EXTRACTED** means found in the code. **INFERRED** means a fair guess. **AMBIGUOUS** means unsure. Trust the first. Check the other two.

:::figure
id: tags
kind: cards
eyebrow: Graphify
title: Three kinds of connection in the graph
alt: Graphify tags each connection in the graph. EXTRACTED means it was found in the code, and you can trust it. INFERRED is a reasonable guess to check. AMBIGUOUS needs checking too. The graph lives in graphify-out with a plain report, a browsable map and the JSON the agent queries.
items:
  - title: EXTRACTED
    tag: Trust it
    text: Found in the code.
    icon: circle-check
    key: true
  - title: INFERRED
    tag: Check it
    text: A reasonable guess.
    icon: circle-question-mark
  - title: AMBIGUOUS
    tag: Check it
    text: Could go either way.
    icon: circle-alert
source: Lesson 5, Build and use the graph
:::

To keep the map current, run `/graphify . --update` after a change. It reads only the files that changed.

Code is read on your computer. Docs and images are read by Claude, so they count against your plan once, when the map is built. Do not point it at a folder of client files.

### When Graphify helps

Graphify's own numbers: about 71 times fewer tokens per question on a 52-file mix of code, papers and images. And roughly no saving on a 6-file project, because 6 files fit in view anyway.

The saving grows with the size of the project. A small site will not gain much. A portal might.

:::video
id: bl-l5-graphify
kind: inline
status: paused
src: /learn/video/agent-build-line/bl-l5-graphify.mp4
captions: /learn/video/agent-build-line/bl-l5-graphify.vtt
poster: /learn/video/agent-build-line/bl-l5-graphify.jpg
transcript: Here's Graphify on the Rolling Ledger portal. We type slash graphify dot, and two minutes later there's a report and a map. The map shows the receipts table in the middle, with the upload page, the summary page and the Stripe webhook all connected to it. We ask how a receipt reaches the monthly summary, and the agent answers from the graph without opening a single file.
:::

## Step 2: Shrink what the builder reads with Headroom

Headroom sits between your builder and the AI, on your computer. It shrinks what is sent: long logs, repeated data, big search results. It keeps the lines that matter, such as an error in the middle of a log. It keeps the full original on your computer in case the AI needs it.

Ask Claude Code to run the install, then start a session through it:

```bash
uv tool install --python 3.13 "headroom-ai[all]"
headroom wrap claude
```

You should see Claude Code start as usual. Run `headroom savings` later to see what it saved.

`headroom unwrap claude` undoes it all. `headroom doctor` checks it is working. It also works with Codex and others, for example `headroom wrap codex`.

### When Headroom helps

Headroom's measured results: 21% to 57% fewer input tokens across four jobs, and over 90% on repeated data and log lines. On plain writing it saves very little.

Busy builds, test runs and database output are where it earns its place.

:::figure
id: savings
kind: bars
eyebrow: When each tool helps
title: The vendors' own numbers, as ceilings
alt: The vendors' own benchmarks show where each tool helps. Graphify saved about 71 times fewer tokens per question on a 52-file mixed project, and roughly nothing on a 6-file one. Headroom measured 21 to 57 percent fewer input tokens across four agent jobs, over 90 percent on repeated JSON and logs, and very little on plain prose. Treat these as ceilings, not forecasts.
unit: '% saved'
items:
  - label: Headroom, repeated JSON and logs
    value: 90
    display: 90%+
  - label: Headroom, mixed agent jobs, upper
    value: 57
    display: up to 57%
  - label: Headroom, mixed agent jobs, lower
    value: 21
    display: 21%
  - label: Graphify, a 6-file project
    value: 1
    display: About none
    tone: muted
note: Graphify's 71x was on a 52-file project. Your test is the only number that counts.
source: Lesson 5, Graphify and Headroom benchmarks
:::

:::figure
id: measure
kind: flow
eyebrow: Test it on your project
title: Measure before you keep it
alt: Pick one real job you do often. Run it on a throwaway branch with plain Claude Code and note usage before and after. Run it again from the same start with Graphify built and Headroom wrapped, and note usage. Check the two results are equally good, then compare. Keep a tool only if it saved a fifth or more, and write the numbers in notes/token-test.md.
steps:
  - title: One real job
    icon: list-todo
    who: you
  - title: Plain run, /usage
    icon: gauge
    who: agent
  - title: With the tools, /usage
    icon: gauge
    who: agent
  - title: Same quality?
    icon: scale
    who: you
  - title: Keep if 20%+ saved
    text: notes/token-test.md
    icon: check
    who: you
source: Lesson 5, Test it on your project
:::

## Step 3: Test it on your project

Pick one real job you do often, such as "add a field to the receipts form and update its tests". A patio builder might pick "add a new paver type to the quote form". Run it twice from the same starting point.

1. Run it with plain Claude Code. Note the usage from `/usage` before and after.
2. Run it again with Graphify built and Headroom on. Note the usage again.
3. Check the two results are equally good.
4. Write both numbers in `notes/token-test.md`.

You should see two usage numbers side by side.

Keep a tool only if it saves a fifth or more without making the work worse. Next quarter, when the project is bigger, run the test again.

## If it goes wrong

- **`pip` refuses with an "externally managed environment" error.** On a Mac, use `pipx install graphifyy`, then `graphify install`.
- **Graphify shows no saving.** Your project is small. That is expected. Its value there is the map.
- **The builder misses things with Headroom on.** Run `headroom unwrap claude`. A saving that hurts quality is not a saving.
- **You have no baseline.** Run the job once with neither tool first. Without that number, nothing can prove it helped.

:::warning
Vendor numbers are measured on their test projects, not yours. Treat "up to 95% savings" as a ceiling, never a forecast. A tool that saves tokens but makes the AI miss things saves you nothing. Compare the quality of the two results, not just the usage.
:::

:::try-it
Open Claude Code's `/usage` before and after one ordinary job today, and write the difference down. That's your baseline. Without it, no tool can prove it helped.
:::

:::checkpoint
Q: Your project has eight files. Graphify reports almost no token saving. Why?
- [ ] Graphify is broken
- [x] Eight files fit in the agent's view anyway; the saving grows with project size
- [ ] You need to pay for the full version
Why: Graphify's own benchmarks show roughly no saving on a 6-file project and large savings on a 52-file one. On a small project its value is the map, not the tokens.
:::

:::checkpoint
Q: Headroom's site shows 90% savings. What should you expect on your project?
- [ ] 90%
- [ ] Nothing; the number is made up
- [x] Whatever your own before-and-after test shows, likely highest on logs and JSON and lowest on prose
Why: The 90% is measured on repeated JSON and logs. On mixed agent work Headroom measured 21% to 57%. Your own test is the only number that counts.
:::

:::takeaways
- Builders spend most tokens reading: finding their way around and reading output.
- Graphify builds a project map the builder asks. It pays off on bigger projects.
- Headroom shrinks logs, repeated data and search results before they are sent.
- Run one real job with and without each tool. Keep it only if your numbers say so.
:::

## Go deeper

- [Graphify](https://github.com/safishamsi/graphify) - install, commands and the worked benchmarks
- [Headroom](https://github.com/headroomlabs-ai/headroom) - install, agent wrapping and the measured savings
- [Headroom docs](https://docs.headroomlabs.ai) - proxy, savings and settings
- [Claude Code costs](https://code.claude.com/docs/en/costs) - how usage is counted and how to keep it down
