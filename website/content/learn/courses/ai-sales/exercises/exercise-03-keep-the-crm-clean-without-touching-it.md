---
module: 1
lesson_number: 3
course: ai-sales
template: v3
---

# Exercise 3: Set Up a Self-Updating Pipeline

:::key-concept
At the end you have a simple pipeline: one row per deal, with its stage and next step. An AI helper reads your email and calendar each weekday and keeps the rows current. It tells you what it changed and asks before the big changes.
:::

**Time:** 35 minutes · **You'll need:** your Lead list file from Exercises 1 and 2, Claude working on your files (Cowork) or Grok Bot · **Builds on:** Lesson 3

:::video
id: sales-ex3-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-sales/sales-ex3-setup.mp4
captions: /learn/video/ai-sales/sales-ex3-setup.vtt
poster: /learn/video/ai-sales/sales-ex3-setup.jpg
transcript: Six fields, one rules doc, and a report you read on Friday. Let's set up your self-updating pipeline. In this exercise you'll hand the boring part of your CRM to an agent. Choose your CRM: a Pipeline tab in your lead list workbook, or HubSpot. Create the six columns. Write a CRM rules doc with allowed values for each field, and a section that splits apply from propose. Add a CRM report tab. Give the agent the narrowest access that works: the workbook, plus your email and calendar, limited to people in the pipeline. Paste the CRM Keeper job, and run it once by hand. Then check its work: open three changed rows, compare them with the real emails, and approve or reject each proposal. Schedule it for weekdays at five, and put a ten-minute Friday review on your calendar. So: is there anything it can delete? Pause here and set it up.
:::

## Warm-up

:::checkpoint
Q: Which CRM change should your agent only propose, never apply on its own?
- [ ] Updating Last touch after an email
- [ ] Adding a dated note after a meeting
- [x] Moving someone to Do not contact after they reply "please stop"
Why: Opt-outs, Lost deals and deletions are judgment calls with legal or business weight. The agent flags them; you confirm the same day.
:::

## Steps

:::figure
id: start
kind: compare
track: sales
eyebrow: Exercise 3 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with contacted leads scattered across a lead list and your inbox. You finish with a six-field Pipeline holding every contacted lead, a CRM rules doc that splits apply from propose, an agent that ran once and was spot-checked, a weekday 5pm schedule and a Friday ten-minute review on your calendar.
before:
  label: Where you start
  title: Contacted leads, no pipeline
  items:
    - Your Lead list and Outreach queue from Exercises 1 and 2
    - Stage and next step live in your head
after:
  label: What you'll have
  title: A self-updating pipeline
  items:
    - A six-field Pipeline with every contacted lead
    - A CRM rules doc that splits apply from propose
    - A weekday 5pm run, spot-checked once
    - A Friday 10-minute review on your calendar
source: Exercise 3
:::

1. **Choose where it lives.** The simple choice is a `Pipeline` tab in your Lead list file. If you already use a sales tool that Claude can connect to, create the same six fields there.

2. **Create the Pipeline columns:**

```text
Business name | Contact | Stage | Last touch | Next step | Next step date | Value | Notes
```

   Copy in every lead with Status "Contacted" from Exercise 2. Set Stage to Contacted.

3. **Write the rules.** Make a doc called `CRM rules`. CRM is short for customer relationship manager, the place you track deals. Copy in the six-field table from Lesson 3. Add a part called "Apply vs propose". List what the helper may change, and what it may only flag for you.

4. **Add a report tab.** Call it `CRM report`. Leave space at the top for the daily report.

5. **Give the helper access.** In Claude, connect only the folder that holds the file, plus your email and calendar. In Grok Bot, sign the Bot in to its own Google account and share the file with it. Give it nothing to do with money.

6. **Paste the job.** Use the CRM Keeper request from Lesson 3 with your file names. Run it once by hand.

   You should see changed rows in Pipeline and a list of changes in CRM report.

7. **Check the first run.** Open three changed rows. Compare them with the real emails. Approve or reject each proposal in the report.

8. **Schedule it.** In Claude, type `/schedule` and set weekdays at 5pm. Your computer must be on with the app open. In Grok Bot, ask the Bot to save the job as a routine for weekdays at 5pm.

9. **Set your weekly habit.** Add a 10-minute calendar event each Friday afternoon: "Read CRM report".

:::figure
id: route
kind: flow
track: sales
eyebrow: Exercise 3 · route map
title: Your 35 minutes, step by step
alt: Five minutes to build the Pipeline columns and copy in contacted leads, eight for the CRM rules doc and report tab, five to give the agent narrow access, five to paste the job and run it once, seven to spot-check three rows, and five to schedule it for weekdays at 5pm and add a Friday review.
steps:
  - title: Build the Pipeline
    text: Six fields, contacted leads copied in
    time: 5 min
  - title: Rules doc and report tab
    text: Allowed values, apply versus propose
    time: 8 min
    who: you
  - title: Narrow access
    text: Workbook, email, calendar. Nothing financial.
    time: 5 min
    who: you
  - title: Paste the job, run once
    text: CRM Keeper prompt, your file names
    time: 5 min
  - title: Spot-check 3 rows
    text: Against real emails, decide each proposal
    time: 7 min
    who: you
  - title: Schedule and review
    text: Weekdays 5pm, Friday 10 minutes
    time: 5 min
