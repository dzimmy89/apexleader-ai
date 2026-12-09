---
module: 1
lesson_number: 3
course: ai-accounting
template: v3
checked: 2026-12
needs: ai-accounting/1
pairs: ai-sales/5, agent-build-line/2
---

# Lesson 3: Invoices and Collections

:::video
id: acct-l3-overview
kind: overview
status: paused
src: /learn/video/ai-accounting/acct-l3-overview.mp4
captions: /learn/video/ai-accounting/acct-l3-overview.vtt
poster: /learn/video/ai-accounting/acct-l3-overview.jpg
transcript: Most late payments aren't hostile. The client forgot, or nobody reminded them. So make getting paid a system. This is AI Accounting, lesson three: invoices and collections. In this lesson: terms, automatic reminders, a Monday receivables review, and the fraud rule. Set your terms before the first invoice: a due date, a deposit for project work, a payment link, and the name of the person who pays the bills. Let your accounting app draft invoices and send reminders on a schedule. You approve the wording once. Then, every Monday, an agent reads your aging report and gives every open invoice a next step. It drafts the personal emails. It sends nothing. And one rule is absolute: no agent ever touches payment details, payment links, refunds or credits. First, the terms.
:::

:::key-concept
Getting paid is a system, not a mood. Set clear terms. Let your accounting app draft invoices and send timed reminders. Have AI build a weekly "who owes what" list with a next step for each. You approve every invoice and every personal follow-up. AI never touches refunds, payment details or bank accounts.
:::

:::figure
id: map
kind: lessonmap
track: accounting
eyebrow: AI Accounting · Lesson 3 of 5
title: From chasing payments by mood to a system that gets you paid
alt: Most late payments are forgotten invoices, not hostile clients. The lesson sets clear terms, lets QuickBooks or Wave draft invoices and send friendly reminders, has an agent build a Monday who-owes-what list with drafted follow-ups, and keeps hard cases and payment details with you. You finish with a five-minute Monday review and every send waiting for your approval.
start:
  title: Chasing by mood
  text: Work done, money not in, and nobody reminded them.
steps:
  - title: Terms first
    text: Due date, deposit, link, billing contact
  - title: App drafts and reminds
    text: Three friendly reminders, timed
  - title: Monday receivables review
    text: An agent drafts, you send
end:
  big: 5 min
  text: Each Monday to see who needs a personal follow-up. No agent touches payment details.
source: AI Accounting, Lesson 3
:::

## What you'll be able to do

- Write payment terms that make late payment less likely
- Turn on invoice drafting and automatic reminders in QuickBooks Online or Wave
- Run a weekly review of unpaid invoices, with polite follow-ups drafted for you
- Spot the invoice fraud risk and block it

## Before you start

You need:

- Your accounting app from Lesson 1
- At least one customer you invoice, or the sample business
- About 40 minutes

## Why this matters

For a service business, cash problems start in the gap between "work done" and "money in the bank".

Most late payments are not hostile. The client forgot, the invoice went to the wrong person or nobody reminded them. Steady, polite, automatic reminders fix most of that.

The rest needs a person. AI's job is to tell you who needs you this week.

## Step 1: Set terms before the first invoice

Put these in your proposal or contract. AI Sales Lesson 5 covers proposals. Repeat them on every invoice.

:::figure
id: terms
kind: cards
track: accounting
eyebrow: Step 1 · Terms before the first invoice
title: Five terms that prevent most late payments
alt: Five terms go on every invoice. Due on receipt or Net 14. A deposit for project work, often 30 to 50 percent. A payment link. A late fee only if it is in the signed agreement and allowed in your state. And the name and email of the person who pays bills, not just your main contact.
items:
  - title: Due date
    text: Due on receipt or Net 14. Net 30 is optional.
    icon: calendar
  - title: Deposit
    text: For project work, often 30 to 50 percent up front
    icon: piggy-bank
  - title: How to pay
    text: A payment link. Fewer steps, faster payment.
    icon: link
  - title: Late fee
    text: Only if signed and allowed in your state. Ask first.
    icon: scale
  - title: Who receives invoices
    text: The person who pays bills, not just your contact
    icon: user-check
    key: true
