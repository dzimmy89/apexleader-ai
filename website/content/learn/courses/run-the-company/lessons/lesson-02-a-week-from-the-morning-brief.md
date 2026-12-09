---
module: 1
lesson_number: 2
course: run-the-company
template: v3
checked: 2026-12
needs: run-the-company/1
pairs: ai-sales/4, run-the-company/3
---

# Lesson 2: A Week From the Morning Brief

:::key-concept
Claude Duet's morning brief becomes your company's daily check-in. Each agent reports into the places Duet reads. Duet tells you what needs you. You spend 20 minutes approving, deciding and handing off. For the rest of the day the agents work, and Duet stays quiet until something needs you.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Run the Company · Lesson 2 of 3
title: From drift between Mondays to a 20-minute daily stand-up
alt: After Monday the risk is drift, a sales reply waiting three days or an invoice reminder that never goes. The lesson shapes Duet's morning brief around your scorecard and priorities, triages it in 20 minutes with four moves, gives each weekday a department theme, handles approvals safely, and closes each day with one question so nothing waits overnight by accident.
start:
  title: Drift
  text: A reply waits three days.
steps:
  - title: Shape the brief
    text: Approvals first
  - title: Four moves
    text: Approve, decide, delegate, ignore
  - title: Theme the days
    text: One department each
end:
  big: 20 minutes
  text: A daily stand-up, then the agents work.
source: Run the Company, Lesson 2
:::

## What you'll be able to do

- Shape Duet's morning brief around your scorecard and the week's three priorities
- Clear the brief in 20 minutes with four moves: approve, decide, delegate or ignore
- Give each weekday a theme, so every department gets your attention once
- Handle approval requests safely and quickly

## Before you start

You need:

- Your reports place, scorecard and three priorities from Lesson 1
- Claude Duet, or another tool that can write a morning summary, such as a scheduled job in Claude
- 20 minutes each weekday morning

## Why this matters

On Monday you set the week. The risk now is drift. A sales reply waits three days. An invoice reminder never goes. A bug report sits unread.

A daily brief stops drift without pulling you into the tools all day.

You stay the founder. The agents stay staff.

## How Duet works, briefly

- **It is a preview.** Duet launched on October 21, 2026. By December 2026 it was open to Pro, Max and Ultra subscribers in the US, India, Indonesia, Brazil and Japan. Team and Enterprise plans were not included at launch.
- **Setup is light.** Duet uses what is already set up in your Claude account. You talk to it in one ongoing chat, by text or voice.
- **It works online.** It has its own computer and browser, so your laptop can be closed.
- **It asks first** before it sends a message, makes a payment, signs a document or deletes a file. Anthropic says Duet does not see your passwords.
- **It uses your plan's allowance.** Duet and its background checks count against your Claude limits.
- **It is early.** Anthropic says it may misread a thread or misjudge what is urgent. It can miss something that arrives between checks.

Duet is not the boss of your Grok Bots or Dots. It cannot reach inside them. It reads what they write to your email, calendar, documents and chat. That is why the reports place from Lesson 1 matters.

:::figure
id: reads
kind: flow
eyebrow: How the pieces connect
title: Duet reads what your other agents write
alt: Duet can't reach inside your Grok Bots or Dots. Your department agents write their daily notes and weekly reports to email, calendar, documents and chat. Duet reads those connected apps every few hours and sends you the morning brief. You approve, decide or delegate. That's why the reports place from Lesson 1 matters.
steps:
  - title: Department agents
    text: Bots, Dots, your builder
    icon: users
    who: agent
  - title: The reports place
    text: Email, docs, chat
    icon: inbox
  - title: Duet reads it
    text: Every few hours
    icon: eye
    who: agent
  - title: Your morning brief
    icon: sunrise
    who: you
source: Lesson 2, How Duet works
:::

## Step 1: Shape the brief

Tell Duet once what a good brief looks like.

1. Open your Duet chat and paste this:

```text
Every weekday morning, send my brief in this order:
1. Needs my approval today (drafts, sends, payments), one line each, with link
2. Decisions waiting (from agent reports or emails), with the recommendation
3. Scorecard numbers that moved past a red line since yesterday
4. Today's calendar, with prep notes for any customer call
5. Anything else, max 3 lines
Rank everything against this week's priorities. Skip newsletters and promotions.
If a department agent's daily note is missing, say so.
```

