---
module: 1
lesson_number: 2
course: always-on-agents
template: v3
checked: 2026-12
needs: always-on-agents/1, claude-for-founders/3
pairs: run-the-company/2, ai-sales/4
---

# Lesson 2: Claude Duet: Your Chief of Staff

:::key-concept
Claude Duet is Anthropic's assistant that acts without being asked each time. It launched on October 21, 2026, and dropped its waitlist in December. It sends you a morning brief and watches your linked apps every few hours. It messages you only when something needs you. It asks before it sends, pays, signs or deletes anything. That makes it a natural chief of staff for a one-person business.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Always-On Agents · Lesson 2 of 5
title: From things slipping to a chief of staff who catches them
alt: Solo founders lose time to things slipping, a client email left three days, a calendar clash, an invoice nobody chased. The lesson checks who can get Claude Duet, sets it up with only email and calendar, gives it chief-of-staff jobs like the morning brief and overdue reminders, and uses its approvals safely. You finish with a chief of staff that asks before it sends, pays, signs or deletes.
start:
  title: Things slipping
  text: The email, the clash, the unchased invoice.
steps:
  - title: Get access
    text: Any paid plan, no waitlist
  - title: Two connectors
    text: Email and calendar
  - title: Chief-of-staff jobs
    text: Brief, follow-ups, reports
end:
  big: Chief of staff
  text: Asks before it sends, pays, signs or deletes.
source: Always-On Agents, Lesson 2
:::

## What you'll be able to do

- Check whether your plan and country get Duet, and set it up
- Set it up with the apps it needs and nothing more
- Give it chief-of-staff jobs: the morning brief, follow-ups and reports
- Use its approvals and limits safely

## Before you start

You need:

- A Claude Pro, Max, Ultra or Team plan, billed in a supported country
- An iPhone, Android phone or Mac for the app, or a web browser
- Gmail and Google Calendar already linked to Claude. Claude for Founders Lesson 3 shows how.

Billed in the UK, Switzerland or the EEA? Duet is not open there yet. Read the lesson and write your brief in Step 2. You can paste it in on day one.

## Why this matters

Most one-person businesses do not lose time to big projects. They lose it to things slipping. A client email sits for three days. Two meetings clash. Nobody chases an invoice.

Anthropic built Duet for "professionals and small business owners with more on their plates than they can track". Its main job is judging what needs you and what can wait.

## Who can get it

This was checked on Anthropic's help page on December 31, 2026.

- **Plans.** Claude Pro, Max, Ultra or Team. The free plan does not include it. Enterprise companies can ask for a private beta.
- **Region.** 153 countries, including the US. What counts is where your plan is billed. The UK, Switzerland and the EEA are not supported yet.
- **Access.** No waitlist in supported countries. People in the UK, Switzerland and the EEA can join one. On a Team plan, an owner can switch Duet on or off.
- **Cost.** No extra charge. It uses your normal Claude limits. The morning brief and background checks count toward your weekly limit.
- **Which Claude.** On Pro, Max and Ultra, you choose the model and effort level in Settings. Bigger ones use more of your limits.

:::figure
id: access
kind: table
eyebrow: Access
title: Who can get Claude Duet, December 2026
alt: Claude Duet comes with Claude Pro, Max, Ultra and Team plans billed in 153 countries, including the US. The UK, Switzerland and the EEA are not supported yet. There is no waitlist in supported countries. It costs nothing extra, but the brief and background checks use your normal limits. You choose the model in Settings.
columns: Question | Answer
rows:
  - Plans | Claude Pro, Max, Ultra or Team
  - Region | 153 countries, not UK, Switzerland or EEA
  - Access | No waitlist
  - Cost | Included, uses your normal limits
  - Model | You choose, in Settings
source: Lesson 2, Anthropic help center
:::

## Step 1: Set it up

These steps come from Anthropic's help center.