source: Lesson 3, Step 1
:::

- **Due date.** "Due on receipt" or 14 days suits most small service businesses. Large companies often expect 30 days, but you do not have to offer it.
- **Deposit.** For project work, ask for part of the price up front. Many founders ask for 30 to 50 percent.
- **How to pay.** Card or bank transfer through your invoice's payment link. Fewer steps means faster payment.
- **Late fee.** Only if it is in the signed agreement and allowed in your state. Ask your accountant or lawyer first.
- **Who gets the invoice.** Get the name and email of the person who pays bills, not just your main contact.

## Step 2: Let the app draft and remind

Both common apps handle the routine part.

**QuickBooks Online.** Payments AI, on Essentials and up, drafts repeat invoices. Invoicing on Autopilot is a test feature on Essentials, Plus and Advanced. It drafts invoices from your saved documents for you to review and send, then sets reminders. You review and approve this work in the Business Feed.

**Wave.** The Pro plan sends automatic reminders 3, 7 and 14 days after an invoice is due. Starter covers unlimited invoices that you send yourself.

:::figure
id: apps
kind: table
track: accounting
eyebrow: Step 2 · Let the app draft and remind
title: What each app automates, and what still waits for you
alt: In QuickBooks Online, Payments AI drafts recurring invoices on Essentials and up, Invoicing on Autopilot in beta drafts invoices from saved documents and schedules reminders, and overdue reminders run on all plans with limited capacity. You approve in the Business Feed. In Wave, Pro sends reminders 3, 7 and 14 days after the due date and can send invoices automatically. Starter covers invoices you send yourself.
columns: " | QuickBooks Online | Wave"
rows:
  - Drafts invoices | Payments AI, Invoicing on Autopilot (beta) | Sends automatically on Pro
  - Reminders | Custom automations, all plans | 3, 7 and 14 days after due, Pro
  - Where you approve | The Business Feed | Before each invoice you send
source: Lesson 3, Step 2. Intuit and Wave pricing pages
asof: October 2026
:::

Now write the reminder wording once.

1. Paste this into Claude:

```text
Help me write three short, friendly invoice reminder emails for a one-person bookkeeping service.
1. Sent 3 days before the due date: a heads-up with the amount and payment link placeholder.
2. Sent 3 days after the due date: a polite nudge, assumes they forgot.
3. Sent 14 days after the due date: still polite, asks if anything is blocking payment and offers a quick call.
Each under 80 words. No guilt, no threats, no legal language. Use [Client name], [Invoice number], [Amount], [Due date], [Payment link].
```

2. Read the three emails. Change anything that does not sound like you.
3. Paste them into your app's reminder templates.
4. Turn reminders on.

You should see three saved reminders in your app.

:::figure
id: reminders
kind: timeline
track: accounting
eyebrow: Step 2 · Reminders that stay friendly
title: The app handles the timing, you approve the words once
alt: Three days before the due date the app sends a heads-up with the amount and link. Three days after, a polite nudge that assumes they forgot. Fourteen days after, it asks if anything is blocking payment and offers a call. Each is under 80 words with no threats. From day 15 the Monday review takes over and you act.
items:
  - when: 3 days before
    title: A heads-up
    text: Amount and payment link
  - when: Due date
    title: Invoice due
  - when: 3 days after
    title: A polite nudge
    text: Assumes they forgot
  - when: 14 days after
    title: Anything blocking?
    text: Offers a quick call
  - when: Day 15 on
    title: The Monday review takes over
    text: The next step needs you
    you: true
takeaway: Each reminder under 80 words. No guilt, no threats, no legal language.
source: Lesson 3, Step 2
:::

You approve the words once. The app handles the timing.

