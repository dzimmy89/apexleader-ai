---
module: 1
lesson_number: 2
course: t3-code
template: v2
checked: 2026-12
---

# Lesson 2: Send Each Job to the Right Plan

:::video
id: t3-l2-overview
kind: overview
status: paused
src: /learn/video/t3-code/t3-l2-overview.mp4
captions: /learn/video/t3-code/t3-l2-overview.vtt
poster: /learn/video/t3-code/t3-l2-overview.jpg
transcript: Every AI plan is cheapest when you use its maker's own models. Claude's plan covers Claude. ChatGPT's plan covers Codex. Cursor's plan covers Cursor's and Grok's models, but bills Claude and GPT at API prices. With T3 Code you can send each job to the plan that covers it, plan with one agent, build with another, and spread one feature across two limits instead of draining one. In this lesson you'll make a routing card for Rolling Ledger and build a feature across two plans.
:::

:::key-concept
Each AI plan gives you the most for your money on its own maker's models. When one plan does every job, you run out of that plan's limits while the others sit idle. T3 Code lets you route: send each job to the plan that covers it best, and hand work from one agent to another with a short written note. It's like a small firm that sends drafting to one contractor and building to another, and pays each at their own rate.
:::

:::figure
id: map
kind: lessonmap
eyebrow: T3 Code · Lesson 2 of 4
title: From one plan draining while the others idle to routed work
alt: Founders hit one plan's limit mid-job while another plan they pay for sits half used. The lesson reads what each plan covers in-plan and at API prices, fills a routing card naming which plan does which job, plans on Claude and builds on Codex with a five-line handoff note, and keeps one AGENTS.md every agent reads. You finish with work spread across the plans you already pay for.
start:
  title: One plan drained, others idle
  text: Wait, or pay extra, mid-job.
steps:
  - title: Know what each plan covers
    text: In-plan vs API price
  - title: Fill a routing card
    text: Which plan does which job
  - title: Plan on one, build on another
    text: A five-line handoff note
end:
  big: Routed
  text: Each job on the plan that covers it, two limits sharing one feature.
source: T3 Code, Lesson 2
:::

## What you'll be able to do

- Read what each of your plans covers in-plan and what it bills at API prices
- Fill a routing card that names which plan does which job
- Plan with one agent and build with another, with a handoff note
- Keep one shared brief that every agent reads

## Why this matters

Solo founders usually hit a usage limit on one plan in the middle of a job, then either wait or pay extra, while another plan they pay for goes half used. Routing fixes that. If Claude plans a feature and Codex builds it, each plan carries part of the load. And the job often goes better too, because you're using each agent for what it's good at.

## What each plan covers, as of November 4, 2026

Prices change often. Check each vendor's pricing page before you buy or change a plan.

| Plan family | Prices | How limits work | Cheapest jobs to send it |
|---|---|---|---|
| Claude (Claude Code) | Pro $20/mo, Max $100, Ultra $200 (Max 20x was renamed Ultra in November 2026) | A 5-hour usage window plus weekly caps; Ultra drops the 5-hour window once your account is verified. Some models have their own weekly cap | Planning, writing and wording, long reasoning, reviewing a whole branch |
| ChatGPT (Codex) | Go $8, Plus $20, Pro $100, Pro $200, Pro $500 | Plus has 5-hour windows plus weekly caps. Pro has no 5-hour limit, so the weekly allowance is the cap. Since October 30, 2026, Pro $200 includes 10x Plus usage in Codex (down from 20x); Pro $500 adds faster output. Codex shares one pool with other ChatGPT agents | Building a planned feature, tests, routine fixes |
| Grok Build | Free, Plus $8, Premium $30, Super $100, Ultra $200 | One pool for Grok Build's and Grok's own models (Premium has 4x Plus usage, Super 15x). On Premium, Claude and GPT models are billed at their API list price | Quick edits on Grok Build's and Grok's models, Bugbot code review |
| T3 Code | Free | Adds no usage and sets no caps | Sends the jobs above to the right plan |

