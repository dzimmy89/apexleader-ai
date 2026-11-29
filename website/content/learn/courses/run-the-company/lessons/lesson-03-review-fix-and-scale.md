---
module: 1
lesson_number: 3
course: run-the-company
template: v2
---

# Lesson 3: Review, Fix and Scale

:::key-concept
At the end of the week, you review your company the way a manager reviews a team: what got done, what went wrong, what each agent cost, and what each one earned. Then you make three kinds of change: fix a job description, pull back access, or give a proven agent a little more scope. Scope is earned in clean weeks, never assumed.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Run the Company · Lesson 3 of 3
title: From repeated mistakes to a company that improves every week
alt: Agents don't get better on their own and repeat the same mistake until you change their instructions, while routines, logins and usage quietly grow. The lesson gathers the week's evidence, scores each agent on a five-line report card, turns every correction into an instruction, access or process fix, audits access monthly, and decides with written rules when to scale, add or retire an agent.
start:
  title: The same mistake
  text: Repeated until you change it.
steps:
  - title: Report cards
    text: Five lines per agent
  - title: Fix, don't fume
    text: Instruction, access, process
  - title: Scale on rules
    text: Clean weeks first
end:
  big: Better weekly
  text: While your hours stay about the same.
source: Run the Company, Lesson 3
:::

## What you'll be able to do

- Score each agent on a one-page report card using the week's logs
- Turn every correction into a permanent fix in that agent's job description
- Run a monthly access and cost audit
- Decide when to scale an agent, add a new one, or retire one

## Why this matters

Agents don't get better on their own. A Grok Bot keeps its role context and a Dot learns your preferences, but the instructions you wrote in week one still drive most of their behavior, and they will repeat the same mistake until you change them. Meanwhile, routines keep running, logins pile up, and usage quietly grows. The Friday review is where you turn a week of small frustrations into lasting fixes, and where you make growth decisions with evidence instead of excitement.

## Step 1: Gather the evidence

You built the inputs during the week:

:::figure
id: evidence
kind: cards
eyebrow: Step 1 · Gather the evidence
title: Five inputs you built during the week
alt: The Friday review draws on inputs you built during the week. The scorecard, updated with Friday's numbers. The Decision Log from Monday. The Triage Log from the daily briefs. The Corrections doc with every miss. And each agent's activity record, Grok Bot run history, Dot Activity, merged pull requests and Duet's thread, plus any usage report.
items:
  - title: Scorecard
    text: Friday's numbers.
    icon: gauge
  - title: Decision Log
    text: From Monday.
    icon: list-checks
  - title: Triage Log
    text: From the daily briefs.
    icon: inbox
  - title: Corrections
    tag: Most useful
    text: Every miss this week.
    icon: pencil
    key: true
  - title: Activity records
    text: Run history, Activity, PRs, usage.
    icon: history
source: Lesson 3, Step 1
:::

- **Scorecard** from Monday, updated with Friday's numbers
- **Decision Log** from the Monday session
- **Triage Log** and the Friday summary from Exercise 2
- **Corrections** doc with every miss
- Each agent's activity record: Grok Bot routine run history, Dot Activity View, your builder's merged pull requests, Duet's thread
- **Friday usage report** from the T3 Code course, if you run your coding agents there: tokens, limit hits and a keep, upgrade or drop decision for each AI plan

Ask Duet (or your fallback) to assemble a first draft, then check it:

```text
Using the Scorecard, Decision Log, Triage Log and Corrections docs for this week,
draft a one-page review:
1. Scorecard: each number vs target, on track / watch / off track
2. For each agent: tasks completed, corrections needed, approvals it asked for,
   anything it did outside its written job
3. The 3 biggest time sinks for me this week
4. Draft fixes: one proposed change per agent
Use only what's in the docs. Mark anything uncertain. Don't send this to anyone.
```

## Step 2: The agent report card

Score each agent on the same five lines. Keep it honest and short.

