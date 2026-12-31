---
module: 1
lesson_number: 5
course: always-on-agents
template: v3
checked: 2026-12
needs: always-on-agents/2, always-on-agents/3, always-on-agents/4
pairs: run-the-company/1, run-the-company/3
---

# Lesson 5: Choosing and Supervising Your Agents

:::key-concept
Pick the always-on agent that fits the job, the place you already work and your region. Do not pick the one with the loudest launch. Then supervise it like staff. Glance at its queue each day. Review it each week with a simple scorecard. Give it more freedom slowly. Your approval on sends and money never goes away.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Always-On Agents · Lesson 5 of 5
title: From three launches to one supervised agent with a clear job
alt: Three always-on agents launched in ten weeks, and an unsupervised agent drifts. The lesson chooses between Claude Duet, OpenAI dots and Grok Bot by where your work lives, eligibility and the job's trigger, then sets a two-minute daily check, a 15-minute weekly scorecard, slow promotions, and an incident plan. Approval gates on sends and money never go away.
start:
  title: Three launches
  text: And agents that drift unsupervised.
steps:
  - title: Choose one
    text: Work, eligibility, trigger
  - title: Check daily, score weekly
    text: 2 minutes, 15 minutes
  - title: Promote slowly
    text: Never sends or money
end:
  big: Supervised
  text: One agent, one job, a scorecard and a plan for when it goes wrong.
source: Always-On Agents, Lesson 5
:::

## What you'll be able to do

- Choose between Claude Duet, OpenAI dots and Grok Bot for one job
- Run a two-minute daily check and a 15-minute weekly review
- Score an agent's work and decide to promote, retrain or remove it
- Handle problems: a wrong send, a routine gone wrong and access cleanup

## Before you start

You need:

- The job you wrote in Lesson 1
- A list of the AI plans you already pay for
- About 30 minutes

## Why this matters

Three always-on agents launched in ten weeks. You do not need all three. Most one-person businesses need one, maybe two, each with a clear job.

An agent nobody supervises drifts. Rules go stale. Routines break when a website changes. Small misreads repeat.

Supervising is cheap. Cleaning up after a wrong email to fifty clients is not.

## Side by side

| | Claude Duet | OpenAI dots | Grok Bot |
|---|---|---|---|
| Launched | Oct 21, 2026 | Sep 29, 2026 | Aug 11, 2026 |
| Status (Dec 2026) | Open, no waitlist in supported countries | Generally available; reaching Plus from Dec 2 | Version 1.0 since Nov 11 |
| Plans | Claude Pro, Max, Ultra, Team (153 countries, not UK, Switzerland or EEA) | ChatGPT Plus, Pro, Business, Enterprise | The X Subscription from Premium ($30) up |
| Best at | Chief of staff: brief, triage, follow-ups, forecasts | Ongoing projects in ChatGPT, Slack, Teams and Space pages | Repeating routines inside web apps with no connector |
| App access | 6,000+ connectors and plugins, cloud browser | 4,000+ apps via plugins, own cloud computer | Connectors and computer use on a shared cloud computer |
| Approval control | Asks before important actions; standing rules in Settings | Custom rules (4 behaviors) plus action review | Auto-review: Ask first, Allow automatically; Allow once |
| Can you watch it work? | You can take control of its cloud browser | Yes, open its computer, Take over | Yes, Take over or Take control |
| Several agents? | One Duet | First dot included; more planned | Several Bots in parallel |

## Step 1: Choose one agent for one job

Three questions decide it.

:::figure
id: choose
kind: table
eyebrow: Choosing
title: Which agent fits which job
alt: Claude Duet, on paid Claude plans, is best as a chief of staff for briefs, triage and follow-ups, and you can take control of its browser. OpenAI dots, now on ChatGPT Plus too, suit ongoing projects in ChatGPT, Slack and Space. Grok Bot suits repeating routines in web apps with no connector.
columns: Agent | Best at | Watch it work?
rows:
  - Claude Duet | Chief of staff, inbox and calendar | yes
  - OpenAI dots | Ongoing projects, Slack, Space pages | yes
  - Grok Bot | Routines in web apps with no connector | yes
takeaway: Main office in Claude, Duet. In ChatGPT, a dot. Portal chores, Grok Bot.
source: Lesson 5, Choosing
:::

