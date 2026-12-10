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
Claude Duet is Anthropic's assistant that acts without being asked each time. It was announced on October 21, 2026, as a preview. It sends you a morning brief and watches your linked apps every few hours. It messages you only when something needs you. It asks before it sends, pays, signs or deletes anything. That makes it a natural chief of staff for a one-person business.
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
    text: Pro or Max, US, waitlist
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

- Check whether you can get Duet, and join the waitlist the right way
- Set it up with the apps it needs and nothing more
- Give it chief-of-staff jobs: the morning brief, follow-ups and reports
- Use its approvals and limits safely

## Before you start

You need:

- A Claude Pro, Max or Ultra plan
- To live in the US, India, Indonesia, Brazil or Japan
- A smartphone
- Gmail and Google Calendar already linked to Claude. Claude for Founders Lesson 3 shows how.

Not eligible yet? Read the lesson and write your brief in Step 2. You can paste it in on day one.

## Why this matters

Most one-person businesses do not lose time to big projects. They lose it to things slipping. A client email sits for three days. Two meetings clash. Nobody chases an invoice.

Anthropic built Duet for "professionals and small business owners with more on their plates than they can track". Its main job is judging what needs you and what can wait.

## Who can get it

Duet is still a **preview**. This was checked in December 2026.

- **Plans.** Claude Pro, Max or Ultra. Enterprise is not supported yet.
- **Region.** The US, India, Indonesia, Brazil and Japan. Not the UK or Europe yet.
- **Access.** By waitlist, in waves, or by an invite from someone who already uses Duet. Everyone in the US who joined the waitlist by November 12 has been invited. New sign-ups get no set date.
- **Cost.** No extra charge during the preview. It uses your normal Claude limits. The morning brief and background checks count too.
- **Which Claude.** It runs on Claude Opus 5.5. You cannot change that.

:::figure
id: access
kind: table
eyebrow: Research preview
title: Who can get Claude Duet, December 2026
alt: Claude Duet is a research preview for Claude Pro, Max or Ultra in the US, India, Indonesia, Brazil and Japan. Access comes by waitlist or a current user's invite. It costs nothing extra, but the brief and background checks use your normal limits. It runs on Claude Opus 5.5 and you can't choose the model.
columns: Question | Answer
rows:
  - Plans | Claude Pro, Max or Ultra
  - Region | US, India, Indonesia, Brazil, Japan
  - Access | Waitlist or an invite
  - Cost | Included, uses your normal limits
  - Model | Set by Duet
source: Lesson 2, Anthropic help center
:::

## Step 1: Join and set up

These steps come from Anthropic's help center.

1. Go to the Claude Duet product page and select **Join the waitlist**.
2. Enter your name and email. Use the same email as your Claude account. A different email can block access. That includes the Apple or Google account on your phone.
3. Choose your Claude plan and phone type.
4. Select **Submit**. You get an email when it is your turn. A friend who uses Duet can invite you. A real invite comes from a claude.ai address.
5. When invited, open the email on your phone and follow the setup steps.
6. Open Claude Duet and sign in with your Claude account. It may take a few minutes to become ready.

You should see the Duet chat, ready for your first message.

**Linking apps.** Duet uses the connectors you already set up in Claude. A connector is an official link to an app. You start every link yourself, and you manage them in your Claude settings. Named ones include Gmail, Google Calendar, Google Drive, Slack, QuickBooks, HubSpot, Docusign and Calendly. Microsoft 365 is not offered yet.

Start with two: email and calendar. Add more only when a job needs them.

:::figure
id: setup
kind: flow
eyebrow: Setup, step by step
title: From waitlist to your first two connectors
alt: Join the waitlist on the Claude Duet page using the same email as your Claude account, since a mismatch can block access. Choose your plan and phone type and submit. When the invite email arrives, open it on your phone and follow the setup. Sign in with your Claude account. Then connect only email and calendar, adding more when a job needs them.
steps:
  - title: Join the waitlist
    text: Same email as your Claude account
    icon: mail
    who: you
  - title: Wait for your wave
    icon: hourglass
  - title: Set up on your phone
    icon: smartphone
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
Before you are let in, write your morning brief. List the five things you want to know first each day, in order. Then list three things worth interrupting you for. Paste it into Duet on day one.
:::

## Approvals and limits it sets for itself

Duet's controls match the safety rules in this course.

- **It asks first** before it sends a message, makes a payment, signs a document or deletes anything. It shows exactly what it is about to do. If you cannot answer, it finishes the rest of the job and brings the approval back later.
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
- You cannot watch or take over its browser yet.
- It cannot see files on your computer. It can read your Claude work but not change it.
- It does not make phone calls or send texts.
- It is better at work jobs than personal errands.

**Off switches.** You can unlink any app at any time. Duet stops reading it, but keeps what it already learned. To stop it searching your past chats, turn off **Search and reference chats** in Settings > Memory. To report a problem, tell Duet in the chat.

:::figure
id: limits
kind: compare
eyebrow: Limits to know
title: Good at, and not yet
alt: Duet is good at work tasks, briefs, follow-ups and drafts, it reads your Claude work, and uses a cloud browser where no connector exists. It may misread a thread or misjudge urgency, items can arrive between checks, you can't watch or take over its browser yet, it can't change your Claude work or see your computer's files, and it doesn't make calls or send texts.
before:
  label: Not yet
  title: Where it falls short
  items:
    - Misreads threads, misjudges urgency
    - Gaps between checks
    - No watching or taking over its browser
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

- **You were invited but cannot sign in.** Your invite email and your Claude account email differ. Use the same one.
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
- Duet is a preview for Claude Pro, Max and Ultra users in five countries, by waitlist or invite.
- Start with email and calendar, and an exact morning brief.
- It asks before it sends, pays, signs or deletes. Keep payments off completely.
- Expect misreads and gaps between checks. Review every draft.
:::

## Go deeper

- [Get started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) - waitlist, setup, approvals and limits
- [Introducing Claude Duet](https://claude.com/resources/articles/claude-duet) - Anthropic's launch post with small business examples
- [Claude Duet is Anthropic's proactive AI agent](https://9to5google.com/2026/10/21/claude-duet-anthropic-ai-agent-waitlist/) - launch-day coverage
- [Anthropic takes on OpenAI, Meta with Claude Duet](https://inc42.com/buzz/anthropic-takes-on-openai-meta-with-new-proactive-ai-agent-claude-duet/) - a summary of safeguards and early limits