Grok Build rebuilt its plans in October 2026, when it joined The X Subscription with Grok and Grok Bot. The old $20 Individual plan is gone and Hobby is now called Free.

The rule to take away: **run each company's models on that company's plan.** Picking a Claude model inside Grok Build works, but it's billed like the API, while the same work in Claude Code counts against the Claude plan you already pay for.

:::figure
id: plans
kind: table
eyebrow: Run each model on its own plan
title: What each plan covers, November 4, 2026
alt: Claude's plan, Pro 20 dollars and Max 100 or 200, covers Claude models with a 5-hour window and weekly caps. ChatGPT's plan, Go 8 to Pro 200, covers Codex in one shared pool. Grok Build's plans, Free to Ultra 200, cover Grok Build and Grok models but bill Claude and GPT at API prices. T3 Code is free and adds no usage. Run each company's models on that company's plan.
columns: Plan | Prices | Covers in-plan | API price
rows:
  - Claude (Claude Code) | $20, $100, $200 | Claude models | None
  - ChatGPT (Codex) | $8, $20, $100, $200, $500 | Codex and GPT | None
  - Grok Build | Free, $8, $30, $100, $200 | Grok Build and Grok models | Claude and GPT
  - T3 Code | Free | Adds no usage | None
takeaway: Claude work to Claude Code, GPT work to Codex, Grok Build and Grok work to Grok Build.
source: Lesson 2, vendor pricing pages, November 4, 2026
:::

:::video
id: t3-l2-api-price-trap
kind: inline
status: paused
src: /learn/video/t3-code/t3-l2-api-price-trap.mp4
captions: /learn/video/t3-code/t3-l2-api-price-trap.vtt
poster: /learn/video/t3-code/t3-l2-api-price-trap.jpg
transcript: Here's the trap. In Cursor you can pick a Claude model, and it works. But on Cursor's Premium plan, Claude and GPT models are billed at their API list price, not from the plan pool. The same planning job in Claude Code counts against the Claude plan you already pay for. So in T3 Code, run Claude jobs on Claude Code, GPT jobs on Codex, and keep Cursor for Cursor's and Grok's own models.
:::

## Your routing card

A routing card is a short table that says which plan does which kind of job. Write it once, keep it in your project, and stop deciding job by job.

| Job | Send to | Why |
|---|---|---|
| Plan a new feature | Claude Code, plan mode | Strong at reasoning, and planning uses the Claude plan |
| Build the planned feature | Codex, in a worktree | Uses the ChatGPT plan and leaves Claude's window for review |
| Fix a typo or a colour | Grok Build or Codex, current checkout | Small and fast, so use whichever plan has the most room |
| Write or rewrite page copy | Claude Code | Wording is Claude's strength |
| Review a branch before merging | Claude Code, or Grok Build Bugbot | A second agent catches what the builder missed |
| Write tests | Codex | Routine, well defined work |

This is an example for a founder who pays for Claude Pro, ChatGPT Plus and Grok Build Plus. Yours depends on the plans you actually pay for. If you only have two, the card has two columns of choices, not three.

:::figure
id: card
kind: table
eyebrow: Your routing card
title: Which plan does which job, Rolling Ledger
alt: An example routing card for a founder on Claude Pro, ChatGPT Plus and Grok Build Plus. Planning a new feature goes to Claude Code in plan mode. Building it goes to Codex in a worktree. A typo or colour fix goes to whichever plan has room. Page copy goes to Claude Code. Branch review goes to Claude Code or Grok Build Bugbot. Tests go to Codex.
columns: Job | Send to | Why
rows:
  - Plan a new feature | Claude Code, plan mode | Reasoning, on the Claude plan
  - Build the planned feature | Codex, in a worktree | Saves Claude's window for review
  - Fix a typo or a colour | Whichever has room | Small and fast
  - Write page copy | Claude Code | Wording is its strength
  - Review a branch | Claude Code, or Bugbot | A second agent
  - Write tests | Codex | Routine, well defined
