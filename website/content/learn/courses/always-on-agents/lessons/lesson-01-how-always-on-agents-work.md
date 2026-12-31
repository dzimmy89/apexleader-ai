---
module: 1
lesson_number: 1
course: always-on-agents
template: v3
checked: 2026-12
teaches_words: true
needs: always-on-agents/0
pairs: claude-for-founders/3, run-the-company/1
---

# Lesson 1: How Always-On Agents Work

:::key-concept
An always-on agent is an AI worker that keeps going when you stop. It has its own computer online, access to your apps, a memory of your work and a schedule. It checks things, does work and messages you when something needs a decision. Claude Duet, OpenAI dots and Grok Bot all share these parts. Learn the parts and you can manage any of them.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Always-On Agents · Lesson 1 of 5
title: From a chat that stops when you stop, to a worker that keeps going
alt: A chat assistant stops when you stop typing. An always-on agent keeps going, so work happens when you aren't looking. The lesson names the six parts every always-on agent shares, shows how agents reach your apps through connectors or computer use, walks through a day with approval gates, and sets out the limits. You finish able to manage Duet, dots or Grok Bot.
start:
  title: A chat that stops
  text: Nothing happens until you type.
steps:
  - title: The six parts
    text: Same in every product
  - title: How it reaches apps
    text: Connectors, then computer use
  - title: The approval gate
    text: Where you protect the business
end:
  big: Managed
  text: You can run any always-on agent, because you know the parts.
source: Always-On Agents, Lesson 1
:::

## What you'll be able to do

- Name the six parts every always-on agent has
- Explain the two ways an agent reaches your apps
- Describe how approvals work when you are not watching
- Spot the limits: gaps between checks, usage and mistakes

## Before you start

You need:

- A pen and paper, or a blank note
- About 20 minutes

This lesson is for understanding. You do not set anything up yet.

## Why this matters

A chat assistant stops when you stop typing. An always-on agent keeps going. It notices a client email at 6 a.m., drafts the reply and has it waiting when you wake up.

That is a lot of attention for the price of a subscription.

It also means work happens when you are not looking. So learn how the machine works before you trust it with your business.

## The six parts

| Part | What it is | Duet | Dots | Grok Bot |
|---|---|---|---|---|
| Cloud computer | A virtual machine with a browser, so work continues when your device is off | Own VM with a browser | Own cloud computer per dot, which you can open | One cloud computer per user, shared by all your Bots, each Bot with its own screen |
| App access | Connectors, plugins, or logging in through the browser | 6,000+ connectors and plugins; cloud browser where none exists | 4,000+ apps through plugins | Connectors where available, computer use otherwise |
| Memory | Context that builds over time | Uses your Claude memory, skills and past chats | Learns preferences from feedback | Context builds per Bot; shared files carry between Bots |
| Triggers | What starts work | Morning brief; checks every few hours; your requests | Your requests, scheduled tasks, proactive research | Your requests, routines on a schedule, triggers, other Bots |
| Approvals | Where it stops for you | Before send, pay, sign, delete | Custom rules plus automatic action review | Auto-review with Ask first and Allow automatically rules |
| Channel | Where you talk to it | Duet app on iPhone, Android and Mac, and claude.ai | ChatGPT app, web, Slack, Teams | Desktop and mobile apps; Slack and Microsoft Teams for team plans |

Notice the pattern. The names differ, but every product has a computer, access, memory, triggers, approvals and a channel.

You may also meet **Meta Muse**. Meta opened it to small businesses on September 29, 2026. It is free with usage limits and links to your Facebook Page, Instagram and Meta ad accounts. Check its parts against the table before you use it. The same rules apply.

:::figure
id: parts
kind: cards
eyebrow: The six parts
title: Every always-on agent has the same six parts
alt: Every always-on agent has six parts. A cloud computer so work continues when your device is off. App access through connectors, plugins or a browser. Memory that builds over time. Triggers that start work, such as a schedule or your request. Approvals where it stops for you. And a channel where you talk to it, such as a phone app or Slack.
items:
  - title: Cloud computer
    text: Keeps working when your laptop is shut.
    icon: server
  - title: App access
    text: Connectors first, a browser otherwise.
    icon: plug
  - title: Memory
    text: Context that builds over time.
    icon: brain
  - title: Triggers
    text: A schedule, an email, your request.
    icon: alarm-clock
  - title: Approvals
    text: Where it stops for you.
    icon: shield-check
    key: true
  - title: Channel
    text: Phone app, web, Slack or Teams.
    icon: message-square
