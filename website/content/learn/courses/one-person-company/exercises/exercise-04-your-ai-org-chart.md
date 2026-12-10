---
module: 1
lesson_number: 4
course: one-person-company
template: v3
---

# Exercise 4: Draw Your AI Org Chart

:::key-concept
At the end you have a one-page AI Org Chart. You are at the top. Under you are five boxes, one for each part of the business. Each filled box has a short role card. A Friday checklist sits at the bottom. It pulls your first three documents into one page you keep updating.
:::

**Time:** 35 minutes · **You'll need:** Your three documents from Exercises 1 to 3, any AI chat, a doc or whiteboard tool · **Builds on:** Lesson 4

:::video
id: opc-ex4-setup
kind: exercise-setup
status: paused
src: /learn/video/one-person-company/opc-ex4-setup.mp4
captions: /learn/video/one-person-company/opc-ex4-setup.vtt
poster: /learn/video/one-person-company/opc-ex4-setup.jpg
transcript: Three documents, five boxes, and you at the top. Time to turn your work so far into one chart. In this exercise you'll draw your AI org chart. Put yourself at the top: you approve anything external or about money. Under you go five boxes: chief of staff, sales and customers, marketing and content, finance assistant, and product and website. Fill each box you can from your stack decision, and mark the rest as me for now, or open. Write a six-line role card for each filled box. Run the audit prompt, apply the fixes you agree with, and ignore anything that gives an agent money access. Then add the Friday review, and put it on your calendar. So: which box do you fill first, and does every job have exactly one owner? Pause here and draw your chart.
:::

## Warm-up

:::checkpoint
Q: Two of your agents both draft replies to client emails. What is the fix?
- [ ] Keep both and pick the better draft each time
- [ ] Remove your approval rule so they can send directly and save time
- [x] Give the inbox job to one agent and move the other to a different role
Why: One owner per job avoids duplicate drafts and wasted usage, and approval rules stay in place.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 4 · 35 minutes
title: Three documents in, one org chart out
alt: You start with three documents from Exercises 1 to 3, the Delegation Map, Stack Decision and Access and Approval Policy. You finish with AI Org Chart v1, five function boxes under you, a six-line role card for each filled box, audit fixes applied and a Friday review on the calendar.
before:
  label: Where you start
  title: Three separate documents
  items:
    - Delegation Map from Exercise 1
    - Stack Decision from Exercise 2
    - Access and Approval Policy from Exercise 3
after:
  label: What you'll have
  title: AI Org Chart v1
  items:
    - You at the top and five function boxes
    - A six-line role card for every filled box
    - At least two fixes from the audit applied
    - A 15-minute Friday review on your calendar
source: Exercise 4
:::

1. **Draw the frame.** At the top write "Founder (you): approves anything external or about money". Under it draw five boxes: Chief of Staff, Sales and Customers, Marketing and Content, Finance Assistant, Product and Website.

2. **Fill the boxes you can.** Use your Stack Decision. Put a tool in each box you can fill today. Mark the rest "Me for now" or "Open". Most people fill one or two.

3. **Write a role card** for each filled box. Six lines each:

```text
ROLE:
TOOL:
JOB:
ACCESS: (from your Access and Approval Policy)
APPROVAL: (one line summary)
REVIEW: (daily check and weekly review)
```

4. **Ask for an audit.** Send this request:

```text
Here is my AI org chart and role cards: [paste].
Act as an operations manager for a one-person company.
1. Jobs with two owners or none.
2. Roles with more access than the job needs.
3. Approval rules missing send, publish, delete or money cases.
4. Single points of failure (one login, one tool, one device).
5. The next role I should fill, given my Delegation Map: [paste top jobs].
Return a fix list of no more than 8 items.
```

   You should see a fix list of eight items or fewer.

5. **Apply the fixes you agree with.** Ignore any that would give an AI access to money.

6. **Add the Friday review** at the bottom of the chart:

```text
FRIDAY REVIEW (15 minutes)
[ ] Read each agent's log or Activity view
[ ] Count misses: wrong drafts, missed urgent items, false alarms
[ ] Change one thing per agent (brief, rule or access)
[ ] Pause stale routines; check scheduled tasks
[ ] Note any plan nobody used this month
```

7. **Date it and save it** as "AI Org Chart v1".

8. **Block the time.** Put a repeating 15-minute slot on your Friday calendar.

:::figure
id: route
kind: flow
eyebrow: Exercise 4 · route map
title: Your 35 minutes, step by step
alt: Three minutes to draw the frame, five to fill boxes from your stack, ten to write role cards, five to run the audit prompt, five to apply fixes, four to add the Friday review and three to date, save and book the Friday block.
steps:
  - title: Draw the frame
    text: You on top, five boxes under you
    time: 3 min
  - title: Fill boxes from your stack
    text: The rest say Me for now or Open
    time: 5 min
  - title: Write role cards
    text: Six lines for each filled box
    time: 10 min
  - title: Run the audit prompt
    text: Double owners, extra access, missing rules
    time: 5 min
  - title: Apply the fixes
    text: Ignore anything that gives an agent money
    time: 5 min
    who: you
  - title: Add the Friday review
    text: The five-line checklist
    time: 4 min
  - title: Date it and book Fridays
    text: A recurring 15-minute block
    time: 3 min
    who: you