takeaway: Keep the card in AGENTS.md under "Which agent does what".
source: Lesson 2, Your routing card
:::

## Plan on one, build on another

T3 Code gives you two ways to split a job across agents.

**1. Switch at a handoff point.** Plan in one thread with Claude Code in **plan mode**, which studies the project and writes a plan without changing files. Then switch that thread to Codex, or start a new Codex thread, to build it.

The switch is lossy. The new agent doesn't see the old one's reasoning, tool calls or attachments, only the visible conversation. So always end a plan with a **handoff note**: five lines the next agent can work from.

:::figure
id: handoff
kind: annotated
eyebrow: The handoff note
title: Five lines the next agent can work from
alt: Switching agents is lossy, since the new one sees only the visible conversation, so end every plan with a five-line handoff note. Goal states the change. Files limits it to pricing.html and styles.css. Decisions records choices like defaulting to Monthly. Done when names the check, the toggle at 375 and 1280 pixels with screenshots. Don't lists what must stay untouched.
lang: text
code: |
  Goal: Monthly/Annual toggle on pricing.html. Annual = 10x monthly. [1]
  Files: pricing.html and styles.css only. [2]
  Decisions: Default to Monthly. "2 months free" under Annual. [3]
  Done when: Works at 375px and 1280px, screenshots attached. [4]
  Don't: change the header, footer or any other page. [5]
notes:
  - title: Goal
    text: The change, in one line.
  - title: Files
    text: Where it may work.
  - title: Decisions
    text: Choices already made, so it doesn't reopen them.
  - title: Done when
    text: The check you'll run.
  - title: Don't
    text: What must stay untouched.
source: Lesson 2, Plan on one, build on another
:::

```text
Handoff note for Codex
Goal: Add a Monthly/Annual toggle to pricing.html. Annual = 10x monthly.
Files: pricing.html and styles.css only.
Decisions: Default to Monthly. Show "2 months free" under Annual.
Done when: Toggle works at 375px and 1280px, screenshots attached.
Don't: change the header, footer or any other page.
```

**2. Delegate from inside a thread.** Since version 0.1.0, T3 Code gives agents a `delegate_task` tool. One agent can start a helper agent on another provider or model, wait for the result and carry on. You can ask for it in plain English: "Write the plan, then delegate the build to Codex in a new worktree and review what it returns."

:::figure
id: route
kind: flow
eyebrow: Plan on one, build on another
title: Plan on Claude, build on Codex
alt: Claude Code in plan mode writes the plan, counting against the Claude plan. A five-line handoff note carries the goal, files, decisions, done-when and don'ts. Codex builds it in its own worktree, counting against the ChatGPT plan, either after you switch or through the delegate_task tool. Claude Code checks the result against the note, and you review the pull request.
steps:
  - title: Claude Code plans
    text: Plan mode, Claude plan
    icon: list-checks
  - title: Handoff note
    text: Goal, Files, Decisions, Done when, Don't
    icon: sticky-note
  - title: Codex builds
    text: Own worktree, ChatGPT plan
    icon: hammer
  - title: Claude checks it
    text: Against the note
    icon: search-check
  - title: You review the PR
    icon: git-pull-request
    who: you
takeaway: Or ask for it in one line, "delegate the build to Codex in a new worktree".
source: Lesson 2, Plan on one, build on another
:::

:::video
id: t3-l2-delegate
kind: inline
status: paused
src: /learn/video/t3-code/t3-l2-delegate.mp4
captions: /learn/video/t3-code/t3-l2-delegate.vtt
poster: /learn/video/t3-code/t3-l2-delegate.jpg
transcript: Here's a delegated job on the Rolling Ledger site. Claude Code in plan mode reads the pricing page and writes a plan with a five-line handoff note. Then we ask it to delegate the build to Codex in a new worktree. Codex builds the toggle, Claude Code checks the result against the note, and the change becomes a pull request for us to review. Two plans shared the work, and neither hit its limit.
:::

