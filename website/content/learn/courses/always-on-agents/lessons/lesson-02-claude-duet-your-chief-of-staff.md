---
module: 1
lesson_number: 2
course: always-on-agents
template: v2
checked: 2026-12
---

# Lesson 2: Claude Duet: Your Chief of Staff

:::key-concept
Claude Duet is Anthropic's proactive agent app, announced October 21, 2026 as a research preview. It sends you a morning brief, watches your connected apps every few hours, messages you only when something needs you, and does tasks you assign on its own cloud computer. It asks before it sends, pays, signs or deletes anything, which makes it a natural chief of staff for a solo founder.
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

- Check whether you can get Duet and join the waitlist correctly
- Set it up with the right connectors and nothing more
- Give it chief-of-staff jobs: the morning brief, follow-ups, scheduling and reports
- Use its approvals and limits safely

## Why this matters

Most solo founders do not lose time to big projects. They lose it to things slipping: a client email that sat for three days, a calendar clash, an invoice nobody chased. Anthropic built Duet for "professionals and small business owners with more on their plates than they can track." Its core design goal is judgment about what needs you and what can wait.

## Research preview: who can get it

Duet is still a **research preview**. Checked December 2026:

- **Plans:** Claude Pro, Max or Ultra. Enterprise is not supported yet.
- **Region:** the US, India, Indonesia, Brazil and Japan. Not the UK or Europe yet.
- **Access:** by waitlist, in waves, or by an invite from someone who already uses Duet. Everyone in the US who joined the waitlist by November 12 has been invited. New sign-ups still get no set date.
- **Cost:** included at no extra charge during the preview. It uses your five-hour and weekly limits at the same rate as chat, and the morning brief and background checks count too. Preview users also get limit resets (three on Pro, one on Max or Ultra) that expire December 15, 2026.
- **Model:** it runs on Claude Opus 5.5 and sets its own effort level. You cannot choose the model.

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

## Setup, step by step

From Anthropic's help center:

1. Go to the Claude Duet product page and select **Join the waitlist**.
2. Enter your name and email. Use the same email as your Claude account. A mismatch, including with the Apple or Google account on your phone, can block access.
3. Choose your Claude plan and phone type. Optionally describe your work and what you'd hand off first.
4. Select **Submit**. You'll get an email when it is your turn. If a friend already uses Duet, they can invite you instead; a real invite comes from a claude.ai address.
5. When invited, open the email on your phone and follow the setup steps for iPhone or Android.
6. Open Claude Duet and sign in with your Claude account. It may take a few minutes to become available.

**Connecting apps.** Duet uses the connectors you have already set up in Claude, and you start every connection yourself. Manage them in your Claude settings. Named connectors include Gmail, Google Calendar, Google Drive, Slack, QuickBooks, HubSpot, Docusign and Calendly. Microsoft 365 is not available yet, and some connectors, such as Slack, have limits. For sites without a connector, Duet uses its own cloud browser.

Start with two connectors: email and calendar. Add more only when a job needs them.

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

## Chief-of-staff jobs that work well

Anthropic's own examples line up with what a chief of staff does: finding unpaid invoices and drafting reminders, preparing payroll with hours and reimbursements filled in for you to submit, drafting a job post that goes live only after you approve, catching calendar conflicts, preparing a client-call brief, building dashboards and forecasts.

Tasks go into one ongoing thread, typed or by voice. Try prompts like these:

```text
Each morning, lead the brief with: client emails waiting more than 24 hours,
today's meetings with a one-line prep note each, and anything due this week.
Only notify me during the day if a client says "urgent", "cancel" or "refund".
```

```text
Find invoices in QuickBooks that are more than 14 days overdue.
Draft a short, friendly reminder email for each from my Gmail.
Do not send. Show me the list and the drafts for approval.
```

```text
Build me a simple dashboard of this month's new leads, booked calls
and invoices sent, using Gmail, Calendar and HubSpot. Update it every Monday.
```

You can set what you want to hear about and how often. Be specific, or it will guess.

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

:::try-it
Even before you are admitted, write your morning brief spec. List the five things you want to know first thing every day, in order, and the three triggers that justify interrupting you during the day. Paste it into Duet on day one.
:::

## Approvals and guardrails

Duet's controls match the safety rules in this course:

- **Asks first** before sending a message, making a payment, signing a document or deleting anything. It shows you exactly what it is about to do. If you cannot respond, it finishes the rest of the task and brings the approval back later.
- **Hard limits:** trading securities, moving money between accounts and accessing someone else's account are off-limits, even with approval.
- **Only you finish tasks.** It may suggest a task is done, but only you can mark it complete.
- **Passwords:** when a site asks for one, you type it into a separate form on your device that sends it straight to Duet's browser, keeping it out of the chat. It is designed so it never directly sees your passwords or sign-in tokens.
- **Sensitive data:** a classifier blocks credit card numbers and government IDs. Health and financial details are shared only when you explicitly tell it to.
- **Purchases:** Duet can buy things through Stripe's Link wallet with a one-time virtual card, or Shop Pay. Link and Shop Pay are connected inside Duet itself.

Our recommendation for a business: do not connect Link or Shop Pay. Keep purchases as a step you do yourself. Agents never move money, even when a product allows a narrow version of it.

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

## Limits to know

- It may misread a thread or misjudge urgency. Review drafts and approvals before confirming.
- Items can arrive between checks.
- You cannot watch or take over its browser yet.
- It cannot see all your projects or files on your computer. It can read your Claude work but not change it.
- It does not make phone calls or send texts.
- It is stronger at work tasks than personal errands.
- Coming soon, per Anthropic: a visual Shopify storefront editor and signing in with saved 1Password logins, with your permission.

**Off switches:** disconnect any app at any time (Duet stops accessing it, but keeps memory of what it saw). Turn off **Search and reference chats** in Settings > Memory to stop it searching your past chats. To report a problem, tell Duet in the chat and it passes the report to the team.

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
Duet acts through your real accounts. An approved email goes from your Gmail, under your name. Read every draft before you approve, especially to clients, and never approve an action whose recipient or effect you cannot identify.
:::

:::checkpoint
Q: Duet drafts a payroll run with hours filled in and asks what to do next. What is the right move?
- [ ] Approve it to submit payroll, since Duet asks first
- [x] Review the figures and submit payroll yourself in your payroll app
- [ ] Connect Link so Duet can pay contractors directly
Why: Preparing is a good job for Duet. Submitting payroll moves money, so it stays with you.
:::

:::takeaways
- Duet is a research preview for Claude Pro, Max and Ultra users in five countries, by waitlist or invite, using your normal usage limits
- Start with email and calendar connectors and a precise morning brief spec
- It asks before send, pay, sign or delete; keep payments off entirely
- Expect misreads and check-interval gaps, and review every draft
:::

## Go deeper

- [Get started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) - waitlist, setup, connectors, approvals and limits
- [Introducing Claude Duet](https://claude.com/resources/articles/claude-duet) - Anthropic's launch post with small-business examples
- [Claude Duet is Anthropic's proactive AI agent](https://9to5google.com/2026/10/21/claude-duet-anthropic-ai-agent-waitlist/) - launch-day coverage
- [Anthropic takes on OpenAI, Meta with Claude Duet](https://inc42.com/buzz/anthropic-takes-on-openai-meta-with-new-proactive-ai-agent-claude-duet/) - summary of safeguards and early limits