1. **Where does your work live?** If you mostly work in Claude, start with Duet. If you mostly work in ChatGPT, start with a dot. If your pain is repeat chores on websites, start with Grok Bot.
2. **Can you get it?** Region and plan come first. Duet is not open in the UK, Switzerland or the EEA yet. Dots on Plus are still arriving, so check your account.
3. **What starts the job?** Inbox and calendar jobs suit Duet. Project and team-chat work suits a dot. Scheduled chores on websites suit a Bot.

To get a second opinion, paste this into your AI assistant:

```text
I'm a solo founder running [business], based in [country], with these plans:
[plans]. The job I want to delegate: [job, its trigger and the apps it touches].
Compare Claude Duet, OpenAI dots and Grok Bot for this job on: eligibility
for me, how it reaches each app (connector or computer use), approval controls,
and what could go wrong. Recommend one. Flag anything in preview or beta.
Tell me which official pages to check before I decide.
```

You should have one agent chosen for one job.

## Step 2: Do the two-minute daily check

Every morning, open your agent's queue.

- **Duet.** Read the morning brief and any approvals waiting in the chat.
- **Dots.** Open **Activity**. Look at In progress and anything waiting for you.
- **Grok Bot.** Read each Bot's chat for approvals that are waiting or **Expired**.

Ask three things. Is anything waiting on me? Did it do anything I did not expect? Is anything stuck?

You should be done in about two minutes.

:::figure
id: daily
kind: checklist
eyebrow: Daily
title: The two-minute morning check
alt: Every morning, open the agent's queue, Duet's brief and approvals, dots' Activity, or each Grok Bot's conversation for pending or expired approvals. Ask three things. Is anything waiting on me? Did it do anything I didn't expect? Is anything stuck?
items:
  - status: check
    title: Is anything waiting on me?
    text: Approvals, sign-ins, expired asks
  - status: check
    title: Did it do anything unexpected?
  - status: check
    title: Is anything stuck?
source: Lesson 5, Daily
:::

## Step 3: Score the week

1. Each Friday, copy this scorecard into your notes and fill it in for each agent:

```text
AGENT SCORECARD - [agent] - week of [date]
1. Useful work done (count): ___
2. Drafts I approved without edits / total drafts: ___ / ___
3. Misses (urgent items missed, misread threads): ___
4. False alarms (pinged me for nothing): ___
5. Surprises (actions I did not expect): ___
One change for next week (brief, rule, access or schedule): __________
```

:::figure
id: score
kind: annotated
eyebrow: Weekly
title: The Friday scorecard, and what each line tells you
alt: Score each agent every Friday. Count useful work done. Track drafts approved without edits out of total drafts, the best sign of how close it is to trust. Count misses, like urgent items missed. Count false alarms and surprises, actions you didn't expect. Then write one change for next week to the brief, a rule, access or the schedule.
lang: text
code: |
  1. Useful work done (count): ___ [1]
  2. Drafts approved without edits / total: ___ / ___ [2]
  3. Misses / 4. False alarms / 5. Surprises: ___ [3]
  One change for next week: __________ [4]
notes:
  - title: Useful work
    text: Is it earning its usage?
  - title: Clean approvals
    text: How close it is to being trusted.
  - title: What went wrong
    text: Missed, noisy or unexpected.
  - title: One change
    text: Brief, rule, access or schedule.
source: Lesson 5, Weekly scorecard
:::

2. Check scheduled jobs. A dot's **Pause** does not cancel scheduled runs, so look at its **Scheduled** list. Pause any Grok Bot routine if its website or your process changed.
3. Review linked apps. Remove any the agent did not use.
4. Check usage. Background checks and routines use your plan's allowance. If you hit a limit midweek, cut checks or routines before you pay for more.

You should have five numbers and one change for next week.

## Step 4: Promote, retrain or remove

- **Promote** after four clean weeks. Move one narrow action from "ask first" to "allowed", such as saving files or adding holds to your own calendar. Never promote sends to customers, public posts or anything with money.
- **Retrain** when a miss repeats. Add an example to its instructions, tighten a rule or narrow what starts the job.
- **Remove** when the same miss survives two retrains, or the job no longer exists.

