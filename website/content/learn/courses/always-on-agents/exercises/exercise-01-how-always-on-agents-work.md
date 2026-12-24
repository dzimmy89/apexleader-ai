---
module: 1
lesson_number: 1
course: always-on-agents
template: v3
---

# Exercise 1: Write Your First Always-On Job Spec

:::key-concept
At the end you have one repeating chore written up as a job for an AI helper that works while you are away. The page says what starts the job, what the helper does, where it must stop and ask, and how it reports back. You use it in the next exercises.
:::

**Time:** 25 minutes · **You'll need:** any AI chat, your Delegation Map from The One-Person Company course if you have it · **Builds on:** Lesson 1

## Warm-up

:::checkpoint
Q: Which job is a true always-on job?
- [ ] Write a one-off blog post about our launch
- [x] Every weekday morning, flag client emails waiting over 24 hours and draft replies for my approval
- [ ] Brainstorm names for a new service
Why: It has a trigger (each morning), an action, a gate (approval) and a report. One-off creative work suits a chat tool.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 25 minutes
title: Where you start, and what you'll have in 25 minutes
alt: You start with moments last month when you wished someone had noticed something first. You finish with Always-On Job Spec 1, with all seven fields filled, a specific trigger, every app given a route and the lowest access level that works, a gate covering sends, posts, deletes and money, and a plan for urgent items that land between checks.
before:
  label: Where you start
  title: Things nobody noticed
  items:
    - A late invoice, a missed email
    - No written job for an agent
after:
  label: What you'll have
  title: Always-On Job Spec 1
  items:
    - Seven fields, a specific trigger
    - Lowest access per app
    - A gate on sends, posts, deletes, money
    - A plan for gaps between checks
source: Exercise 1
:::

1. **Pick the business.** Use yours, or the sample *Rolling Ledger*: bookkeeping and invoicing for independent food truck owners, run by one founder.

2. **List five moments.** Think of last month. When did you wish someone had noticed something first? A late invoice, a missed email, a calendar clash, a lead that went quiet, a supplier price change.

3. **Choose one.** It should repeat at least weekly and not touch money directly.

4. **Write the spec.** Use this format:

```text
JOB NAME:
TRIGGER: (schedule or event: "every weekday 7 a.m.", "new email from a client")
ACTION: (what it does, in steps)
GATE: (what it must not do without me; what it never does)
REPORT: (what it tells me, where, how often)
APPS: (each app, and: connector / computer use / not needed)
ACCESS LEVEL: (read / draft / act, per app)
```

5. **Test it.** Paste this into an AI chat:

```text
Here is a job spec for an always-on AI agent: [paste].
Find: any step that sends something outside the business without my approval;
any access beyond what the job needs; anything involving money; any trigger
that is vague. Also tell me what could go wrong if an urgent item arrives
between the agent's checks. Suggest fixes. Keep it under 200 words.
```

   You should get a short list of weak spots and a fix for each.

6. **Apply the fixes.** The gate is the point where the helper stops and asks you. Make sure it covers sending, posting, deleting and changing settings. Money must say "never".

7. **Save it.** Name it "Always-On Job Spec 1".

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 25 minutes, step by step
alt: List five trigger moments from last month. Choose one that repeats weekly and touches no money. Write the seven-field spec, name, trigger, action, gate, report, apps and access level. Pressure-test it with an AI chat for unapproved sends, extra access, money and vague triggers. Apply the fixes and save it.
steps:
  - title: Five trigger moments
    time: 5 min
    who: you
  - title: Choose one
    text: Weekly, no money
    time: 2 min
    who: you
  - title: Write the spec
    text: Seven fields
    time: 8 min
    who: you
  - title: Pressure-test it
    time: 5 min
  - title: Fix and save
    time: 5 min
    who: you
source: Exercise 1, steps 1 to 7
note: Times are estimates
:::

## If you get stuck

- **Every chore you think of involves money.** Split it. The helper finds and drafts. You pay.
- **Your trigger is vague, like "when needed".** Make it a time or an event: "every weekday at 7am" or "new email from a client".
- **The job has ten steps.** Cut it to the first three. A small job that runs beats a big one that breaks.

## Done when

- [ ] The spec has all seven fields filled in
- [ ] The trigger is specific (a time or an event)
- [ ] Every app has a route (connector or computer use) and the lowest access level that works
- [ ] The gate covers sends, posts, deletes and money
- [ ] You've noted how you'll handle urgent items that land between checks

:::figure
id: result
kind: annotated
eyebrow: What step 4 looks like
title: Rolling Ledger's first job spec
alt: A sample spec for Rolling Ledger. The trigger is every weekday at 7 a.m. The action finds invoices over 14 days late and drafts a reminder for each. Apps are Gmail by connector at draft level and the invoicing site by computer use at read level. The gate says never send, delete or touch payments, and drafts wait for approval.
lang: text
code: |
  TRIGGER: Every weekday 7 a.m. [1]
  ACTION: Find invoices 14+ days late. Draft a reminder for each. [2]
  APPS: Gmail (connector, draft). Invoicing site (computer use, read). [3]
  GATE: Never send, delete or touch payments. Drafts wait for me. [4]
notes:
  - title: A specific time
    text: Not "regularly".
  - title: Steps in plain words
    text: One job, no extras.
  - title: Route and access per app
    text: The lowest level that works.
  - title: The gate
    text: Sends and money stay with you.
source: Exercise 1, sample result
:::

A patio builder's first job might be: every weekday at 6am, list new quote requests and draft a reply for each. Never send.

:::coached
**For 1-on-1 coaching clients.** Write three specs, not one, from your real business.

1. Write specs for three different triggers: one inbox-based, one calendar-based, one web-app routine.
2. For each, estimate weekly minutes saved and the worst realistic mistake.
3. Rank them by minutes saved divided by risk.

**Bring to your session:** the three specs and your ranking.

**Your coach will:**
- Tighten triggers and gates on each spec
- Match each spec to Duet, a dot or a Grok Bot
- Pick which one goes live this week
:::