source: Lesson 1, The six parts
:::

## How agents reach your apps

There are two routes. The difference matters for safety.

**Connectors.** A connector is an official link between the agent and an app, such as Gmail or QuickBooks. Some products call it a plugin. You approve access on the app's own sign-in screen. The agent never sees your password. This route is faster and more reliable, and you can switch it off in the app's settings.

**Computer use.** Where no connector exists, the agent opens a browser on its own computer and clicks through the website like a person. This works on almost any site. But sites can block it, sign it out or show a "prove you are human" test. Then the agent hands the step back to you.

Grok Bot calls the handback **Take over**. Dots let you **Take over** and then **Return control**. Duet gives you a separate form, so your password goes straight to its browser.

Rule of thumb: use connectors first. Use computer use only for apps that have none.

:::figure
id: routes
kind: compare
eyebrow: How agents reach your apps
title: Connectors first, computer use for the rest
alt: Computer use means the agent opens a browser and clicks through a website like a person. It works almost anywhere, but sites block automation, expire sessions or demand a CAPTCHA, and the step comes back to you. A connector is an official integration approved on the app's own sign-in screen. The agent never sees your password, it is faster and more reliable, and you can revoke it.
before:
  label: Computer use
  title: Clicks like a person
  items:
    - Works on almost any site
    - Blocks, expired sessions, CAPTCHAs
    - Logins handed back to you
after:
  label: Connector
  title: An official integration
  items:
    - Approved on the app's own screen
    - Never sees your password
    - Revoke it in the app's settings
takeaway: Prefer connectors. Use computer use only for apps with none.
source: Lesson 1, How agents reach your apps
:::

## How it works when you are away

Here is a normal day for an always-on agent at a small bookkeeping business.

1. **Early morning.** The agent scans email and calendar and builds a brief. Claude Duet does this every morning.
2. **Through the day.** It checks your apps every so often. Duet checks every few hours, not all the time. An urgent email can arrive between checks.
3. **A job arrives.** You text it: "Draft reminders for invoices over 14 days late." It works on its own computer, then sends you the drafts.
4. **It reaches a gate.** Sending an email needs your approval. If you are busy, Duet finishes the rest of the job and brings the approval back later. A Grok Bot approval from unattended work runs out after about 10 minutes, and the action does not run. You ask the Bot to try again.
5. **It reports.** You get a notice when work is done or needs a decision.

This is why the approval rule matters most. The agent does everything up to the gate. The gate is where you protect the business.

:::figure
id: day
kind: timeline
eyebrow: How it works when you are away
title: A day for an always-on agent at a bookkeeping business
alt: Early morning the agent scans email and calendar and builds a brief. Through the day it checks apps every few hours, so urgent email can land between checks. When you text a task, such as drafting reminders for invoices over 14 days late, it works on its cloud computer. Sending needs approval, so it stops at the gate. Then it reports when work is done or needs a decision.
items:
  - when: 6 a.m.
    title: Morning brief
    text: Email and calendar scanned
  - when: Every few hours
    title: Checks your apps
    text: Urgent mail can land between checks
    tone: muted
  - when: You text it
    title: Drafts overdue reminders
  - when: The gate
    title: Sending waits for you
    tone: signal
  - when: Done
    title: It reports back
takeaway: The agent does everything up to the gate. The gate is where you protect the business.
source: Lesson 1, How it works when you are away
:::

## The limits to plan around

- **Mistakes.** Every maker says so. Anthropic says Duet "might misread a thread or miscalibrate what's urgent." OpenAI says dots "can still make mistakes."
- **Usage.** Background work uses your allowance. Duet's brief and checks count toward your Claude limits. Grok Bot has a weekly allowance. Dots on ChatGPT Plus have a raised daily limit for now, which OpenAI says may go down.
- **Stopping is not undoing.** Pausing or deleting an agent does not take back emails sent or records changed.
- **Still early.** Claude Duet dropped its waitlist in December 2026. Grok Bot became version 1.0 on November 11, 2026. Dots reached ChatGPT Plus on December 2, 2026. Features change fast on all three.