1. Write your decision for each agent under its scorecard.

You should have one decision per agent.

:::figure
id: promote
kind: cards
eyebrow: Promote, retrain or remove
title: Three decisions after the scorecard
alt: Promote after four clean weeks by moving one narrow action from ask first to allowed, like saving files or internal calendar holds, never sends to customers, posts or money. Retrain when a miss repeats by adding an example, tightening a rule or narrowing the trigger. Remove when the same miss survives two retrains or the job no longer exists.
items:
  - title: Promote
    tag: After 4 clean weeks
    text: One narrow action. Never sends, posts or money.
    icon: trending-up
  - title: Retrain
    tag: A repeated miss
    text: An example, a tighter rule, a narrower trigger.
    icon: refresh-cw
  - title: Remove
    tag: Two failed retrains
    text: Or the job no longer exists.
    icon: user-x
source: Lesson 5, Promote, retrain or remove
:::

## When something goes wrong

1. **Stop the work.** Deny the waiting action. Pause the dot, the routine or the job. For a dot, also turn off its scheduled jobs.
2. **Remember that stopping is not undoing.** Sent emails stay sent. Fix the result yourself, with a short correction email or a restored file.
3. **Cut access.** Unlink the app in the agent. Then remove the agent in the app's own settings. For Grok Bot, also sign out of sites on the shared computer.
4. **Write it down.** What happened, which rule should have caught it and what you changed.
5. **Report it.** Duet takes problem reports in its chat. Use each maker's feedback page.

:::figure
id: incident
kind: flow
eyebrow: When something goes wrong
title: Five steps in an incident
alt: In an incident, first stop the work by denying the pending action and pausing the agent, routine or scheduled tasks. Remember stopping is not undoing, so fix the effect yourself with a correction email or restored file. Cut access in the agent and in the app's own settings. Write down what happened and which rule should have caught it. Then report it to the vendor.
steps:
  - title: Stop the work
    text: Deny, pause, disable schedules
    icon: octagon-x
    who: you
  - title: Fix the effect
    text: Sent stays sent
    icon: wrench
    who: you
  - title: Cut access
    text: In the agent and the app
    icon: unplug
    who: you
  - title: Write it down
    icon: notebook-pen
    who: you
  - title: Report it
    icon: flag
    who: you
source: Lesson 5, When something goes wrong
:::

:::try-it
Fill in the scorecard for any AI tool you used this week, even a chat assistant. Line 2, drafts approved without edits, tells you how close it is to being trusted.
:::

:::warning
The more an agent earns your trust, the easier it is to approve without reading. That is when mistakes slip through. Read every message that leaves the business and every action whose target you cannot name, however good the agent's record.
:::

## If it goes wrong

- **You cannot choose between two.** Pick the one in the tool you already pay for. Try it for two weeks.
- **You skip the daily check.** Put it in your calendar for the same time each morning.
- **Line 5 on the scorecard is not zero.** Find the action. Add a rule that stops it next time.
- **A routine broke after a website changed.** Pause it, teach the new steps and watch the next run.

:::checkpoint
Q: Your Grok Bot routine exported the wrong report two Mondays in a row after the invoicing site redesigned its menus. What should you do?
- [ ] Give it Always allow on everything so it can work around the change
- [x] Pause the routine, re-teach it the new steps, and watch the next run
- [ ] Let it continue; it will learn on its own
Why: Routines break when a website changes. Pause, retrain once, and watch the next run before trusting it again.
:::

:::takeaways
- Choose by where you work, whether you can get it and what starts the job.
- Do a two-minute daily check and a 15-minute weekly scorecard for each agent.
- Promote slowly. Sends to customers and money never leave your approval.
- When something goes wrong: stop, fix the result, cut access and write it down.
:::

## Go deeper

- [Control your dot](https://learn.chatgpt.com/docs/dots/controls) - Activity, Scheduled, and what pause and delete do
- [Grok Bot approvals, security and privacy](https://docs.x.ai/grok-bot/approvals-security-and-privacy) - removing access and keeping access small
- [Get started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) - limits, unlinking apps and reporting problems
- [Grok Bot for teams and enterprises](https://docs.x.ai/grok-bot/teams-and-enterprises) - a security baseline worth borrowing