1. Get the Claude Duet app for iPhone, Android or Mac. Or open [claude.ai/duet](https://claude.ai/duet) in your browser.
2. Sign in with the Claude account that has your paid plan.
3. Connect the apps Duet needs. Start with the two below.
4. Tell it what you need, in plain words.

You should see the Duet chat, ready for your first message.

**Linking apps.** Duet uses the connectors you already set up in Claude. A connector is an official link to an app. You start every link yourself, and you manage them in your Claude settings. Named ones include Gmail, Google Calendar, Google Drive, Slack, QuickBooks, HubSpot, Docusign and Calendly.

Start with two: email and calendar. Add more only when a job needs them.

:::figure
id: setup
kind: flow
eyebrow: Setup, step by step
title: From sign-in to your first two connectors
alt: Get the Claude Duet app for iPhone, Android or Mac, or open claude.ai/duet. Sign in with the Claude account that has your paid plan. Then connect only email and calendar, adding more when a job needs them. Last, tell Duet what you need.
steps:
  - title: Get the app, or open it on the web
    text: iPhone, Android, Mac or claude.ai/duet
    icon: smartphone
    who: you
  - title: Sign in
    text: The account with your paid plan
    icon: mail
    who: you
  - title: Connect email and calendar
    text: Nothing more yet
    icon: plug
    who: you
source: Lesson 2, Setup, step by step
:::

## Step 2: Set your morning brief

You give Duet jobs in one ongoing chat, by typing or by voice.

1. Paste this into the Duet chat, changed to fit your business:

```text
Each morning, lead the brief with: client emails waiting more than 24 hours,
today's meetings with a one-line prep note each, and anything due this week.
Only notify me during the day if a client says "urgent", "cancel" or "refund".
```

You should get a brief in that order tomorrow morning.

Be exact about what you want to hear and how often. If you are vague, it will guess.

:::figure
id: brief
kind: annotated
eyebrow: Chief-of-staff jobs
title: A morning brief spec, line by line
alt: A morning brief spec for Duet leads with client emails waiting more than 24 hours, then today's meetings with a one-line prep note each, then anything due this week. During the day it may only interrupt when a client says urgent, cancel or refund. Be this specific, or Duet will guess what you want.
lang: text
code: |
  Lead the brief with client emails waiting 24+ hours, [1]
  today's meetings with a one-line prep note each, [2]
  and anything due this week. [3]
  Only notify me if a client says "urgent", "cancel" or "refund". [4]
notes:
  - title: First thing first
    text: What slips most, at the top.
  - title: Prep notes
    text: One line, not a dossier.
  - title: The week ahead
    text: Due dates before they're overdue.
  - title: Interrupt rules
    text: Three words that justify a ping.
source: Lesson 2, Chief-of-staff jobs
:::

## Step 3: Give it one chief-of-staff job

Anthropic's own examples match what a chief of staff does. Duet can find unpaid invoices and draft reminders. It can catch calendar clashes, prepare a brief before a client call and build simple dashboards.

1. Pick one job. Paste one of these:

```text
Find invoices in QuickBooks that are more than 14 days overdue.
Draft a short, friendly reminder email for each from my Gmail.
Do not send. Show me the list and the drafts for approval.
```

```text
Build me a simple dashboard of this month's new leads, booked calls
and invoices sent, using Gmail, Calendar and HubSpot. Update it every Monday.
```

2. Read what comes back before you approve anything.

You should see drafts or a dashboard waiting for your review. Nothing has been sent.

:::try-it
Before you set it up, write your morning brief. List the five things you want to know first each day, in order. Then list three things worth interrupting you for. Paste it into Duet on day one.
:::

## Approvals and limits it sets for itself

Duet's controls match the safety rules in this course.

- **It asks first** before important steps, such as sending an email or making a payment. It shows what it is about to do. You can set standing rules in Settings > Rules. Keep sends and payments on ask. If you cannot answer, it finishes the rest of the job and brings the approval back later.
- **Hard limits.** It will not trade shares, move money between accounts or get into someone else's account, even with approval.
- **Only you finish jobs.** It may suggest a job is done. Only you can mark it complete.
- **Passwords.** When a site asks for one, you type it into a separate form on your device. It goes straight to Duet's browser and stays out of the chat.
- **Private data.** It blocks credit card numbers and government IDs. It shares health and money details only when you tell it to.
- **Buying.** Duet can buy things through Stripe's Link wallet with a one-time card, or through Shop Pay. Both are linked inside Duet itself.

Our advice for a business: do not link Link or Shop Pay. Keep buying as a step you do yourself. Agents never move money, even when a product allows a narrow form of it.

:::figure
id: gates
kind: table
eyebrow: Approvals and guardrails
title: What Duet does, asks about, or never does
alt: Duet drafts replies, builds briefs and prepares payroll on its own. It asks first before sending a message, signing a document or deleting anything. Payments through Link or Shop Pay are possible, but for a business keep them disconnected. Trading securities, moving money between accounts and accessing someone else's account are off-limits even with approval.
columns: Action | Duet | Your rule
rows:
  - Drafts, briefs, prepared payroll | yes | yes
  - Send, sign, delete | maybe | maybe
  - Purchases with Link or Shop Pay | maybe | no
  - Move money, trade, other accounts | no | no
takeaway: Agents never move money, even when a product allows a narrow version of it.
source: Lesson 2, Approvals and guardrails
:::

## What it cannot do yet

- It may misread a thread or misjudge what is urgent. Review drafts before you confirm.
- Things can arrive between checks.
- It cannot see files on your computer, except ones you attach or folders you allow in the Mac app.
- It does not make phone calls or send texts.
- It is better at work jobs than personal errands.

**Off switches.** You can pause its scheduled jobs, or turn Duet off in Settings > Account on the web. You can unlink any app at any time. Duet stops reading it, but keeps what it already learned. To stop it searching your past chats, turn off **Search and reference chats** in Settings > Memory. To report a problem, tell Duet in the chat.

:::figure
id: limits
kind: compare
eyebrow: Limits to know
title: Good at, and not yet
alt: Duet is good at work tasks, briefs, follow-ups and drafts, it reads your Claude work, and uses a cloud browser where no connector exists. It may misread a thread or misjudge urgency, items can arrive between checks, it can't see your computer's files unless you attach or allow them, and it doesn't make calls or send texts.
before:
  label: Not yet
  title: Where it falls short
  items:
    - Misreads threads, misjudges urgency
    - Gaps between checks
    - Can't see your files unless you allow it
    - No calls or texts
after:
  label: Good at
  title: Work tasks
  items:
    - Briefs, follow-ups, drafts
    - Reads your Claude work
    - A cloud browser where no connector exists
source: Lesson 2, Limits to know
:::

:::warning
Duet acts through your real accounts. An approved email goes from your Gmail, under your name. Read every draft before you approve, above all to clients. Never approve an action if you cannot tell who it goes to or what it does.
:::

## If it goes wrong

- **You cannot get in.** Check that you signed in with the account that has the paid plan, and that the plan is billed in a supported country.
- **The brief is full of noise.** Say what to skip, such as newsletters and promotions.
- **It missed an urgent email.** It checks every few hours. Add words that should interrupt you, such as "urgent".
- **It cannot reach an app.** Check the link in your Claude settings and connect it again.

:::checkpoint
Q: Duet drafts a payroll run with hours filled in and asks what to do next. What is the right move?
- [ ] Approve it to submit payroll, since Duet asks first
- [x] Review the figures and submit payroll yourself in your payroll app
- [ ] Connect Link so Duet can pay contractors directly
Why: Preparing is a good job for Duet. Submitting payroll moves money, so it stays with you.
:::

:::takeaways
- Duet comes with Claude Pro, Max, Ultra and Team plans in 153 countries, with no waitlist. The UK, Switzerland and the EEA still wait.
- Start with email and calendar, and an exact morning brief.
- It asks before it sends, pays, signs or deletes. Keep payments off completely.
- Expect misreads and gaps between checks. Review every draft.
:::

## Go deeper

- [Get started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) - countries, setup, approvals and limits
- [Introducing Claude Duet](https://claude.com/resources/articles/claude-duet) - Anthropic's launch post with small business examples
- [Claude Duet is Anthropic's proactive AI agent](https://9to5google.com/2026/10/21/claude-duet-anthropic-ai-agent-waitlist/) - launch-day coverage
- [Anthropic takes on OpenAI, Meta with Claude Duet](https://inc42.com/buzz/anthropic-takes-on-openai-meta-with-new-proactive-ai-agent-claude-duet/) - a summary of safeguards and early limits