:::video
id: acct-l3-reminders
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l3-reminders.mp4
captions: /learn/video/ai-accounting/acct-l3-reminders.vtt
poster: /learn/video/ai-accounting/acct-l3-reminders.jpg
transcript: You write the reminders once. The app handles the timing. Here's a schedule that stays friendly. Three days before the due date, a heads-up, with the amount and the payment link. Three days after, a polite nudge that assumes they forgot. Fourteen days after, still polite: is anything blocking payment, and would a quick call help? Keep each one under eighty words, with no guilt, no threats and no legal language. Ask Claude to draft all three with placeholders for the client name, invoice number, amount, due date and payment link. Edit them to sound like you, and paste them into your app's reminder templates. QuickBooks can draft invoices and schedule reminders for you to review. Wave Pro sends reminders three, seven and fourteen days after the due date. After day fourteen, reminders stop being enough, and your Monday review takes over. Next: that review.
:::

## Step 3: A weekly review of unpaid invoices

Automatic reminders cover the first two weeks. After that you need judgment: a call, a payment plan or a pause in the work. AI can prepare that decision for you.

1. In your accounting app, export the report of unpaid invoices by age. Save it as "AR aging.csv" in your Finance folder.
2. Open the Claude desktop app and connect the Finance folder.
3. Paste this:

```text
Every Monday at 8am, open the file "AR aging.csv" in my Finance folder (exported from my accounting app).

Make a one-page summary:
1. Total owed to me, and total more than 30 days overdue.
2. A table: Client | Invoice | Amount | Days overdue | Reminders already sent | Suggested next step.
   Next-step rules:
   - 1 to 14 days overdue: automatic reminders are handling it, no action.
   - 15 to 30 days: draft a short personal email from me.
   - Over 30 days: suggest a phone call and draft talking points.
   - Over 60 days: flag for me to decide on pausing work or a payment plan.
3. Draft any personal emails into a "Follow-ups" document. Do not send anything.
Never change invoice amounts, due dates, or payment details.
```

:::figure
id: nextstep
kind: table
track: accounting
eyebrow: Step 3 · The Monday review
title: Every overdue invoice gets a next step
alt: Every Monday the agent reads the receivables aging export and gives each overdue invoice a next step. One to 14 days overdue, automatic reminders handle it. Fifteen to 30 days, it drafts a short personal email from you. Over 30 days, it suggests a call with talking points. Over 60 days, you decide on pausing work or a payment plan. It drafts into a Follow-ups doc and never sends.
columns: Days overdue | Who acts | Next step
rows:
  - 1 to 14 | The app | Automatic reminders, no action
  - 15 to 30 | Agent drafts, you send | A short personal email
  - Over 30 | You | A call, with drafted talking points
  - Over 60 | You decide | Pause work or a payment plan
highlight: Over 60
takeaway: The agent never changes amounts, due dates or payment details, and never sends.
source: Lesson 3, Step 3
:::

You should get a one-page list you can read in five minutes, and a few drafts to send yourself.

Export a fresh report each Monday before the job runs.

:::figure
id: fraud
kind: checklist
track: accounting
eyebrow: Block invoice fraud
title: Changed payment details are the classic attack
alt: Invoice fraud often works by changing payment details, a new bank account on an invoice or an email asking a client to pay somewhere else. So agents may draft invoices and reminders, but no agent may edit payment instructions, bank details or payment links, and none may issue refunds or credits. Tell clients in your first invoice email to call you to confirm any change to payment details.
items:
  - title: Draft invoices and reminders
    status: pass
  - title: Edit payment instructions, bank details or links
    text: Only you, by hand
    status: no
  - title: Issue refunds or credits
    status: no
  - title: A client gets a "new bank details" message
    text: They call you to confirm. Say so in your first invoice email.
    status: check
source: Lesson 3, Step 3
:::

:::warning
Invoice fraud often works by changing payment details. A fake invoice shows a "new bank account", or an email asks a client to pay somewhere else. Your rule: AI may never edit payment instructions, bank details or payment links, and may never issue refunds or credits. Tell clients in your first invoice email that if they ever get a message about changed payment details, they should call you to check.
:::