2. Ask each agent to post a short daily note to the reports place by 8:00 AM. Three lines: done, next, needs you.

Keep the full weekly report for Mondays.

You should get a brief tomorrow morning in that order.

## Step 2: Clear the brief with four moves

Read the brief once, top to bottom. Give every line one of four moves.

| Move | When | Example |
|---|---|---|
| **Approve** | A draft is right and is yours to send | Approve the follow-up email Duet drafted after yesterday's call |
| **Decide** | A choice only you can make | Accept or reject a customer's request for a discount |
| **Delegate** | Work an agent can do within its job | "Sales Bot: research these two leads and draft outreach for my review" |
| **Ignore** | Not important this week | A vendor webinar invite |

1. Before you approve a send, check four things: who it goes to, the subject, the body and any attachments.
2. If you cannot tell what an action will do, do not approve it.

Approving the wording is not the same as approving the send. Approving one message does not approve the next.

You should clear the brief in about 20 minutes.

If it takes longer, the brief is too long, or an agent is asking things it should already know.

:::figure
id: moves
kind: cards
eyebrow: Step 2 · Triage with four moves
title: Every line in the brief gets one move
alt: Triage every line in the brief with one of four moves. Approve a draft that's right and yours to send, like a follow-up after yesterday's call, after checking recipient, subject, body and attachments. Decide a choice only you can make, like a discount request. Delegate work an agent can do within its job. Ignore what doesn't matter this week, like a vendor webinar.
items:
  - title: Approve
    tag: Check the recipient
    text: A follow-up after yesterday's call.
    icon: check
    key: true
  - title: Decide
    text: A customer's discount request.
    icon: scale
  - title: Delegate
    text: '"Sales Bot: research these two leads."'
    icon: forward
  - title: Ignore
    text: A vendor webinar invite.
    icon: archive
takeaway: Approving the wording isn't approving the send.
source: Lesson 2, Step 2
:::

:::warning
Duet asks before it sends, pays, signs or deletes. Keep it that way. Never tell any agent "just send it from now on" for customer emails, invoices or anything about money. Agents never move money. Payments, refunds and transfers are your click in your bank or payment tool, every time.
:::

## Step 3: Give each day a theme

Give each weekday one department. Every part of the business gets one deeper look a week.

:::figure
id: days
kind: timeline
eyebrow: Step 3 · Theme the days
title: One deeper look per department, each week
alt: Each weekday gets a theme after triage. Monday is operate, the 90-minute session. Tuesday is sell, reviewing the pipeline and having Duet prep calls. Wednesday is build, reviewing and merging pull requests. Thursday is market, approving queued posts and the newsletter test. Friday is money and review, approving invoices and reminders, checking cash and running the weekly review.
items:
  - when: Mon
    title: Operate
    text: The 90-minute session
  - when: Tue
    title: Sell
    text: Pipeline, call prep
    tone: sales
  - when: Wed
    title: Build
    text: Review and merge PRs
    tone: track
  - when: Thu
    title: Market
    text: Posts, newsletter test
    tone: marketing
  - when: Fri
    title: Money and review
    text: Invoices, cash, Lesson 3
    tone: accounting
source: Lesson 2, Step 3
:::

| Day | Theme | What you do after triage (30 to 60 min) |
|---|---|---|
| Monday | Operate | The 90-minute session from Lesson 1 |
| Tuesday | Sell | Review the Sales Bot's pipeline and drafts; Duet preps today's calls |
| Wednesday | Build | Review your builder's pull requests and merge what's ready |
| Thursday | Market | Approve queued posts, read the newsletter test email, check ads |
| Friday | Money and review | Approve invoices and reminders, check cash, run the Lesson 3 review |

1. Add the five themes to your calendar.
2. During the day, use Duet for jobs that cross departments. Paste requests like these:

```text
Prep me for my 2 PM call with [customer]. Pull the last email thread, any notes
in the Sales folder and their invoice status. One page. Don't contact them.
```

```text
Build me a simple dashboard of this week's scorecard numbers from the reports
folder. Show me before you share it with anyone.
```

```text
After my 2 PM call I'll tell you what we agreed. Draft the follow-up email
and a task list for the Sales Bot. Wait for my approval before sending anything.
```

You should see each request answered with a draft that waits for you.