source: Exercise 3, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **A row changed and you cannot see why.** Ask the helper to add the email subject and date next to every change.
- **The helper moved a deal to Won or Lost.** That must be a proposal. Add it to the "propose only" list in CRM rules.
- **The scheduled run did not happen.** In Claude, check that the app was open at 5pm. Then run it by hand.

## Done when

- [ ] A Pipeline with the six fields exists and contains every contacted lead
- [ ] A CRM rules doc defines allowed values and splits "apply" from "propose"
- [ ] The agent ran once, and you spot-checked three rows against real emails
- [ ] The job is scheduled for weekdays, and a weekly review is on your calendar
- [ ] The agent has no access to financial accounts and cannot delete rows

:::example
title: See an example result
Here is the first CRM Keeper run for the sample business, Rolling Ledger, one week into outreach.

:::video
id: sales-ex3-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-sales/sales-ex3-reveal.mp4
captions: /learn/video/ai-sales/sales-ex3-reveal.vtt
poster: /learn/video/ai-sales/sales-ex3-reveal.jpg
transcript: For Rolling Ledger, the first run made five changes and asked about three more. Here's the example. The Pipeline tab holds twelve contacted leads, with the six fields and a CRM rules doc beside it. On its first run, the CRM Keeper applied five changes. Three rows got a new last touch date. One moved from contacted to replied, after Curbside Crepes wrote back. And one moved to call booked, because a calendar invite for Thursday now exists. It proposed three changes and made none of them. One owner replied no thanks, so it proposed do not contact, and the founder approved it the same day. Two rows were the same truck under two names, so it proposed a merge, approved. And one deal had been quiet for fourteen days, so it proposed lost. The founder rejected that one and gave it a next step instead. The spot-check of three rows matched the emails.
:::

:::figure
id: result
kind: bars
track: sales
eyebrow: Example result · Rolling Ledger
title: First run on 12 contacted leads
alt: Rolling Ledger's first CRM Keeper run, a week into outreach, covered 12 contacted leads. It applied five changes, three last touch dates, one move to Replied and one to Call booked. It proposed three. Do not contact and a duplicate merge were approved. Lost was rejected, and the founder gave that deal a new next step instead. Three spot-checked rows matched the emails.
unit: changes
items:
  - label: Applied on its own
    value: 5
    note: 3 last touch, 1 to Replied, 1 to Call booked
    tone: ok
  - label: Proposed, approved
    value: 2
    note: Do not contact, merge duplicates
    tone: ok
  - label: Proposed, rejected
    value: 1
    note: Lost. Got a next step for Nov 12 instead.
    key: true
takeaway: All three spot-checked rows matched the real emails.
source: Exercise 3, example result
note: Example numbers
:::

| Change | Type | Evidence | Result |
|---|---|---|---|
| Last touch updated on 3 rows | Applied | Sent emails today | Done |
| Curbside Crepes: Contacted to Replied | Applied | Their reply, 2:14pm | Done |
| Smoke and Salt Tacos: Replied to Call booked | Applied | Calendar invite for Thursday | Done |
| Wok on Wheels: move to Do not contact | Proposed | Reply: "no thanks" | Approved the same day |
| "Big Cheese" and "Big Cheese Melts": merge | Proposed | Same email and truck | Approved |
| Pit Stop BBQ: move to Lost | Proposed | No activity for 14 days | Rejected: next step "send cash-sales tip", Nov 12 |

```text
CRM REPORT (top of tab, Nov 5)
Changes made: 5. Proposals: 3. Flags: 1 next step date in the past (Mango Mobile).
Suggested next steps: call Smoke and Salt prep; reply to Curbside Crepes; give Mango Mobile a new date.
Schedule: weekdays 5pm. Friday 10-minute review on the calendar.
Access: the workbook folder, email and calendar for Pipeline people only. No bank, no deletes.
```

A patio builder's stages might be: Asked for a quote, Site visit booked, Quote sent, Won, Lost.
:::

:::coached
**For 1-on-1 coaching clients.** Make the CRM drive your week.

1. Add a "Deal health" column the agent fills: Green (next step in date), Yellow (next step overdue under 7 days), Red (over 7 days or no next step).
2. Run it for one week and log every wrong update the agent made.
3. Draft one rule change that would have prevented each error.

**Bring to your session:** your Pipeline, the week's CRM reports, and your error log.

**Your coach will:**
- Walk through your Red deals and agree a next step for each
- Review the agent's access and rules for privacy and accuracy
- Help you set a pipeline target (deals at each stage) for the next month
:::