:::video
id: acct-l3-fraud
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l3-fraud.mp4
captions: /learn/video/ai-accounting/acct-l3-fraud.vtt
poster: /learn/video/ai-accounting/acct-l3-fraud.jpg
transcript: Automation makes invoicing faster. It also gives fraud a new door. Here's the pattern. A client gets an email that looks like yours: we've changed banks, please pay this new account. Or an invoice arrives with a new payment link. The money goes to a stranger, and the client still owes you. So the rule is simple. No agent may edit payment instructions, bank details or payment links. No agent may issue refunds or credits. Your receivables agent may read amounts and draft emails, but it never changes an amount or a due date. Then tell every client, on your very first invoice, that you will never change payment details by email, and that they should call you if they get a message saying otherwise. If an agent ever proposes a new payment link, deny it and check the link yourself. In the exercise, you'll set this up.
:::

## Step 4: Handle the hard cases yourself

A few cases should always reach you.

:::figure
id: hard
kind: cards
track: accounting
eyebrow: Step 4 · The hard cases
title: Four situations that always reach you
alt: Four cases always reach you rather than an automation. A dispute over the amount or the work means pause reminders and talk. A payment plan request means agree in writing and update the invoice yourself. An invoice over 60 days means decide whether to keep chasing, pause work or write it off with your accountant. Collections or legal steps mean talk to a lawyer first.
items:
  - title: A dispute
    text: Pause reminders on that invoice and talk to them
    icon: message-circle
  - title: A payment plan request
    text: Agree in writing, then update the invoice yourself
    icon: handshake
  - title: Over 60 days
    text: Keep chasing, pause work, or write it off with your accountant
    icon: hourglass
    key: true
  - title: Collections or legal steps
    text: Talk to a lawyer first
    icon: gavel
takeaway: Keep collection messages honest and calm. Never threaten action you won't take.
source: Lesson 3, Step 4
:::

- **A client disputes the amount or the work.** Pause reminders on that invoice and talk to them.
- **A client asks for a payment plan.** Agree in writing. Then update the invoice yourself.
- **An invoice is over 60 days late.** Decide: keep chasing, pause work or write it off with your accountant's advice.
- **Anything with a collections agency or legal steps.** Talk to a lawyer first.

Keep every message honest and calm. Never threaten something you will not do.

## Step 5: Check the payments landed

When a payment arrives, your bank feed brings it in and the app matches it to the open invoice.

1. Once a week, open the list of paid invoices.
2. Check each one against the bank feed.

You should see a bank deposit for every invoice marked paid.

An invoice marked paid that never reached the bank is the error to catch.

:::try-it
Look at your last five invoices, or five you would send for the sample business. Does each show a due date, a payment link and the name of the person who pays bills? Fix the template once and every future invoice gets better.
:::

## If it goes wrong

- **A reminder went to a client who already paid.** Say sorry. Check the payment was matched to the right invoice.
- **Reminders are not sending.** Check your plan includes them and that they are turned on for that customer.
- **The weekly list is out of date.** Claude read last week's file. Export a fresh one.
- **A client says they got new bank details "from you".** You did not send them. Call the client at once and tell them not to pay.

:::checkpoint
Q: Your receivables agent proposes updating a client's invoice with a new payment link because "the old one looks expired." What should happen?
- [ ] Let the agent update it, since expired links slow down payment
- [x] Deny it, check the link yourself in the invoicing app, and fix it by hand if needed
- [ ] Ask the agent to email the client the new link directly
Why: Payment details are off-limits to agents. Changed payment instructions are a classic fraud pattern, so only you edit them.
:::

:::takeaways
- Clear terms prevent most late payments: due date, deposit, payment link and the right contact.
- Let QuickBooks or Wave draft invoices and send timed reminders. You approve each invoice.
- A weekly list built by AI tells you who needs a personal follow-up.
- AI never edits payment details, issues refunds or moves money.
:::

## Go deeper

- [New and ongoing feature updates in QuickBooks in 2026](https://quickbooks.intuit.com/r/product-update/latest-quickbooks-feature-updates-since-summer-2025/) - Payments AI, Invoicing on Autopilot and reminders
- [Wave pricing](https://www.waveapps.com/pricing) - automatic reminders and invoicing on Starter and Pro
- [Intuit debuts AI agents for QuickBooks (Accounting Today)](https://www.accountingtoday.com/news/intuit-debuts-ai-agents-for-quickbooks) - background on Payments AI
- [Get started with Claude Cowork](https://support.claude.com/articles/13345190) - scheduled jobs on files in your folders
