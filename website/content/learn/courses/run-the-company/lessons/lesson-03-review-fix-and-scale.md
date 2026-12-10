---
module: 1
lesson_number: 3
course: run-the-company
template: v3
checked: 2026-12
needs: run-the-company/2
pairs: ai-sales/9, always-on-agents/5
---

# Lesson 3: Review, Fix and Scale

:::key-concept
At the end of the week, review your company the way a manager reviews a team. What got done? What went wrong? What did each agent cost, and what did it earn? Then make three kinds of change. Fix an agent's instructions. Pull back access. Or give a proven agent a little more to do. More responsibility is earned in clean weeks. It is never assumed.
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

- Score each agent on a one-page report card
- Turn every correction into a lasting fix in that agent's instructions
- Run a monthly check of access and costs
- Decide when to give an agent more, add a new one or retire one

## Before you start

You need:

- Your scorecard and decisions from Lesson 1
- Your `Corrections` document and daily records from Lesson 2
- About an hour on Friday afternoon

## Why this matters

Agents do not get better by themselves. The instructions you wrote in week one still drive most of what they do. They repeat the same mistake until you change those instructions.

Meanwhile, scheduled jobs keep running, logins pile up and costs quietly grow.

The Friday review turns a week of small annoyances into lasting fixes. It also lets you make growth decisions with evidence, not excitement.

## Step 1: Gather the evidence

You built these during the week.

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

- **Scorecard** from Monday, with Friday's numbers added
- **Decision Log** from the Monday session
- **Triage Log** and the Friday summary from Exercise 2
- **Corrections** document with every miss
- Each agent's own record of what it did, such as a Grok Bot's run history, a Dot's Activity View or Duet's chat
- **Friday usage report** from the T3 Code course, if you use it

1. Ask Duet, or Claude with the files attached, for a first draft. Paste this:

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

2. Check the draft against the documents.

You should have a one-page review of the week.

## Step 2: Fill in the agent report card

Score each agent on the same five lines. Keep it honest and short.

| Line | Question | Good looks like |
|---|---|---|
| Output | Did it do the assigned work? | All assignments done or clearly blocked |
| Accuracy | How many corrections did it need? | Falling week over week |
| Boundaries | Did it stay inside its job and ask at the right points? | Zero actions outside scope, no surprise sends |
| Your time | How long did its approvals and fixes take you? | Shrinking; well under its time saved |
| Cost | What did it use this week (plan usage, add-on usage, ad spend it recommended)? | Inside the budget you set |

1. Make one card per agent.
2. Mark any agent with a "Boundaries" problem.

An agent with a boundaries problem gets nothing new that week, however good its work.

You should have one short card for each agent.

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

Every line in your Corrections document becomes one of three fixes.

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

- **Instruction fix.** The agent did not know. Add a line to its instructions. For example: "Never use customer names in posts without a 'permission: yes' note in the calendar."
- **Access fix.** The agent could reach something it should not, or could not reach what it needed. Remove access, or add the smallest access that solves it.
- **Process fix.** The handoff was the problem. For example, the Sales Bot's report arrived after Duet's brief ran. Move the report to 7:30 AM.

1. Ask the agent to propose its own instruction fix. Paste this into its chat:

```text
This week you made these mistakes (pasted from Corrections). For each, propose
one line to add to your job description or skill that would prevent it. Don't
change anything yet. Show me the full updated job description for approval.
```

2. Edit the result yourself and save it.
3. Test the change on something safe before the next real run. In Grok Bot, use Test run. For a Dot, give it a one-off sample job. For Duet, tell it in the chat and watch Monday's brief.

You should see the mistake not repeat in the test.

:::warning
Once a month, check access. List every agent, every account it can sign in to, its role and when you last reviewed it. Remove anything unused. Replace any secret key that was ever pasted somewhere it should not be. In Grok Bot, all Bots share one computer, so sign out of sites no Bot needs. A forgotten login is all risk and no benefit.
:::

## Step 4: Decide what to scale

Use simple written rules, so excitement does not make the call.

**Give an agent more to do** after two to four clean weeks. Clean means no boundaries problems, fewer corrections each week and numbers that hold up when you check them. Add one small thing: one new channel, one new kind of job or a slightly larger ad budget that you approve. Your approval on public actions and money never goes away.

**Add a new agent** when one job keeps showing up in your Triage Log with no owner, and it takes you more than an hour a week. Write its instructions, access list and report format before you create it.

**Retire or pause an agent** when it costs you more time than it saves, three weeks in a row. Pause its scheduled jobs, sign it out and remove its access. Keep its last instructions in case you come back to it.

**Upgrade your plan** only when a limit blocks work on your scorecard priorities. A shiny new feature is not a reason. Check the current pricing pages first.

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

1. Paste your rules and report cards into Claude with this:

```text
Here are my agent report cards for the last 3 weeks (pasted). Apply these rules:
[paste the scale, add, retire rules]. For each agent, recommend: keep as is,
scale (name the one step), fix (name the fix), or retire. Explain in one line each.
```

2. Read the advice. Then write your own decision in the Decision Log.

You should have one decision per agent: keep, scale, fix or retire.

:::try-it
Pick the agent that annoyed you most this week. Write the one sentence you wish its instructions had said. Paste it into its instructions now. Most founders never make that fix.
:::

## Step 5: Close the loop

1. Write next Monday's starting point: what you changed in each agent, what you are testing and any target you are adjusting.
2. Put it at the top of the reports place.

You should see that note first when Monday's session starts.

That is the whole system. Monday sets the week. The daily brief runs it. Friday improves it. Repeat it, and the company gets a little better each week while your hours stay about the same.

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

## If it goes wrong

- **You have no Corrections document.** Start one now. Write down this week's misses from memory.
- **The same mistake came back.** The fix was too vague. Make it one clear "Never" or "Always" line.
- **You cannot tell what an agent costs.** Check your plan's usage page. Write the number on its card each Friday.
- **You want to give a new agent everything.** Start it with one job and read-only access.

:::checkpoint
Q: Your Marketing Bot had excellent results this week but once posted a reply to a customer comment without approval. Should you expand its scope next week?
- [ ] Yes, its results earned it
- [x] No; fix the boundary first (instructions, Ask first rule, scheduler role) and require clean weeks before any new scope
- [ ] Yes, but only to one more channel
Why: Boundary problems disqualify scaling that week. Results don't make an unapproved public action acceptable.
:::

:::takeaways
- Review each agent on output, accuracy, boundaries, your time and cost.
- Every correction becomes an instruction, access or process fix. Test it before the next real run.
- Check access and costs each month. Remove what is not used.
- Scale in small steps after clean weeks. Your approval on public actions and money stays for good.
:::

## Go deeper

- [Grok Bot: Manage and protect](https://docs.x.ai/grok-bot/approvals-security-and-privacy) - good practice for reviewing what a Bot can reach
- [Grok Bot: Skills, routines and automations](https://docs.x.ai/grok-bot/skills-routines-and-automations) - Test run and run history
- [OpenAI Help: Dots privacy, security and safety FAQs](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs) - Activity View, Custom Rules and what approvals cover
- [SiliconANGLE: Anthropic introduces Claude Duet](https://siliconangle.com/2026/10/22/anthropic-introduces-claude-duet-a-proactive-ai-agent-for-professionals/) - Duet's limits and why to check its judgment