## One brief for every agent

Every agent needs the same standing rules: who you are, how you build, and what's off limits. Don't type them into each thread. That repeats the same tokens every time and drifts between agents.

:::figure
id: brief
kind: org
eyebrow: One brief for every agent
title: One AGENTS.md, read by all three
alt: Keep one AGENTS.md in your project with who you are, how you build, what's off limits and your routing card. Codex and Grok Build read it automatically. Claude Code reads CLAUDE.md, so make that file one line, @AGENTS.md, to pull in the same rules. Don't type the rules into each thread, which repeats tokens and drifts between agents.
top:
  title: AGENTS.md
  text: Who you are, how you build, off limits, routing card.
  icon: file-text
nodes:
  - name: Codex
    text: Reads it automatically
  - name: Grok Build
    text: Reads it automatically
  - name: Claude Code
    text: Via CLAUDE.md, one line, @AGENTS.md
source: Lesson 2, One brief for every agent
:::

- Keep one **`AGENTS.md`** in your project. Codex and Grok Build read it automatically.
- Claude Code reads **`CLAUDE.md`**. Make that file one line, `@AGENTS.md`, so Claude Code pulls in the same rules.
- Add your routing card to `AGENTS.md` under a heading like "Which agent does what", so any agent can tell you when a job belongs elsewhere.

:::warning
Routing never means pooling. Use one account per provider, and a separate work account only if you genuinely have one. Don't use tools or proxies that rotate several accounts to get around limits. They break the providers' terms and can get every account banned. If you keep running out, the answer is a different plan, which Lesson 4 helps you choose.
:::

:::try-it
Look at the last three jobs you gave a coding agent. For each, write which plan you used and which plan your routing card would send it to now. Did any of them run a model on a plan that bills it at API prices?
:::

:::checkpoint
Q: You want a Claude model to plan a feature. You pay for Claude Pro and Grok Build Premium. Where should the planning run?
- [ ] In Grok Build, because it's already open
- [x] In Claude Code, so it counts against the Claude plan
- [ ] It doesn't matter, the cost is the same
Why: On Grok Build's Premium plan, Claude models are billed at their API list price. In Claude Code, the same work uses the Claude plan you already pay for.
:::

:::checkpoint
Q: You switch a thread from Claude Code to Codex. What does Codex get?
- [ ] Everything, including Claude's reasoning and tool results
- [x] The visible conversation, but not Claude's reasoning, tool calls or attachments
- [ ] Nothing at all, so you have to start over
Why: Switching mid-thread is lossy. That's why every handoff ends with a short note that says the goal, the files, the decisions, what done looks like, and what not to touch.
:::

:::takeaways
- Each plan is cheapest on its own maker's models. Grok Build bills Claude and GPT models at API prices on Premium.
- A routing card decides once which plan does which job.
- Plan on one agent, build on another, and always write a five-line handoff note.
- One `AGENTS.md` for every agent, with `CLAUDE.md` pointing at it.
:::

## Go deeper

- [T3 Code](https://t3.codes/) - supported agents and multi-agent threads
- [A deep dive into T3 Code](https://flaviocopes.com/t3-code/) - model switching, `delegate_task` and plan mode
- [Codex usage limits and pricing](https://www.developersdigest.tech/blog/codex-usage-limits-pricing-2026) - ChatGPT plans and Codex windows, updated October 2026
- [Cursor plan changes](https://pricingsaas.com/companies/cursor/diffs/2026W43) - the October 19, 2026 plan rebuild
- [The Agent Build Line, Lesson 4](/university/agent-build-line) - run Claude Code and Codex side by side in worktrees with Orca
