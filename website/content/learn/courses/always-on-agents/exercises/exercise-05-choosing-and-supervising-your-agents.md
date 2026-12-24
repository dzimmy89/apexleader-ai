---
module: 1
lesson_number: 5
course: always-on-agents
template: v3
---

# Exercise 5: Build Your Agent Supervision Kit

:::key-concept
At the end you have a Supervision Kit, the manual for managing your AI helpers. It holds a table of which helper does which job, a two-minute daily check, a weekly scorecard for each helper and a plan for when something goes wrong.
:::

**Time:** 30 minutes · **You'll need:** your job specs and setups from Exercises 1 to 4, any AI chat · **Builds on:** Lesson 5

## Warm-up

:::checkpoint
Q: Your dot sent a wrong follow-up email to a client. You pause the dot. What else must you do?
- [ ] Nothing; pausing undoes the email
- [ ] Delete the dot so the email is recalled
- [x] Send the client a correction yourself, check Scheduled and Activity for other runs, and tighten the rule that should have stopped it
Why: Stopping is not undoing, and Pause does not cancel scheduled runs. Fix the effect, then fix the rule.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 5 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with job specs and setups from Exercises 1 to 4. You finish with an Agent Supervision Kit, an assignment table giving every job exactly one agent or a non-agent tool, a five-line daily check, a weekly scorecard and Friday block per agent, promotion rules that keep sends and money behind approval, and an incident runbook.
before:
  label: Where you start
  title: Specs and setups
  items:
    - Job specs from Exercises 1 to 4
    - No supervision routine
after:
  label: What you'll have
  title: Agent Supervision Kit
  items:
    - One agent per job
    - Daily check, weekly scorecard
    - Promotion rules
    - An incident runbook
source: Exercise 5
:::

1. **Assign each job.** List every job spec you have. For each, answer the three questions from Lesson 5: where your work lives, whether you can get the tool and what starts the job. Then assign Duet, a dot, a Grok Bot or "chat or desktop tool instead". Not sure? Ask:

```text
Here are my job specs: [paste]. My plans and country: [list].
For each job, recommend Claude Duet, an OpenAI dot, a Grok Bot, or a
non-always-on tool, with one-line reasoning. Flag anything that depends
on a research preview, beta or waitlist. Make sure no job has two agents.
```

2. **Make the assignment table:**

```text
JOB | AGENT | STATUS (live / waitlist / planned) | APPS | GATE | OWNER CHECK
```

3. **Write the daily check.** It takes two minutes each morning:

```text
[ ] Duet: read the brief; clear waiting approvals
[ ] Dot: Activity - anything waiting, unexpected or stuck?
[ ] Bots: any pending or Expired approvals? Any failed routine?
```

   Keep only the lines for helpers you really run.

4. **Copy the weekly scorecard.** Take it from Lesson 5, one per helper. Book 15 minutes every Friday for it.

5. **Write promotion rules.** These say when a helper earns more freedom:

```text
Promote after 4 clean weeks: one narrow internal action only.
Never promote: sends to customers, public posts, deletes, anything with money.
Retrain when a miss repeats. Remove after a miss survives two retrains.
```

6. **Write the incident plan.** This is what you do when a helper gets something wrong:

```text
1. Stop: deny the action; pause the agent, routine or scheduled task.
2. Fix the effect myself: correction email, restored file.
3. Cut access: disconnect in the agent, revoke in the app; for Bots, sign out on the shared computer.
4. Log: what happened, which rule should have caught it, what I changed.
5. Report to the vendor through its feedback channel.
```

7. **Fill in one scorecard now.** Use any helper or AI tool you used this week.

8. **Save it all.** Name it "Agent Supervision Kit". Keep it next to your AI Org Chart.

   You should have one doc with the table, the daily check, a scorecard, the promotion rules and the incident plan.

:::figure
id: route
kind: flow
eyebrow: Exercise 5 · route map
title: Your 30 minutes, step by step
alt: Assign each job to Duet, a dot, a Grok Bot or a non-agent tool, using the three choice questions. Make the assignment table. Write a daily check for only the agents you run. Copy the weekly scorecard and book a Friday block. Write promotion rules and the incident runbook. Fill in one scorecard now and save it all.
steps:
  - title: Assign each job
    time: 6 min
  - title: Assignment table
    time: 4 min
    who: you
  - title: Daily check
    time: 3 min
    who: you
  - title: Scorecard, Friday block
    time: 4 min
    who: you
  - title: Promotion rules, runbook
    time: 8 min
    who: you
  - title: Score one tool now
    time: 5 min
    who: you
source: Exercise 5, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **A job fits two tools.** Pick the one where the work already lives. Email and calendar point to Duet. Websites point to a Grok Bot.
- **A helper sent something wrong.** Pausing it is step one. Then fix what went out yourself and tell the person.
- **You only run one helper.** Build the kit for one. Add rows as you add helpers.

## Done when

- [ ] Every job has exactly one assigned agent or a non-agent tool, with preview or beta status noted
- [ ] Your daily check fits on five lines and matches the agents you run
- [ ] A weekly scorecard and Friday calendar block exist for each agent
- [ ] Promotion rules keep sends and money behind approval forever
- [ ] The incident runbook has stop, fix, cut, log and report steps

:::figure
id: result
kind: table
eyebrow: What step 2 looks like
title: Rolling Ledger's assignment table
alt: A sample assignment table for Rolling Ledger. The morning brief and client follow-ups go to Claude Duet, on the waitlist, gated so nothing sends without approval. The weekly pipeline page goes to an OpenAI dot, planned. The Monday invoice export goes to a Grok Bot named Ops-Billing, live with read-only access. Monthly tax prep stays with a chat tool and the founder.
columns: Job | Agent | Status
rows:
  - Morning brief, follow-ups | Claude Duet | Waitlist
  - Weekly Pipeline page | OpenAI dot | Planned
  - Monday invoice export | Grok Bot, Ops-Billing | Live, read-only
  - Tax prep | Chat tool, founder | Not an agent job
takeaway: One agent per job, and status noted for anything in preview.
source: Exercise 5, sample result
:::

A patio builder's table might have two rows: quote replies with Duet, and the supplier price check with a Grok Bot.

:::coached
**For 1-on-1 coaching clients.** Run the kit for two weeks on real agents.

1. Do the daily check every workday and two Friday scorecards for each live agent.
2. Run a tabletop drill: pick one plausible incident (wrong recipient, broken routine, hidden instruction in a web page) and walk the runbook step by step, timing it.
3. Propose one promotion and one retrain based on the scorecards.

**Bring to your session:** both weeks of scorecards, drill notes and your proposed changes.

**Your coach will:**
- Review scorecard trends and challenge the promotion
- Walk the incident drill with you and fill gaps
- Set your next 30-day agent plan
:::