## Step 4: Close the day

1. Five minutes before you stop, paste this into Duet:

```text
What did I approve today, what's still waiting on me, and what will the agents
do overnight? Flag anything that will need me before 10 AM tomorrow.
```

You should get a short list of what is done, what is waiting and what runs overnight.

This catches the approval you forgot and the overnight job you did not mean to leave on. It also leaves a record you can review on Friday.

:::figure
id: close
kind: annotated
eyebrow: Step 4 · Close the day
title: One question before you stop
alt: Spend five minutes before you stop asking Duet one question in four parts. What did I approve today, building a trail for Friday. What's still waiting on me, catching the approval you forgot. What will the agents do overnight, catching a routine you didn't mean to leave running. And flag anything that will need me before 10 AM tomorrow.
lang: text
code: |
  What did I approve today, [1]
  what's still waiting on me, [2]
  and what will the agents do overnight? [3]
  Flag anything that will need me before 10 AM tomorrow. [4]
notes:
  - title: Approved
    text: A trail for Friday's review.
  - title: Waiting
    text: The approval you forgot.
  - title: Overnight
    text: The routine you didn't mean to leave on.
  - title: Before 10 AM
    text: Tomorrow's first move.
source: Lesson 2, Step 4
:::

:::try-it
Open your email and calendar and pretend you are Duet. Write a five-line brief for today in the Step 1 format. Notice which lines you would approve, decide, delegate or ignore.
:::

## When the brief is wrong

Duet will sometimes misjudge what is urgent or miss a thread. Your other agents will sometimes report wrong numbers.

Treat each miss as a coaching note, not a crisis.

1. Tell Duet in the chat. For example: "That vendor email wasn't urgent. Anything from our customers is."
2. Write agent mistakes in a document called `Corrections`.

You will use both on Friday.

:::figure
id: money
kind: table
eyebrow: Approvals, safely
title: What agents may do with sends and money
alt: Agents can draft customer emails and invoices, but each send needs your approval every time, and approving one doesn't approve the next. Agents can recommend and prepare a refund, but issuing it is your click in the payment tool. Payments and transfers are never an agent's job. Never tell an agent to just send from now on.
columns: Action | Agent drafts | Agent does it
rows:
  - Customer email | yes | maybe
  - Invoice reminder | yes | maybe
  - Refund | yes | no
  - Payment or transfer | no | no
takeaway: Agents never move money. Refunds and payments are your click, every time.
source: Lesson 2, Step 2 warning
:::

## If it goes wrong

- **No brief arrived.** Check that Duet can still read your reports place. Ask for the brief by hand.
- **The brief is too long.** Cap "Anything else" at three lines, and add more senders to skip.
- **An agent's daily note is missing.** Check its schedule. Duet should flag the gap.
- **You approved something by mistake.** Tell the customer if you need to. Write it in Corrections, and slow down on sends.

:::checkpoint
Q: Duet's brief says a customer asked for a refund and recommends approving it. The Accounting agent has drafted the refund in your payment tool. What do you do?
- [ ] Tell Duet to approve refunds under $200 automatically from now on
- [x] Decide, then issue the refund yourself in the payment tool if you agree
- [ ] Let the Accounting agent complete it since it already drafted it
Why: Refunds move money. Agents can recommend and prepare, but the payment itself is always your click.
:::

:::takeaways
- Duet's brief is your daily check-in. Agents feed it by writing to the apps it reads.
- Give every line one of four moves: approve, decide, delegate or ignore.
- Theme the weekdays, so each department gets one deep look a week.
- Close the day with one question, so nothing waits overnight by accident.
:::

## Go deeper

- [MacRumors: Anthropic launches Claude Duet](https://www.macrumors.com/2026/10/21/anthropic-claude-duet/) - approvals, checks every few hours and usage limits
- [SiliconANGLE: Anthropic introduces Claude Duet](https://siliconangle.com/2026/10/22/anthropic-introduces-claude-duet-a-proactive-ai-agent-for-professionals/) - dashboards, forecasts and known limits
- [The Rundown: Claude Duet guide](https://app.therundown.ai/guides/claude-duet-guide) - a careful first test of the morning brief and approvals
- [CellCog: Claude Duet explained](https://cellcog.ai/blog/claude-duet/) - a summary of Anthropic's announcement