| Line | Question | Good looks like |
|---|---|---|
| Output | Did it do the assigned work? | All assignments done or clearly blocked |
| Accuracy | How many corrections did it need? | Falling week over week |
| Boundaries | Did it stay inside its job and ask at the right points? | Zero actions outside scope, no surprise sends |
| Your time | How long did its approvals and fixes take you? | Shrinking; well under its time saved |
| Cost | What did it use this week (plan usage, add-on usage, ad spend it recommended)? | Inside the budget you set |

A report card with a "boundaries" problem is never a scaling candidate that week, however good the output.

:::figure
id: card
kind: checklist
eyebrow: Step 2 · The agent report card
title: Five lines, the same for every agent
alt: Score each agent on five lines. Output, did it do the assigned work. Accuracy, corrections falling week over week. Boundaries, zero actions outside scope and no surprise sends. Your time, approvals and fixes well under the time it saves. And cost, inside the budget you set. A boundaries problem rules out scaling that week, however good the output.
items:
  - status: pass
    title: Output
    text: All assignments done or clearly blocked
  - status: pass
    title: Accuracy
    text: Corrections falling week over week
  - status: fail
    title: Boundaries
    text: Any action outside scope rules out scaling
  - status: check
    title: Your time
    text: Well under the time it saves
  - status: check
    title: Cost
    text: Inside your budget
source: Lesson 3, Step 2
:::

## Step 3: Fix, don't fume

Every line in your Corrections doc becomes one of three fixes:

:::figure
id: fixes
kind: table
eyebrow: Step 3 · Fix, don't fume
title: Every correction becomes one of three fixes
alt: Every correction becomes one of three fixes. An instruction fix when the agent didn't know, such as never using customer names in posts without a permission note. An access fix when it could reach something it shouldn't, or couldn't reach what it needed. A process fix when the handoff was the problem, such as moving the Sales Bot's report to 7:30 so it lands before Duet's brief.
columns: Fix | When | Example
rows:
  - Instruction | It didn't know | No customer names without permission
  - Access | Wrong reach | Remove it, or add the smallest access
  - Process | The handoff broke | Sales report moved to 7:30 AM
takeaway: Test every change on a safe input before the next live run.
source: Lesson 3, Step 3
:::

1. **Instruction fix.** The agent didn't know. Add a line to its job description, skill or Custom Rules. Example: "Never use customer names in posts without a 'permission: yes' note in the calendar."
2. **Access fix.** The agent could reach something it shouldn't, or couldn't reach what it needed. Remove access, or add the smallest access that solves it.
3. **Process fix.** The handoff was the problem. Example: the Sales Bot's report arrived after Duet's brief ran, so move the routine to 7:30 AM.

Ask the agent itself to propose the instruction fix, then edit it yourself:

```text
This week you made these mistakes (pasted from Corrections). For each, propose
one line to add to your job description or skill that would prevent it. Don't
change anything yet. Show me the full updated job description for approval.
```

Test the change on a safe input before the next live run. For Grok Bot routines, that's Test run; for a Dot, give it a one-off sample task; for Duet, tell it in the thread and watch Monday's brief.

:::warning
Once a month, run an access audit. List every agent, every account it can log into, its role, and when you last reviewed it. Remove anything unused. Rotate any API key that was ever pasted somewhere it shouldn't have been. On Grok Bot, remember all Bots share one computer: sign out of sites no Bot needs. A forgotten login is a risk with no upside.
:::

## Step 4: Decide what to scale

Use simple, written rules so excitement doesn't make the call.

**Give an agent more scope** when it has had two to four clean weeks: no boundary problems, corrections trending down, and its numbers reliable when you spot-check them. Scale in one small step: one new channel, one new task type, or a slightly larger ad budget you approve. The approval gates on public actions and money never go away.

**Add a new agent** when one job keeps showing up in your Triage Log as delegated work that no agent owns, and it takes you more than an hour a week. Write its job description, access table and report format before you create it.