:::figure
id: limits
kind: checklist
eyebrow: The limits to plan around
title: Four things to expect before you trust one
alt: Plan for four limits. Every vendor says its agent makes mistakes, such as misreading a thread or misjudging urgency. Background work uses your plan's limits. Stopping an agent doesn't undo emails sent or records changed. And all three are early. Duet dropped its waitlist in December 2026, Grok Bot reached version 1.0 in November 2026, and dots are still rolling out.
items:
  - status: ask
    title: Mistakes
    text: Misread threads, wrong urgency
  - status: check
    title: Usage
    text: Briefs and checks count toward limits
  - status: fail
    title: Stopping is not undoing
    text: Sent stays sent
  - status: ask
    title: Still early
    text: Features change quickly
source: Lesson 1, The limits to plan around
:::

## Step 1: Find your always-on jobs

1. Write the six parts as headings on a page: computer, access, memory, triggers, approvals, channel.
2. Under "triggers", list three moments in your week when you wish someone had noticed something before you did.

You should have three moments. Those are jobs for an always-on agent.

## Step 2: Write one job

A good always-on job has four parts: a trigger, an action, a gate and a report.

1. Pick one of your three moments.
2. Write it in this pattern:

```text
TRIGGER: Every weekday morning, and when a new email arrives from a client.
ACTION: Check for unpaid invoices over 14 days. Draft a polite reminder
for each, using the client's first name and the invoice number.
GATE: Do not send. Put drafts in my approval queue. Never touch payments.
REPORT: In the morning brief, list: invoices overdue, drafts waiting,
anything you could not match to an invoice.
```

You should have one job with all four parts filled in.

If you cannot name the trigger, it is not an always-on job yet. Use a normal chat.

Keep this job. You will give it to a real agent in the next lessons.

:::figure
id: job
kind: annotated
eyebrow: Writing a job for an always-on agent
title: Trigger, action, gate, report
alt: A good always-on job has four parts. The trigger, every weekday morning and when a client emails. The action, checking unpaid invoices over 14 days and drafting a polite reminder for each. The gate, do not send, drafts go to the approval queue and payments are never touched. The report, the morning brief lists overdue invoices, drafts waiting and anything unmatched.
lang: text
code: |
  TRIGGER: Every weekday morning, and when a client emails. [1]
  ACTION: Draft a reminder for each invoice over 14 days late. [2]
  GATE: Do not send. Drafts to my queue. Never touch payments. [3]
  REPORT: Overdue invoices, drafts waiting, anything unmatched. [4]
notes:
  - title: Trigger
    text: No trigger, no always-on job.
  - title: Action
    text: One job, named in plain words.
  - title: Gate
    text: Where it stops for you.
  - title: Report
    text: What you see in the morning.
source: Lesson 1, Writing a job
:::

:::try-it
Read your job aloud and ask: "What is the worst thing that happens if the agent gets this wrong?" If the answer involves money or a customer, check that your GATE line stops it first.
:::

:::warning
An always-on agent can read everything in the apps you link to it, all day. Link only what the job needs. Keep anything that moves money, such as your bank, payroll and payment wallets, unlinked. Agents never move money.
:::

## If it goes wrong

- **You cannot think of a trigger.** Look at last week's late replies and missed follow-ups. Each one is a trigger.
- **Your job has no gate.** Add "Do not send" and "Never touch payments".
- **The table feels like too much.** Read only the first two columns. The six parts are what matter.
- **You are not sure which product to pick.** Wait for Lesson 5. It compares them by job.

:::checkpoint
Q: A client emails at 9 a.m. about an urgent problem, and your agent only flags it at noon. What is the most likely reason?
- [ ] The agent is broken and should be deleted
- [x] The agent checks apps on an interval, so items can arrive between checks
- [ ] Always-on agents only work at night
Why: Duet, for example, checks every few hours rather than continuously. Plan urgent channels around that.
:::

:::takeaways
- Every always-on agent has a computer online, app access, memory, triggers, approvals and a channel.
- Use connectors first. Agents hand logins back to you.
- Agents work up to the approval gate. The gate is where you protect the business.
- Plan for gaps between checks, usage limits, mistakes and preview status.
:::

## Go deeper

- [Introducing Claude Duet](https://claude.com/resources/articles/claude-duet) - how Duet's morning brief and checks work
- [Introducing dots](https://openai.com/index/introducing-dots/) - how dots work and how actions are reviewed
- [Grok Bot overview](https://docs.x.ai/grok-bot/overview) - Bots, the shared computer and handoffs
- [Grok Bot approvals, security and privacy](https://docs.x.ai/grok-bot/approvals-security-and-privacy) - approvals that run out, and Take over