source: Exercise 4, steps 1 to 7
note: Times are estimates
:::

## If you get stuck

- **You can only fill one box.** That is normal on a $20 budget. One filled box with a clear card beats five vague ones.
- **Two boxes do the same job.** Give the job to one. Move the other to a different job.
- **The audit list is long.** Pick the two fixes about access or approval. Leave the rest for Friday.

## Done when

- [ ] The chart shows you at the top and all five boxes
- [ ] Every filled box has a six-line role card with tool, access and approval
- [ ] No job has two owners, and no AI has access to money
- [ ] You applied at least two fixes from the audit
- [ ] The Friday review is on the chart and on your calendar

:::example
title: See an example result
Here is the org chart for the sample business, Rolling Ledger, on the example $20 stack from Exercise 2.

:::video
id: opc-ex4-reveal
kind: exercise-reveal
status: paused
src: /learn/video/one-person-company/opc-ex4-reveal.mp4
captions: /learn/video/one-person-company/opc-ex4-reveal.vtt
poster: /learn/video/one-person-company/opc-ex4-reveal.jpg
transcript: For Rolling Ledger, two boxes are filled, three wait, and every job has one owner. Here's the example chart. The founder sits at the top and approves anything external or about money. The finance assistant is Claude Pro with a Rolling Ledger project. It sorts receipts and drafts overdue-invoice reminders each Monday. It reads the invoicing app as a viewer, and drafts in Gmail, never sending without a yes. Product and website is free GitHub plus Claude Pro. The chief of staff will be Claude Duet once the waitlist lets the account in. Until then, that box says open. Sales and customers, and marketing and content, say me for now. The audit found two fixes: remove calendar access the finance assistant didn't need, and add delete to the chief of staff's rule. The next hire is marketing and content, for the Instagram posts, forty-five minutes a week. And the Friday review is on the calendar.
:::

:::figure
id: result
kind: org
eyebrow: Example result · Rolling Ledger
title: Two boxes filled, three waiting, one owner per job
alt: Example Rolling Ledger org chart. The founder approves anything external or about money. The chief of staff is open until the Duet waitlist admits the account. Sales and marketing are the founder for now, with marketing the next hire for Instagram posts. The finance assistant is a Claude Pro project that drafts only. Product and website is free GitHub plus Claude Pro.
top:
  title: Founder
  text: Approves anything external or about money. Friday review, 15 minutes
  icon: user-round
nodes:
  - role: Chief of staff
    name: Open
    text: Claude Duet, once the waitlist admits the account
    gate: Waiting
    tone: muted
  - role: Sales and customers
    name: Me for now
    text: The founder handles leads and follow-ups
    tone: sales
  - role: Marketing and content
    name: Me for now
    text: "Next hire: Instagram posts, 45 minutes a week"
    gate: Next hire
    tone: marketing
  - role: Finance assistant
    name: Claude Pro project
    text: Sorts receipts, drafts Monday reminders
    gate: Drafts only, no money
    tone: accounting
  - role: Product and website
    name: GitHub plus Claude Pro
    text: Site and fixes
    gate: You merge
action: "Audit fixes applied: removed calendar access finance didn't need, and added delete to the chief of staff's rule."
source: Exercise 4, example result
:::

| Box | Tool | Status |
|---|---|---|
| Chief of Staff | Claude Duet, once admitted from the waitlist | Open |
| Sales and Customers | - | Me for now |
| Marketing and Content | - | Me for now, next hire (Instagram posts, 45 min a week) |
| Finance Assistant | Claude Pro, a Rolling Ledger project | Filled |
| Product and Website | Free GitHub plus Claude Pro | Filled |

```text
ROLE: Finance Assistant
TOOL: Claude Pro, a Rolling Ledger project
JOB: Sort receipts weekly; each Monday, draft reminders for invoices
     more than 7 days overdue.
ACCESS: Invoicing app as a viewer user; Gmail via connector, drafts only.
APPROVAL: Asks before sending any email or changing an invoice. No money.
REVIEW: I check drafts each Monday; 15-minute review on Fridays.
```

**Fixes applied from the audit:** removed calendar access the finance assistant did not need, and added "delete" to the chief of staff's approval rule.

A patio builder might fill one box first: Sales and Customers, with a chat plan that drafts quotes and follow-up texts.
:::

:::coached
**For 1-on-1 coaching clients.** Build the 90-day version.

1. Draw two charts: today and in 90 days, with the roles you plan to add and the revenue or hours milestone that triggers each hire.
2. For each planned role, name the tool and the one metric you'll judge it on (hours saved, response time, drafts accepted).
3. Run one full Friday review on any agent you already use and bring the notes.

**Bring to your session:** both charts, the metrics, and your first review notes.

**Your coach will:**
- Check the sequence of hires against your cash flow and goals
- Review your metrics and tighten any vague ones
- Agree your first always-on hire for the Always-On Agents course
:::