**Retire or pause an agent** when it costs you more time in corrections and approvals than it saves, three weeks running. Pause its routines, sign it out, remove its access, and keep its last job description in case you return to it.

:::figure
id: scale
kind: compare
eyebrow: Step 4 · Decide what to scale
title: Written rules, so excitement doesn't make the call
alt: Give an agent more scope after two to four clean weeks with no boundary problems, corrections trending down and reliable numbers, in one small step. Add a new agent when unowned delegated work takes you over an hour a week. Retire or pause one when it costs more time than it saves three weeks running, pausing routines, signing it out and removing access.
before:
  label: Retire or pause
  title: Costs more than it saves
  items:
    - Three weeks running
    - Pause, sign out, remove access
    - Keep its last job description
after:
  label: Scale
  title: Two to four clean weeks
  items:
    - No boundary problems
    - Corrections trending down
    - One small step at a time
takeaway: Approval gates on public actions and money never go away.
source: Lesson 3, Step 4
:::

**Upgrade your plan** only when a usage limit blocks work on your scorecard priorities, not because a new feature looks good. Compare against the stack you chose in Start Here, and check the vendors' current pricing pages.

```text
Here are my agent report cards for the last 3 weeks (pasted). Apply these rules:
[paste the scale, add, retire rules]. For each agent, recommend: keep as is,
scale (name the one step), fix (name the fix), or retire. Explain in one line each.
```

The recommendation is input. The decision is yours, written in your Decision Log.

:::try-it
Pick the agent that annoyed you most this week. Write the one sentence you wish its instructions had said. Paste it into its job description now. That's a fix most founders never make.
:::

## Step 5: Close the loop

Finish the review by writing next Monday's starting point: what you changed in each agent, what you're testing, and any scorecard target you're adjusting. Put it at the top of the reports place so Monday's session starts there. That is the whole operating system: Monday sets the week, the daily brief runs it, Friday improves it. Repeat it, and the company gets a little better every week while your hours stay about the same.

:::figure
id: loop
kind: loop
eyebrow: Step 5 · Close the loop
title: The whole operating system
alt: The whole operating system is a weekly loop. Monday sets the week with the scorecard, decisions and assignments. The daily brief runs it with approvals and delegation. Friday improves it with report cards and fixes. Friday ends by writing next Monday's starting point at the top of the reports place, so the company gets a little better every week.
steps:
  - title: Monday sets the week
    icon: calendar
  - title: The daily brief runs it
    icon: sunrise
  - title: Friday improves it
    icon: wrench
  - title: Next Monday's starting point
    icon: flag
center: A little better each week
source: Lesson 3, Step 5
:::

:::checkpoint
Q: Your Marketing Bot had excellent results this week but once posted a reply to a customer comment without approval. Should you expand its scope next week?
- [ ] Yes, its results earned it
- [x] No; fix the boundary first (instructions, Ask first rule, scheduler role) and require clean weeks before any new scope
- [ ] Yes, but only to one more channel
Why: Boundary problems disqualify scaling that week. Results don't make an unapproved public action acceptable.
:::

:::takeaways
- Review each agent on output, accuracy, boundaries, your time and cost
- Every correction becomes an instruction, access or process fix, tested before the next live run
- Audit access and costs monthly; remove what isn't used
- Scale in small steps after clean weeks; approvals on public actions and money stay forever
:::

## Go deeper

- [Grok Bot: Manage and protect](https://docs.x.ai/grok-bot/approvals-security-and-privacy) - recommended practices for reviewing connectors, routines and access
- [Grok Bot: Skills, routines and automations](https://docs.x.ai/grok-bot/skills-routines-and-automations) - editing skills, Test run and routine run history
- [OpenAI Help: Dots privacy, security and safety FAQs](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs) - Activity View, Custom Rules and what approvals cover
- [SiliconANGLE: Anthropic introduces Claude Duet](https://siliconangle.com/2026/10/22/anthropic-introduces-claude-duet-a-proactive-ai-agent-for-professionals/) - Duet's limits and why to check its judgment
